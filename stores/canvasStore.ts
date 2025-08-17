import { create } from "zustand";
import { persist, devtools, createJSONStorage } from "zustand/middleware";
import * as fabric from "fabric"; // v6
import { v4 as uuidv4 } from "uuid";
import { TEXT_ALIGN } from "@/constants/textAlignment";

interface TextProperties {
  fontFamily: string;
  fontSize: number;
  fill: string;
  fontWeight: string;
  fontStyle: string;
  textDecoration: string;
  textAlign: string;
  opacity: number;
}

interface ICanvasStore {
  backgroundImage: string | null;
  canvas: fabric.Canvas | null;
  activeObject: fabric.Object | null;
  originalImageDimensions: { width: number; height: number } | null;
  scaleFactor: number;
  textProperties: TextProperties;
  canMoveForward: boolean;
  canMoveBackward: boolean;
  canMoveToFront: boolean;
  canMoveToBack: boolean;
  history: string[]; // Serialized canvas states
  historyIndex: number;

  // Event handler references for cleanup
  eventHandlers: {
    onSelectionCreated: ((e: { selected: fabric.Object[] }) => void) | null;
    onSelectionUpdated:
      | ((e: {
          selected: fabric.Object[];
          deselected: fabric.Object[];
        }) => void)
      | null;
    onSelectionCleared: (() => void) | null;
  };

  setBackgroundImage: (image: string) => Promise<void>;
  initCanvas: (element: HTMLCanvasElement) => void;
  addText: () => void;
  setTextProperty: (
    property: keyof TextProperties,
    value: string | number
  ) => void;
  syncTextPropertiesFromActiveObject: () => void;
  applyTextPropertiesToActiveObject: () => void;
  deleteActiveObject: () => void;
  moveObjectForward: () => void;
  moveObjectBackward: () => void;
  moveObjectToFront: () => void;
  moveObjectToBack: () => void;
  alignObjectTop: () => void;
  alignObjectLeft: () => void;
  alignObjectMiddle: () => void;
  alignObjectCenter: () => void;
  alignObjectBottom: () => void;
  alignObjectRight: () => void;
  updateLayerStates: () => void;
  cleanupCanvas: () => void;
  destroyCanvas: () => void;
  saveHistory: () => void;
  undo: () => void;
  redo: () => void;
  exportCanvas: () => void;
  calculateCanvasDimensions: (
    imgWidth: number,
    imgHeight: number,
    canvas: fabric.Canvas
  ) => {
    canvasWidth: number;
    canvasHeight: number;
    scaleFactor: number;
  };
}

export const useCanvasStore = create<ICanvasStore>()(
  devtools(
    persist(
      (set, get) => ({
        backgroundImage: null,
        canvas: null,
        originalImageDimensions: null,
        scaleFactor: 1,
        activeObject: null,
        history: [],
        historyIndex: -1,
        textProperties: {
          fontFamily: "Arial",
          fontSize: 24,
          fill: "#000000",
          fontWeight: "normal",
          fontStyle: "normal",
          textDecoration: "none",
          textAlign: TEXT_ALIGN.LEFT,
          opacity: 1,
        },
        canMoveForward: false,
        canMoveBackward: false,
        canMoveToFront: false,
        canMoveToBack: false,
        eventHandlers: {
          onSelectionCreated: null,
          onSelectionUpdated: null,
          onSelectionCleared: null,
        },

        // Helper function to calculate canvas display dimensions
        calculateCanvasDimensions: (
          imgWidth: number,
          imgHeight: number,
          canvas: fabric.Canvas
        ) => {
          const container = canvas.getElement().parentElement;
          const maxWidth = container?.clientWidth || 800;
          const maxHeight = container?.clientHeight || 600;

          let canvasWidth = imgWidth;
          let canvasHeight = imgHeight;

          if (imgWidth > maxWidth || imgHeight > maxHeight) {
            const widthRatio = maxWidth / imgWidth;
            const heightRatio = maxHeight / imgHeight;
            const scale = Math.min(widthRatio, heightRatio);

            canvasWidth = imgWidth * scale;
            canvasHeight = imgHeight * scale;
          }

          const scaleFactor = canvasWidth / imgWidth;

          return { canvasWidth, canvasHeight, scaleFactor };
        },

        initCanvas: (element: HTMLCanvasElement) => {
          const { canvas: existingCanvas } = get();

          // Cleanup existing canvas if it exists
          if (existingCanvas) {
            get().cleanupCanvas();
          }

          const canvas = new fabric.Canvas(element, {
            preserveObjectStacking: true,
            selection: true,
            width: 0,
            height: 0,
          });

          // Define named event handlers
          const onSelectionCreated = (e: { selected: fabric.Object[] }) => {
            const selectedObject = e.selected[0] || null;
            set({ activeObject: selectedObject });
            if (selectedObject && selectedObject.type === "textbox") {
              get().syncTextPropertiesFromActiveObject();
            }
            get().updateLayerStates();
          };

          const onSelectionUpdated = (e: {
            selected: fabric.Object[];
            deselected: fabric.Object[];
          }) => {
            const selectedObject = e.selected[0] || null;
            set({ activeObject: selectedObject });
            if (selectedObject && selectedObject.type === "textbox") {
              get().syncTextPropertiesFromActiveObject();
            }
            get().updateLayerStates();
          };

          const onSelectionCleared = () => {
            set({ activeObject: null });
            get().updateLayerStates();
          };

          // Attach event listeners
          canvas.on("selection:created", onSelectionCreated);
          canvas.on("selection:updated", onSelectionUpdated);
          canvas.on("selection:cleared", onSelectionCleared);

          // Explicitly set CSS styles to zero dimensions
          const container = canvas.getElement().parentElement;
          if (container) {
            container.style.width = "0px";
            container.style.height = "0px";
          }

          // Store canvas and event handlers
          set({
            canvas,
            eventHandlers: {
              onSelectionCreated,
              onSelectionUpdated,
              onSelectionCleared,
            },
          });

          // Load from history if available
          const {
            history,
            historyIndex,
            originalImageDimensions,
            backgroundImage,
          } = get();
          if (
            history.length > 0 &&
            historyIndex >= 0 &&
            history[historyIndex]
          ) {
            try {
              canvas.loadFromJSON(
                JSON.parse(history[historyIndex]),
                async () => {
                  // Recalculate canvas dimensions and recreate background image
                  if (originalImageDimensions && backgroundImage) {
                    const { canvasWidth, canvasHeight, scaleFactor } =
                      get().calculateCanvasDimensions(
                        originalImageDimensions.width,
                        originalImageDimensions.height,
                        canvas
                      );
                    canvas.setDimensions({
                      width: canvasWidth,
                      height: canvasHeight,
                    });

                    // Update scale factor in store
                    set({ scaleFactor });

                    // Recreate background image from stored URL
                    try {
                      const img = await fabric.FabricImage.fromURL(
                        backgroundImage
                      );
                      img.scaleToWidth(canvasWidth);
                      img.set({
                        selectable: false,
                        evented: false,
                        left: 0,
                        top: 0,
                        originX: "left",
                        originY: "top",
                      });
                      canvas.add(img);
                      canvas.sendObjectToBack(img);
                    } catch (error) {
                      console.error(
                        "Error recreating background image:",
                        error
                      );
                    }
                  }

                  // Ensure all objects have proper coordinates
                  canvas.getObjects().forEach((obj) => {
                    obj.setCoords();
                  });

                  // Update layer states and render
                  get().updateLayerStates();

                  fabric.util.requestAnimFrame(() => {
                    canvas.renderAll();
                  });
                }
              );
            } catch (error) {
              console.error("Error loading canvas from history:", error);
              // Clear corrupted history if loading fails
              set({ history: [], historyIndex: -1 });
            }
          }
        },

        setBackgroundImage: async (image: string) => {
          const { canvas } = get();
          if (!canvas) return;

          try {
            const img = await fabric.FabricImage.fromURL(image);

            // Clear canvas but preserve event listeners
            canvas.clear();

            const imgWidth = img.width || 800;
            const imgHeight = img.height || 600;

            // Store original dimensions for export
            const originalDimensions = { width: imgWidth, height: imgHeight };

            // Calculate display dimensions using helper function
            const { canvasWidth, canvasHeight, scaleFactor } =
              get().calculateCanvasDimensions(imgWidth, imgHeight, canvas);

            // Set canvas dimensions to display size
            canvas.setDimensions({
              width: canvasWidth,
              height: canvasHeight,
            });

            // Scale image to fit canvas exactly
            img.scaleToWidth(canvasWidth);

            // Configure image
            img.set({
              selectable: false,
              evented: false,
              left: 0,
              top: 0,
              originX: "left",
              originY: "top",
            });

            canvas.add(img);
            canvas.sendObjectToBack(img);

            // Update state with metadata for export
            set({
              backgroundImage: image,
              originalImageDimensions: originalDimensions,
              scaleFactor: scaleFactor,
            });
            get().saveHistory();
          } catch (error) {
            console.error("Error loading background image:", error);
          }
        },
        addText: () => {
          const { canvas, textProperties } = get();
          if (!canvas) return;

          const text = new fabric.Textbox("Double click to edit", {
            left: 100,
            top: 100,
            width: 200,
            fontSize: textProperties.fontSize,
            fontFamily: textProperties.fontFamily,
            fill: textProperties.fill,
            fontWeight: textProperties.fontWeight,
            fontStyle: textProperties.fontStyle,
            underline: textProperties.textDecoration === "underline",
            textAlign: textProperties.textAlign,
            opacity: textProperties.opacity,
            editable: true,
            id: uuidv4(),
          });

          canvas.add(text);
          canvas.setActiveObject(text);
          set({ activeObject: text });
          get().saveHistory();
        },

        setTextProperty: (
          property: keyof TextProperties,
          value: string | number
        ) => {
          const { textProperties } = get();
          set({
            textProperties: {
              ...textProperties,
              [property]: value,
            },
          });
          get().applyTextPropertiesToActiveObject();
        },

        syncTextPropertiesFromActiveObject: () => {
          const { activeObject } = get();
          if (!activeObject || activeObject.type !== "textbox") return;

          const textbox = activeObject as fabric.Textbox;
          set({
            textProperties: {
              fontFamily: textbox.fontFamily || "Arial",
              fontSize: textbox.fontSize || 24,
              fill: (textbox.fill as string) || "#000000",
              fontWeight: (textbox.fontWeight as string) || "normal",
              fontStyle: textbox.fontStyle || "normal",
              textDecoration: textbox.underline ? "underline" : "none",
              textAlign: (textbox.textAlign as string) || TEXT_ALIGN.LEFT,
              opacity: textbox.opacity !== undefined ? textbox.opacity : 1,
            },
          });
        },

        applyTextPropertiesToActiveObject: () => {
          const { canvas, activeObject, textProperties } = get();
          if (!canvas || !activeObject || activeObject.type !== "textbox")
            return;

          const textbox = activeObject as fabric.Textbox;
          textbox.set({
            fontFamily: textProperties.fontFamily,
            fontSize: textProperties.fontSize,
            fill: textProperties.fill,
            fontWeight: textProperties.fontWeight,
            fontStyle: textProperties.fontStyle,
            underline: textProperties.textDecoration === "underline",
            textAlign: textProperties.textAlign,
            opacity: textProperties.opacity,
          });
          canvas.requestRenderAll();
          get().saveHistory();
        },

        deleteActiveObject: () => {
          const { canvas, activeObject } = get();
          if (!canvas || !activeObject) return;

          canvas.remove(activeObject);
          canvas.requestRenderAll();
          set({ activeObject: null });
          get().saveHistory();
        },

        moveObjectForward: () => {
          const { canvas, activeObject } = get();
          if (!canvas || !activeObject) return;

          canvas.bringObjectForward(activeObject);
          canvas.requestRenderAll();
          get().updateLayerStates();
          get().saveHistory();
        },

        moveObjectBackward: () => {
          const { canvas, activeObject } = get();
          if (!canvas || !activeObject) return;

          canvas.sendObjectBackwards(activeObject);
          canvas.requestRenderAll();
          get().updateLayerStates();
          get().saveHistory();
        },

        moveObjectToFront: () => {
          const { canvas, activeObject } = get();
          if (!canvas || !activeObject) return;

          canvas.bringObjectToFront(activeObject);
          canvas.requestRenderAll();
          get().updateLayerStates();
          get().saveHistory();
        },

        moveObjectToBack: () => {
          const { canvas, activeObject, backgroundImage } = get();
          if (!canvas || !activeObject) return;

          if (backgroundImage) {
            // Background exists, move object to just above it
            // Remove object and re-insert at position 1 (position 0 is background)
            canvas.remove(activeObject);
            canvas.insertAt(1, activeObject);
          } else {
            // No background, use sendToBack
            canvas.sendObjectToBack(activeObject);
          }

          canvas.requestRenderAll();
          get().updateLayerStates();
          get().saveHistory();
        },

        alignObjectTop: () => {
          const { canvas, activeObject } = get();
          if (!canvas || !activeObject) return;

          activeObject.set({ top: 0 });
          activeObject.setCoords();
          canvas.requestRenderAll();
          get().saveHistory();
        },

        alignObjectLeft: () => {
          const { canvas, activeObject } = get();
          if (!canvas || !activeObject) return;

          activeObject.set({ left: 0 });
          activeObject.setCoords();
          canvas.requestRenderAll();
          get().saveHistory();
        },

        alignObjectMiddle: () => {
          const { canvas, activeObject } = get();
          if (!canvas || !activeObject) return;

          const canvasHeight = canvas.getHeight();
          const objectHeight = activeObject.getScaledHeight();
          const top = (canvasHeight - objectHeight) / 2;

          activeObject.set({ top });
          activeObject.setCoords();
          canvas.requestRenderAll();
          get().saveHistory();
        },

        alignObjectCenter: () => {
          const { canvas, activeObject } = get();
          if (!canvas || !activeObject) return;

          const canvasWidth = canvas.getWidth();
          const objectWidth = activeObject.getScaledWidth();
          const left = (canvasWidth - objectWidth) / 2;

          activeObject.set({ left });
          activeObject.setCoords();
          canvas.requestRenderAll();
          get().saveHistory();
        },

        alignObjectBottom: () => {
          const { canvas, activeObject } = get();
          if (!canvas || !activeObject) return;

          const canvasHeight = canvas.getHeight();
          const objectHeight = activeObject.getScaledHeight();
          const top = canvasHeight - objectHeight;

          activeObject.set({ top });
          activeObject.setCoords();
          canvas.requestRenderAll();
          get().saveHistory();
        },

        alignObjectRight: () => {
          const { canvas, activeObject } = get();
          if (!canvas || !activeObject) return;

          const canvasWidth = canvas.getWidth();
          const objectWidth = activeObject.getScaledWidth();
          const left = canvasWidth - objectWidth;

          activeObject.set({ left });
          activeObject.setCoords();
          canvas.requestRenderAll();
          get().saveHistory();
        },

        updateLayerStates: () => {
          const { canvas, activeObject, backgroundImage } = get();
          if (!canvas || !activeObject) {
            set({
              canMoveForward: false,
              canMoveBackward: false,
              canMoveToFront: false,
              canMoveToBack: false,
            });
            return;
          }

          const objects = canvas.getObjects();

          // Filter out background image
          const selectableObjects = objects.filter(
            (obj) => obj.selectable !== false && obj.evented !== false
          );
          const selectableIndex = selectableObjects.indexOf(activeObject);
          const totalSelectableObjects = selectableObjects.length;

          // Current position in the full objects array
          const currentIndex = objects.indexOf(activeObject);

          // Can move forward if not at the top of selectable objects
          const canMoveForward = selectableIndex < totalSelectableObjects - 1;

          // Can move backward if not at the bottom of selectable objects
          const canMoveBackward = selectableIndex > 0;

          // Can move to front if not already at the top
          const canMoveToFront = selectableIndex < totalSelectableObjects - 1;

          // Can move to back if not already just above background image
          const minPosition = backgroundImage ? 1 : 0;
          const canMoveToBack = currentIndex > minPosition;

          set({
            canMoveForward,
            canMoveBackward,
            canMoveToFront,
            canMoveToBack,
          });
        },

        cleanupCanvas: () => {
          const { canvas, eventHandlers } = get();
          if (!canvas) return;

          // Remove specific event listeners using handler references
          if (eventHandlers.onSelectionCreated) {
            canvas.off("selection:created", eventHandlers.onSelectionCreated);
          }
          if (eventHandlers.onSelectionUpdated) {
            canvas.off("selection:updated", eventHandlers.onSelectionUpdated);
          }
          if (eventHandlers.onSelectionCleared) {
            canvas.off("selection:cleared", eventHandlers.onSelectionCleared);
          }

          // Clear active object and event handlers
          set({
            activeObject: null,
            eventHandlers: {
              onSelectionCreated: null,
              onSelectionUpdated: null,
              onSelectionCleared: null,
            },
          });
        },

        destroyCanvas: () => {
          const { canvas } = get();
          if (!canvas) return;

          canvas.setDimensions({ width: 0, height: 0 });

          // Get references to both canvas elements
          const lowerCanvas = canvas.getElement();
          const upperCanvas = (
            canvas as fabric.Canvas & { upperCanvasEl?: HTMLCanvasElement }
          ).upperCanvasEl;

          // Reset lower canvas dimensions
          if (lowerCanvas) {
            lowerCanvas.width = 0;
            lowerCanvas.height = 0;
            lowerCanvas.style.width = "0px";
            lowerCanvas.style.height = "0px";
          }

          // Reset upper canvas dimensions
          if (upperCanvas) {
            upperCanvas.width = 0;
            upperCanvas.height = 0;
            upperCanvas.style.width = "0px";
            upperCanvas.style.height = "0px";
          }

          // Set wrapper container dimensions to 0x0
          const container = lowerCanvas?.parentElement;
          if (container) {
            container.style.width = "0px";
            container.style.height = "0px";
          }

          set({
            activeObject: null,
            backgroundImage: null,
            originalImageDimensions: null,
            scaleFactor: 1,
            history: [],
            historyIndex: -1,
            textProperties: {
              fontFamily: "Arial",
              fontSize: 24,
              fill: "#000000",
              fontWeight: "normal",
              fontStyle: "normal",
              textDecoration: "none",
              textAlign: TEXT_ALIGN.LEFT,
              opacity: 1,
            },
          });

          localStorage.removeItem("canvas-store"); // Clear persisted state
        },
        saveHistory: () => {
          const { canvas, history, historyIndex } = get();
          if (!canvas) return;

          // Get all objects except background image (non-selectable objects)
          const selectableObjects = canvas
            .getObjects()
            .filter((obj) => obj.selectable !== false && obj.evented !== false);

          // Create a temporary canvas state with only selectable objects
          const canvasState = canvas.toJSON();
          canvasState.objects = selectableObjects.map((obj) => obj.toObject());

          const serialized = JSON.stringify(canvasState);
          const newHistory = [
            ...history.slice(0, historyIndex + 1),
            serialized,
          ];

          set({
            history: newHistory.length > 20 ? newHistory.slice(1) : newHistory,
            historyIndex: Math.min(newHistory.length - 1, 19),
          });
        },

        undo: () => {
          const { canvas, history, historyIndex, backgroundImage } = get();
          if (historyIndex <= 0 || !canvas) return;

          try {
            canvas.loadFromJSON(
              JSON.parse(history[historyIndex - 1]),
              async () => {
                // Recreate background image if it exists
                if (backgroundImage) {
                  try {
                    const img = await fabric.FabricImage.fromURL(
                      backgroundImage
                    );
                    const canvasWidth = canvas.getWidth();
                    img.scaleToWidth(canvasWidth);
                    img.set({
                      selectable: false,
                      evented: false,
                      left: 0,
                      top: 0,
                      originX: "left",
                      originY: "top",
                    });
                    canvas.add(img);
                    canvas.sendObjectToBack(img);
                  } catch (error) {
                    console.error(
                      "Error recreating background image during undo:",
                      error
                    );
                  }
                }

                // Batch all state updates together
                set({
                  historyIndex: historyIndex - 1,
                  activeObject: null,
                });

                canvas.getObjects().forEach((obj) => {
                  obj.setCoords();
                });

                get().updateLayerStates();

                fabric.util.requestAnimFrame(() => {
                  canvas.renderAll();
                });
              }
            );
          } catch (error) {
            console.error("Error during undo operation:", error);
          }
        },

        redo: () => {
          const { canvas, history, historyIndex, backgroundImage } = get();
          if (historyIndex >= history.length - 1 || !canvas) return;

          try {
            canvas.loadFromJSON(
              JSON.parse(history[historyIndex + 1]),
              async () => {
                // Recreate background image if it exists
                if (backgroundImage) {
                  try {
                    const img = await fabric.FabricImage.fromURL(
                      backgroundImage
                    );
                    const canvasWidth = canvas.getWidth();
                    img.scaleToWidth(canvasWidth);
                    img.set({
                      selectable: false,
                      evented: false,
                      left: 0,
                      top: 0,
                      originX: "left",
                      originY: "top",
                    });
                    canvas.add(img);
                    canvas.sendObjectToBack(img);
                  } catch (error) {
                    console.error(
                      "Error recreating background image during redo:",
                      error
                    );
                  }
                }

                set({
                  historyIndex: historyIndex + 1,
                  activeObject: null,
                });

                // Ensure all objects have proper coordinates
                canvas.getObjects().forEach((obj) => {
                  obj.setCoords();
                });

                get().updateLayerStates();

                fabric.util.requestAnimFrame(() => {
                  canvas.renderAll();
                });
              }
            );
          } catch (error) {
            console.error("Error during redo operation:", error);
          }
        },

        exportCanvas: () => {
          const { canvas, originalImageDimensions } = get();
          if (!canvas || !originalImageDimensions) return;

          try {
            // Calculate multiplier to scale up to original dimensions
            const currentWidth = canvas.getWidth();
            const exportMultiplier =
              originalImageDimensions.width / currentWidth;

            // Export with scaling multiplier
            const dataURL = canvas.toDataURL({
              format: "png",
              quality: 1,
              multiplier: exportMultiplier,
            });

            // Trigger download
            const link = document.createElement("a");
            link.download = `canvas-export-${Date.now()}.png`;
            link.href = dataURL;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          } catch (error) {
            console.error("Error during canvas export:", error);
          }
        },
      }),
      {
        name: "canvas-store",
        storage: createJSONStorage(() => localStorage),
      }
    )
  )
);

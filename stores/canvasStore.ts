import { create } from "zustand";
import { persist, devtools, createJSONStorage } from "zustand/middleware";
import * as fabric from "fabric"; // v6
import { v4 as uuidv4 } from "uuid";
import { TEXT_ALIGN } from "@/constants/textAlignment";

interface ICanvasStore {
  backgroundImage: string | null;
  canvas: fabric.Canvas | null;
  activeObject: fabric.Object | null;
  originalImageDimensions: { width: number; height: number } | null;
  scaleFactor: number;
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
  updateTextProperty: (
    property: string,
    value: string | number | boolean
  ) => void;
  deleteActiveObject: () => void;
  cleanupCanvas: () => void;
  destroyCanvas: () => void;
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
        eventHandlers: {
          onSelectionCreated: null,
          onSelectionUpdated: null,
          onSelectionCleared: null,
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
            set({ activeObject: e.selected[0] || null });
          };

          const onSelectionUpdated = (e: {
            selected: fabric.Object[];
            deselected: fabric.Object[];
          }) => {
            set({ activeObject: e.selected[0] || null });
          };

          const onSelectionCleared = () => {
            set({ activeObject: null });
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

            // Calculate display dimensions that fit container while maintaining aspect ratio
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

            // Calculate scale factor for export
            const scaleFactor = canvasWidth / imgWidth;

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
          } catch (error) {
            console.error("Error loading background image:", error);
          }
        },
        addText: () => {
          const { canvas } = get();
          if (!canvas) return;

          const text = new fabric.Textbox("Double click to edit", {
            left: 100,
            top: 100,
            width: 200,
            fontSize: 24,
            fontFamily: "Arial",
            fill: "#000000",
            opacity: 1,
            textAlign: TEXT_ALIGN.LEFT,
            editable: true,
            id: uuidv4(),
          });

          canvas.add(text);
          canvas.setActiveObject(text);
          set({ activeObject: text });
        },

        updateTextProperty: (
          property: string,
          value: string | number | boolean
        ) => {
          const { canvas, activeObject } = get();
          if (!canvas || !activeObject || activeObject.type !== "textbox")
            return;

          activeObject.set(property, value);
          canvas.requestRenderAll();
        },

        deleteActiveObject: () => {
          const { canvas, activeObject } = get();
          if (!canvas || !activeObject) return;

          canvas.remove(activeObject);
          canvas.requestRenderAll();
          set({ activeObject: null });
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

          // Remove event listeners
          get().cleanupCanvas();

          // Dispose of canvas
          canvas.dispose();

          // Clear all canvas-related state
          set({
            canvas: null,
            activeObject: null,
            backgroundImage: null,
            originalImageDimensions: null,
            scaleFactor: 1,
          });
        },
      }),
      {
        name: "canvas-store",
        storage: createJSONStorage(() => localStorage),
      }
    )
  )
);

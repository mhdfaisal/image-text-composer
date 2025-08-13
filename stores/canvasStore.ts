import { create } from "zustand";
import { persist, devtools, createJSONStorage } from "zustand/middleware";
import * as fabric from "fabric"; // v6

interface ICanvasStore {
  backgroundImage: string | null;
  canvas: fabric.Canvas | null;
  originalImageDimensions: { width: number; height: number } | null;
  scaleFactor: number;
  setBackgroundImage: (image: string) => Promise<void>;
  initCanvas: (element: HTMLCanvasElement) => void;
}

export const useCanvasStore = create<ICanvasStore>()(
  devtools(
    persist(
      (set, get) => ({
        backgroundImage: null,
        canvas: null,
        originalImageDimensions: null,
        scaleFactor: 1,

        initCanvas: (element: HTMLCanvasElement) => {
          const canvas = new fabric.Canvas(element, {
            preserveObjectStacking: true,
            selection: true,
            width: 0,
            height: 0,
          });

          // Explicitly set CSS styles to zero dimensions
          const container = canvas.getElement().parentElement;
          container.style.width = "0px";
          container.style.height = "0px";

          set({ canvas });
        },

        setBackgroundImage: async (image: string) => {
          const { canvas } = get();
          if (!canvas) return;

          try {
            const img = await fabric.FabricImage.fromURL(image);
            canvas.clear();

            const imgWidth = img.width || 800;
            const imgHeight = img.height || 600;
            const aspectRatio = imgWidth / imgHeight;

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
      }),
      {
        name: "canvas-store",
        storage: createJSONStorage(() => localStorage),
      }
    )
  )
);

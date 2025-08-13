import { create } from "zustand";
import { persist, devtools, createJSONStorage } from "zustand/middleware";

interface ICanvasStore {
  backgroundImage: string | null;
  setBackgroundImage: (image: string) => void;
}

export const useCanvasStore = create<ICanvasStore>()(
  devtools(
    persist(
      (set, get) => ({
        backgroundImage: null,
        setBackgroundImage: (image: string) => {
          set({ backgroundImage: image });
        },
      }),
      {
        name: "canvas-store",
        storage: createJSONStorage(() => localStorage),
      }
    )
  )
);

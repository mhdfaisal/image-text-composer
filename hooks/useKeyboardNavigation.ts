"use client";

import { useEffect } from "react";
import { useCanvasStore } from "@/stores/canvasStore";

const useKeyboardNavigation = () => {
  const {
    activeObject,
    canvas,
    nudgeActiveObject,
    snapToHorizontalCenter,
    snapToVerticalCenter,
    snapToBothCenters,
  } = useCanvasStore();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Only handle keyboard events when a text object is selected
      if (!activeObject || activeObject.type !== "textbox" || !canvas) {
        return;
      }

      const textbox = activeObject as any;
      if (textbox.isEditing) {
        return;
      }

      const isShift = event.shiftKey;
      const isCtrlOrCmd = event.ctrlKey || event.metaKey;

      // Handle snap-to-center shortcuts
      if (isCtrlOrCmd && isShift) {
        switch (event.key.toLowerCase()) {
          case "h":
            event.preventDefault();
            snapToHorizontalCenter();
            return;
          case "v":
            event.preventDefault();
            snapToVerticalCenter();
            return;
          case "c":
            event.preventDefault();
            snapToBothCenters();
            return;
        }
      }

      // Handle arrow key nudging
      const nudgeDistance = isShift ? 10 : 1;

      switch (event.key) {
        case "ArrowUp":
          event.preventDefault();
          nudgeActiveObject("up", nudgeDistance);
          break;
        case "ArrowDown":
          event.preventDefault();
          nudgeActiveObject("down", nudgeDistance);
          break;
        case "ArrowLeft":
          event.preventDefault();
          nudgeActiveObject("left", nudgeDistance);
          break;
        case "ArrowRight":
          event.preventDefault();
          nudgeActiveObject("right", nudgeDistance);
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    activeObject,
    canvas,
    nudgeActiveObject,
    snapToHorizontalCenter,
    snapToVerticalCenter,
    snapToBothCenters,
  ]);
};

export default useKeyboardNavigation;

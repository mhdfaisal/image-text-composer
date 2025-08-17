"use client";

import React, { useEffect, useRef } from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import useKeyboardNavigation from "@/hooks/useKeyboardNavigation";

import ImageUploader from "@/components/ImageUploader";

const CanvasEditor = () => {
  const { backgroundImage, initCanvas } = useCanvasStore();
  const canvasEl = useRef<HTMLCanvasElement>(null);

  // Enable keyboard navigation for text objects
  useKeyboardNavigation();

  useEffect(() => {
    if (canvasEl.current) {
      // initialize fabric canvas
      initCanvas(canvasEl.current);
    }
  }, [initCanvas]);

  return (
    <div className="h-full w-full flex flex-col justify-center items-center">
      <canvas id="canvas" ref={canvasEl} />
      {!backgroundImage && <ImageUploader />}
    </div>
  );
};

export default CanvasEditor;

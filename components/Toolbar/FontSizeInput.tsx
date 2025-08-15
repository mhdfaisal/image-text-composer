"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import * as fabric from "fabric";

const FontSizeInput: React.FC = () => {
  const { activeObject, updateTextProperty } = useCanvasStore();
  const currentFontSize = (activeObject as fabric.Textbox)?.fontSize || 24;

  const handleFontSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= 8 && value <= 144) {
      updateTextProperty("fontSize", value);
    }
  };

  return (
    <div className="">
      <input
        type="number"
        value={currentFontSize}
        onChange={handleFontSizeChange}
        className="w-full border border-gray-300 rounded p-[2px] focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        min="8"
        max="144"
      />
    </div>
  );
};

export default FontSizeInput;
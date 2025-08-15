"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import * as fabric from "fabric";

const FontSizeInput: React.FC = () => {
  const { textProperties, setTextProperty } = useCanvasStore();
  const currentFontSize = textProperties.fontSize;

  const handleFontSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= 8 && value <= 144) {
      setTextProperty("fontSize", value);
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
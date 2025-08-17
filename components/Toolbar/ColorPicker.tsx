"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";

const ColorPicker: React.FC = () => {
  const { textProperties, setTextProperty } = useCanvasStore();
  const currentColor = textProperties.fill;

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTextProperty("fill", e.target.value);
  };

  return (
    <div className="h-9 w-9 rounded-md border border-gray-300 overflow-hidden hover:border-gray-400 transition-colors" title={`Text color: ${currentColor}`}>
      <input
        type="color"
        value={currentColor}
        onChange={handleColorChange}
        className="w-full h-full cursor-pointer scale-150"
      />
    </div>
  );
};

export default ColorPicker;
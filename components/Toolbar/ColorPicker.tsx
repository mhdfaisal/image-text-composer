"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";

const ColorPicker: React.FC = () => {
  const { activeObject, updateTextProperty } = useCanvasStore();
  const currentColor = activeObject?.fill?.toString() || "#000000";

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateTextProperty("fill", e.target.value);
  };

  return (
    <div className="h-9 w-9 rounded-full border-1 border-gray-300 overflow-hidden">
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
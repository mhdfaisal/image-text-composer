"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import { HashtagIcon } from "@heroicons/react/24/outline";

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
    <div className="relative">
      <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400">
        <HashtagIcon className="w-4 h-4" />
      </div>
      <input
        type="number"
        value={currentFontSize}
        onChange={handleFontSizeChange}
        className="w-16 border border-gray-300 rounded-md pl-8 pr-2 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        min="8"
        max="144"
        title={`Font size: ${currentFontSize}px`}
      />
    </div>
  );
};

export default FontSizeInput;

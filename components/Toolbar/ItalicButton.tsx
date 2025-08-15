"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import * as fabric from "fabric";

const ItalicButton: React.FC = () => {
  const { activeObject, updateTextProperty } = useCanvasStore();
  const isItalic = (activeObject as fabric.Textbox)?.fontStyle === "italic";

  const handleItalicToggle = () => {
    const newStyle = isItalic ? "normal" : "italic";
    updateTextProperty("fontStyle", newStyle);
  };

  return (
    <div className="">
      <button
        onClick={handleItalicToggle}
        className={`py-[2px] px-[11px] border-1 rounded italic ${
          isItalic ? "bg-blue-100 border-blue-300" : "border-gray-300"
        }`}
      >
        I
      </button>
    </div>
  );
};

export default ItalicButton;
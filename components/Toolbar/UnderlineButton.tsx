"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import * as fabric from "fabric";

const UnderlineButton: React.FC = () => {
  const { activeObject, updateTextProperty } = useCanvasStore();
  const isUnderlined = (activeObject as fabric.Textbox)?.underline || false;

  const handleUnderlineToggle = () => {
    updateTextProperty("underline", !isUnderlined);
  };

  return (
    <div className="">
      <button
        onClick={handleUnderlineToggle}
        className={`py-[2px] px-2 border-1 rounded underline ${
          isUnderlined ? "bg-blue-100 border-blue-300" : "border-gray-300"
        }`}
      >
        U
      </button>
    </div>
  );
};

export default UnderlineButton;
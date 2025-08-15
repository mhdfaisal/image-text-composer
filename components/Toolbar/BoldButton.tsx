"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import * as fabric from "fabric";

const BoldButton: React.FC = () => {
  const { textProperties, setTextProperty } = useCanvasStore();
  const isBold = textProperties.fontWeight === "bold";

  const handleBoldToggle = () => {
    const newWeight = isBold ? "normal" : "bold";
    setTextProperty("fontWeight", newWeight);
  };

  return (
    <div className="">
      <button
        onClick={handleBoldToggle}
        className={`py-[2px] px-2 border-1 rounded font-bold ${
          isBold ? "bg-blue-100 border-blue-300" : "border-gray-300"
        }`}
      >
        B
      </button>
    </div>
  );
};

export default BoldButton;
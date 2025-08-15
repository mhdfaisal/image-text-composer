"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import * as fabric from "fabric";

const UnderlineButton: React.FC = () => {
  const { textProperties, setTextProperty } = useCanvasStore();
  const isUnderlined = textProperties.textDecoration === "underline";

  const handleUnderlineToggle = () => {
    const newDecoration = isUnderlined ? "none" : "underline";
    setTextProperty("textDecoration", newDecoration);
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
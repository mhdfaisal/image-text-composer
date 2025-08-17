"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import { UnderlineIcon } from "@heroicons/react/24/outline";

const UnderlineButton: React.FC = () => {
  const { textProperties, setTextProperty } = useCanvasStore();
  const isUnderlined = textProperties.textDecoration === "underline";

  const handleUnderlineToggle = () => {
    const newDecoration = isUnderlined ? "none" : "underline";
    setTextProperty("textDecoration", newDecoration);
  };

  return (
    <button
      onClick={handleUnderlineToggle}
      className={`p-2 border rounded-md hover:bg-gray-50 transition-colors ${
        isUnderlined ? "bg-blue-100 border-blue-300 text-blue-600" : "border-gray-300 text-gray-600"
      }`}
      title="Underline"
    >
      <UnderlineIcon className="w-4 h-4" />
    </button>
  );
};

export default UnderlineButton;

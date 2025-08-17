"use client";

import React, { useEffect } from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import { BoldIcon } from "@heroicons/react/24/outline";

const BoldButton: React.FC = () => {
  const { textProperties, setTextProperty } = useCanvasStore();
  const isBold = textProperties.fontWeight === "bold";

  const handleBoldToggle = React.useCallback(() => {
    const newWeight = isBold ? "normal" : "bold";
    setTextProperty("fontWeight", newWeight);
  }, [isBold, setTextProperty]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "b") {
        event.preventDefault();
        handleBoldToggle();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleBoldToggle]);

  return (
    <button
      onClick={handleBoldToggle}
      className={`p-2 border rounded-md hover:bg-gray-50 transition-colors ${
        isBold
          ? "bg-blue-100 border-blue-300 text-blue-600"
          : "border-gray-300 text-gray-600"
      }`}
      title="Bold"
    >
      <BoldIcon className="w-4 h-4" />
    </button>
  );
};

export default BoldButton;

"use client";

import React, { useEffect } from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import { UnderlineIcon } from "@heroicons/react/24/outline";

const UnderlineButton: React.FC = () => {
  const { textProperties, setTextProperty } = useCanvasStore();
  const isUnderlined = textProperties.textDecoration === "underline";

  const handleUnderlineToggle = React.useCallback(() => {
    const newDecoration = isUnderlined ? "none" : "underline";
    setTextProperty("textDecoration", newDecoration);
  }, [isUnderlined, setTextProperty]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "u") {
        event.preventDefault();
        handleUnderlineToggle();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleUnderlineToggle]);

  return (
    <button
      onClick={handleUnderlineToggle}
      className={`p-2 border rounded-md hover:bg-gray-50 transition-colors ${
        isUnderlined
          ? "bg-blue-100 border-blue-300 text-blue-600"
          : "border-gray-300 text-gray-600"
      }`}
      title="Underline"
    >
      <UnderlineIcon className="w-4 h-4" />
    </button>
  );
};

export default UnderlineButton;

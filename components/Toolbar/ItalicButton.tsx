"use client";

import React, { useEffect } from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import { ItalicIcon } from "@heroicons/react/24/outline";

const ItalicButton: React.FC = () => {
  const { textProperties, setTextProperty } = useCanvasStore();
  const isItalic = textProperties.fontStyle === "italic";

  const handleItalicToggle = React.useCallback(() => {
    const newStyle = isItalic ? "normal" : "italic";
    setTextProperty("fontStyle", newStyle);
  }, [isItalic, setTextProperty]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "i") {
        event.preventDefault();
        handleItalicToggle();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleItalicToggle]);

  return (
    <button
      onClick={handleItalicToggle}
      className={`p-2 border rounded-md hover:bg-gray-50 transition-colors ${
        isItalic
          ? "bg-blue-100 border-blue-300 text-blue-600"
          : "border-gray-300 text-gray-600"
      }`}
      title="Italic"
    >
      <ItalicIcon className="w-4 h-4" />
    </button>
  );
};

export default ItalicButton;

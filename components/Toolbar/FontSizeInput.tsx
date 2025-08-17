"use client";

import React, { useState } from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import { PlusIcon, MinusIcon } from "@heroicons/react/24/outline";

const FontSizeInput: React.FC = () => {
  const { textProperties, setTextProperty } = useCanvasStore();
  const currentFontSize = textProperties.fontSize;
  const [inputValue, setInputValue] = useState(currentFontSize.toString());

  // Update local input value when store value changes
  React.useEffect(() => {
    setInputValue(currentFontSize.toString());
  }, [currentFontSize]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (isNaN(parseInt(value))) {
      setInputValue("");
    } else setInputValue(value);
  };

  const handleInputBlur = () => {
    const value = parseInt(inputValue);
    if (!isNaN(value) && value >= 6 && value <= 144) {
      setTextProperty("fontSize", value);
    } else {
      setTextProperty("fontSize", 6);
      setInputValue("6");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleInputBlur();
      e.currentTarget.blur();
    }
  };

  const handleIncrement = () => {
    const newValue = Math.min(currentFontSize + 1, 144);
    setTextProperty("fontSize", newValue);
  };

  const handleDecrement = () => {
    const newValue = Math.max(currentFontSize - 1, 6);
    setTextProperty("fontSize", newValue);
  };

  return (
    <div className="flex items-center">
      <button
        onClick={handleDecrement}
        className="p-2 border border-gray-300 rounded-l-md hover:bg-gray-50 transition-colors text-gray-600 border-r-0"
        title="Decrease font size"
        disabled={currentFontSize <= 6}
      >
        <MinusIcon className="w-4 h-4" />
      </button>
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onBlur={handleInputBlur}
        onKeyDown={handleKeyDown}
        className="w-16 border border-gray-300 p-1.5 text-sm text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        min="6"
        max="144"
        title={`Font size: ${currentFontSize}px`}
      />
      <button
        onClick={handleIncrement}
        className="p-2 border border-gray-300 rounded-r-md hover:bg-gray-50 transition-colors text-gray-600 border-l-0"
        title="Increase font size"
        disabled={currentFontSize >= 144}
      >
        <PlusIcon className="w-4 h-4" />
      </button>
    </div>
  );
};

export default FontSizeInput;

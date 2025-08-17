"use client";

import React, { useState, useRef, useEffect } from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import useHandleOutsidePopUpClick from "@/hooks/useHandleOutsidePopUpClick";
import { EyeIcon } from "@heroicons/react/24/outline";

const OpacityButton: React.FC = () => {
  const { textProperties, setTextProperty, activeObject } = useCanvasStore();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  useHandleOutsidePopUpClick(popupRef, () => setIsPopupOpen(false));

  const opacityPercentage = Math.round(textProperties.opacity * 100);

  const handleOpacityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setTextProperty("opacity", value / 100);
  };

  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={togglePopup}
        disabled={!activeObject || activeObject.type !== "textbox"}
        className={`p-2 border rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
          isPopupOpen
            ? "bg-blue-100 border-blue-300 text-blue-600"
            : "border-gray-300 text-gray-600"
        }`}
        title={`Opacity: ${opacityPercentage}%`}
      >
        <div className="flex items-center gap-1">
          <EyeIcon className="w-4 h-4" />
          <span className="text-xs">{opacityPercentage}%</span>
        </div>
      </button>

      {isPopupOpen && (
        <div
          ref={popupRef}
          className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 p-3 w-60 z-50"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Opacity</span>
            <span className="text-sm font-mono text-gray-600">
              {opacityPercentage}%
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">0%</span>
            <input
              type="range"
              min="0"
              max="100"
              value={opacityPercentage}
              onChange={handleOpacityChange}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer opacity-slider"
              style={{
                background: `linear-gradient(to right, #e5e7eb 0%, #3b82f6 ${opacityPercentage}%, #e5e7eb ${opacityPercentage}%)`,
              }}
            />
            <span className="text-xs text-gray-500">100%</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default OpacityButton;

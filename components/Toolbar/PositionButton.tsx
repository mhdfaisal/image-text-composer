"use client";

import React, { useState, useRef } from "react";
import ArrangeTab from "./ArrangeTab";
import LayersTab from "./LayersTab";
import useHandleOutsidePopUpClick from "@/hooks/useHandleOutsidePopUpClick";

const PositionButton: React.FC = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [tab, setTab] = useState("arrange");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  useHandleOutsidePopUpClick(popupRef, () => setIsPopupOpen(false));

  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={togglePopup}
        className={`py-[2px] px-2 border-1 rounded text-xs ${
          isPopupOpen
            ? "bg-blue-100 border-blue-300"
            : "border-gray-300 hover:border-gray-400"
        }`}
      >
        Position
      </button>

      {isPopupOpen && (
        <div
          ref={popupRef}
          className="w-80 bg-white rounded-xl shadow p-4 text-sm font-sans border border-gray-200 absolute top-full left-0 mt-1 z-50"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-800">Position</h2>
            <button 
              className="text-gray-500 hover:text-gray-700" 
              onClick={() => setIsPopupOpen(false)}
            >
              ✕
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-4">
            <button
              className={`flex-1 pb-2 font-medium ${
                tab === "arrange"
                  ? "border-b-2 border-purple-500 text-purple-500"
                  : "text-gray-500"
              }`}
              onClick={() => setTab("arrange")}
            >
              Arrange
            </button>
            <button
              className={`flex-1 pb-2 font-medium ${
                tab === "layers"
                  ? "border-b-2 border-purple-500 text-purple-500"
                  : "text-gray-500"
              }`}
              onClick={() => setTab("layers")}
            >
              Layers
            </button>
          </div>

          {tab === "arrange" && <ArrangeTab />}
          {tab === "layers" && <LayersTab />}
        </div>
      )}
    </div>
  );
};

export default PositionButton;
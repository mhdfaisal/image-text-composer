"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";

const SAMPLE_FONTS = [
  "Arial",
  "Courier New",
  "Georgia",
  "Times New Roman",
  "Verdana",
];

const FontFamilySelector: React.FC = () => {
  const { textProperties, setTextProperty } = useCanvasStore();
  const currentFont = textProperties.fontFamily;

  const handleFontChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTextProperty("fontFamily", e.target.value);
  };

  return (
    <div className="">
      <select
        value={currentFont}
        onChange={handleFontChange}
        className="w-full border border-gray-300 rounded p-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        style={{ fontFamily: currentFont }}
      >
        {SAMPLE_FONTS.map((font) => (
          <option key={font} value={font} style={{ fontFamily: font }}>
            {font}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FontFamilySelector;

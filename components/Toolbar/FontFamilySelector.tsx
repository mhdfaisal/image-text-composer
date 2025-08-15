"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import * as fabric from "fabric";

const SAMPLE_FONTS = [
  "Arial",
  "Courier New",
  "Georgia",
  "Times New Roman",
  "Verdana",
];

const FontFamilySelector: React.FC = () => {
  const { activeObject, updateTextProperty } = useCanvasStore();
  const currentFont = (activeObject as fabric.Textbox)?.fontFamily || "Arial";

  const handleFontChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateTextProperty("fontFamily", e.target.value);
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
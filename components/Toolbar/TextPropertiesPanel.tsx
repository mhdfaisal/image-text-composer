"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";

import FontFamilySelector from "./FontFamilySelector";
import FontSizeInput from "./FontSizeInput";
import ColorPicker from "./ColorPicker";
import OpacityButton from "./OpacityButton";
import BoldButton from "./BoldButton";
import ItalicButton from "./ItalicButton";
import UnderlineButton from "./UnderlineButton";
import TextAlignButton from "./TextAlignButton";
import PositionButton from "./PositionButton";
import DeleteButton from "./DeleteButton";

const TextPropertiesPanel = () => {
  const { activeObject } = useCanvasStore();

  if (!activeObject) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm w-full py-2 px-3 flex items-center justify-center gap-2">
      {/* Font Controls */}
      <div className="flex items-center gap-2">
        <FontFamilySelector />
        <FontSizeInput />
      </div>
      
      {/* Visual separator */}
      <div className="w-px h-6 bg-gray-200" />
      
      {/* Color & Opacity Controls */}
      <div className="flex items-center gap-2">
        <ColorPicker />
        <OpacityButton />
      </div>
      
      {/* Visual separator */}
      <div className="w-px h-6 bg-gray-200" />
      
      {/* Text Formatting Controls */}
      <div className="flex items-center gap-1">
        <BoldButton />
        <ItalicButton />
        <UnderlineButton />
        <TextAlignButton />
      </div>
      
      {/* Visual separator */}
      <div className="w-px h-6 bg-gray-200" />
      
      {/* Action Controls */}
      <div className="flex items-center gap-2">
        <PositionButton />
        <DeleteButton />
      </div>
    </div>
  );
};

export default TextPropertiesPanel;

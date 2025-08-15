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
    <div className="bg-white rounded-sm w-full py-0.5 px-2 flex items-center">
      <FontFamilySelector />
      <FontSizeInput />
      <ColorPicker />
      <OpacityButton />
      <div className="flex">
        <BoldButton />
        <ItalicButton />
        <TextAlignButton />
        <UnderlineButton />
      </div>
      <PositionButton />
      <DeleteButton />
    </div>
  );
};

export default TextPropertiesPanel;

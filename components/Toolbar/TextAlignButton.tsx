"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import {
  TEXT_ALIGN,
  TextAlign,
  TEXT_ALIGN_VALUES,
} from "@/constants/textAlignment";
import { 
  Bars3Icon,
  Bars3CenterLeftIcon, 
  Bars3BottomRightIcon 
} from "@heroicons/react/24/outline";

const TextAlignButton: React.FC = () => {
  const { textProperties, setTextProperty, activeObject } = useCanvasStore();
  const textAlign = textProperties.textAlign as TextAlign;

  const cycleTextAlign = () => {
    const alignments = TEXT_ALIGN_VALUES;
    const currentIndex = alignments.indexOf(textAlign);
    const nextIndex = (currentIndex + 1) % alignments.length;
    const nextAlign = alignments[nextIndex];

    setTextProperty("textAlign", nextAlign);
  };

  const getAlignIcon = () => {
    switch (textAlign) {
      case TEXT_ALIGN.LEFT:
        return <Bars3Icon className="w-4 h-4" />;
      case TEXT_ALIGN.CENTER:
        return <Bars3CenterLeftIcon className="w-4 h-4" />;
      case TEXT_ALIGN.RIGHT:
        return <Bars3BottomRightIcon className="w-4 h-4" />;
      default:
        return <Bars3Icon className="w-4 h-4" />;
    }
  };

  return (
    <button
      onClick={cycleTextAlign}
      disabled={!activeObject || activeObject.type !== "textbox"}
      className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-gray-600"
      title={`Text alignment: ${textAlign}`}
    >
      {getAlignIcon()}
    </button>
  );
};

export default TextAlignButton;

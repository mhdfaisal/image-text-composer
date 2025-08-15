"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import {
  TEXT_ALIGN,
  TextAlign,
  TEXT_ALIGN_VALUES,
} from "@/constants/textAlignment";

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
        return "LeftIcon";
      case TEXT_ALIGN.CENTER:
        return "CenterIcon";
      case TEXT_ALIGN.RIGHT:
        return "RightIcon";
      default:
        return "LeftIcon";
    }
  };

  return (
    <div className="">
      <button
        onClick={cycleTextAlign}
        disabled={!activeObject || activeObject.type !== "textbox"}
        className="py-[4px] px-[4px] border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed text-sm font-mono"
        title={`Text alignment: ${textAlign}`}
      >
        {getAlignIcon()}
      </button>
    </div>
  );
};

export default TextAlignButton;

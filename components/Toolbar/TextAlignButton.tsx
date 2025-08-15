"use client";

import React, { useState, useEffect } from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import {
  TEXT_ALIGN,
  TextAlign,
  TEXT_ALIGN_VALUES,
} from "@/constants/textAlignment";
import * as fabric from "fabric";

const TextAlignButton: React.FC = () => {
  const { activeObject, updateTextProperty } = useCanvasStore();
  const [textAlign, setTextAlign] = useState<TextAlign>(TEXT_ALIGN.LEFT);

  useEffect(() => {
    if (activeObject && activeObject.type === "textbox") {
      const textbox = activeObject as fabric.Textbox;
      const currentAlign = textbox.textAlign || TEXT_ALIGN.LEFT;
      setTextAlign(currentAlign as TextAlign);
    } else {
      setTextAlign(TEXT_ALIGN.LEFT);
    }
  }, [activeObject]);

  const cycleTextAlign = () => {
    const alignments = TEXT_ALIGN_VALUES;
    const currentIndex = alignments.indexOf(textAlign);
    const nextIndex = (currentIndex + 1) % alignments.length;
    const nextAlign = alignments[nextIndex];

    setTextAlign(nextAlign);
    updateTextProperty("textAlign", nextAlign);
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

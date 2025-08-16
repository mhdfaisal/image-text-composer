"use client";
import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";

const Navbar = () => {
  const {
    addText,
    backgroundImage,
    undo,
    redo,
    history,
    historyIndex,
    destroyCanvas,
    exportCanvas,
  } = useCanvasStore();
  return (
    <nav className="flex items-center p-4 h-[57px] bg-gradient-to-r from-[#00c4cc] to-[#7d2ae8]">
      <button
        onClick={addText}
        className="text-white border-2 border-white rounded px-4 py-2 hover:bg-white hover:text-[#00c4cc] hover:cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:bg-gray-400 disabled:hover:text-white"
        disabled={!backgroundImage}
      >
        Add Text
      </button>

      <button
        onClick={undo}
        className="ml-2 text-white border-2 border-white rounded px-4 py-2 hover:bg-white hover:text-[#00c4cc] hover:cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:bg-gray-400 disabled:hover:text-white"
        disabled={historyIndex <= 0}
      >
        Undo
      </button>

      <button
        onClick={redo}
        className="ml-2 text-white border-2 border-white rounded px-4 py-2 hover:bg-white hover:text-[#00c4cc] hover:cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:bg-gray-400 disabled:hover:text-white"
        disabled={historyIndex >= history.length - 1}
      >
        Redo
      </button>

      <button
        onClick={exportCanvas}
        className="ml-2 text-white border-2 border-white rounded px-4 py-2 hover:bg-white hover:text-green-500 hover:cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:bg-gray-400 disabled:hover:text-white"
        disabled={!backgroundImage}
      >
        Export
      </button>

      <button
        onClick={destroyCanvas}
        className="ml-2 text-white border-2 border-white rounded px-4 py-2 hover:bg-white hover:text-red-500 hover:cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:bg-gray-400 disabled:hover:text-white"
        disabled={!backgroundImage}
      >
        Reset
      </button>
    </nav>
  );
};

export default Navbar;

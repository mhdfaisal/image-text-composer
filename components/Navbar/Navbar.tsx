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
    <nav className="flex items-center justify-between px-6 py-3 h-16 bg-gradient-to-r from-[#00c4cc] to-[#7d2ae8] shadow-lg">
      <div className="flex items-center gap-3">
        <button
          onClick={addText}
          className="group relative px-5 py-2.5 text-sm font-medium text-white bg-white/10 border border-white/30 rounded-lg backdrop-blur-sm transition-all duration-200 ease-in-out hover:bg-white hover:text-[#00c4cc] hover:shadow-lg hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white/10 disabled:hover:text-white disabled:hover:scale-100 disabled:hover:shadow-none"
          disabled={!backgroundImage}
        >
          Add Text
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={undo}
            className="group relative px-4 py-2.5 text-sm font-medium text-white bg-white/10 border border-white/30 rounded-lg backdrop-blur-sm transition-all duration-200 ease-in-out hover:bg-white hover:text-[#00c4cc] hover:shadow-lg hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white/10 disabled:hover:text-white disabled:hover:scale-100 disabled:hover:shadow-none"
            disabled={historyIndex <= 0}
          >
            Undo
          </button>

          <button
            onClick={redo}
            className="group relative px-4 py-2.5 text-sm font-medium text-white bg-white/10 border border-white/30 rounded-lg backdrop-blur-sm transition-all duration-200 ease-in-out hover:bg-white hover:text-[#00c4cc] hover:shadow-lg hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white/10 disabled:hover:text-white disabled:hover:scale-100 disabled:hover:shadow-none"
            disabled={historyIndex >= history.length - 1}
          >
            Redo
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={exportCanvas}
          className="group relative px-5 py-2.5 text-sm font-medium text-white bg-green-500/20 border border-green-400/50 rounded-lg backdrop-blur-sm transition-all duration-200 ease-in-out hover:bg-green-500 hover:text-white hover:shadow-lg hover:shadow-green-500/25 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-green-400/50 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-green-500/20 disabled:hover:text-white disabled:hover:scale-100 disabled:hover:shadow-none"
          disabled={!backgroundImage}
        >
          Export
        </button>

        <button
          onClick={destroyCanvas}
          className="group relative px-5 py-2.5 text-sm font-medium text-white bg-red-500/20 border border-red-400/50 rounded-lg backdrop-blur-sm transition-all duration-200 ease-in-out hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-500/25 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-red-400/50 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-red-500/20 disabled:hover:text-white disabled:hover:scale-100 disabled:hover:shadow-none"
          disabled={!backgroundImage}
        >
          Reset
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

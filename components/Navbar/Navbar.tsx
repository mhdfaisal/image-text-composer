"use client";
import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";

const Navbar = () => {
  const { addText, backgroundImage } = useCanvasStore();
  return (
    <nav className="flex items-center p-4 h-[57px] bg-gradient-to-r from-[#00c4cc] to-[#7d2ae8]">
      <button
        onClick={addText}
        className="text-white border-2 border-white rounded px-4 py-2 hover:bg-white hover:text-[#00c4cc] hover:cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:bg-gray-400 disabled:hover:text-white"
        disabled={!backgroundImage}
      >
        Add Text
      </button>
    </nav>
  );
};

export default Navbar;

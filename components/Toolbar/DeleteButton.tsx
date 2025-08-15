"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";

const DeleteButton: React.FC = () => {
  const { activeObject, deleteActiveObject } = useCanvasStore();

  const handleDelete = () => {
    deleteActiveObject();
  };

  return (
    <div className="">
      <button
        onClick={handleDelete}
        disabled={!activeObject}
        className="py-[2px] px-2 border border-red-300 rounded bg-red-50 text-red-600 hover:bg-red-100 focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
        title="Delete object"
      >
        🗑️
      </button>
    </div>
  );
};

export default DeleteButton;
"use client";

import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import { TrashIcon } from "@heroicons/react/24/outline";

const DeleteButton: React.FC = () => {
  const { activeObject, deleteActiveObject } = useCanvasStore();

  const handleDelete = () => {
    deleteActiveObject();
  };

  return (
    <button
      onClick={handleDelete}
      disabled={!activeObject}
      className="p-2 border border-red-300 rounded-md bg-red-50 text-red-600 hover:bg-red-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      title="Delete object"
    >
      <TrashIcon className="w-4 h-4" />
    </button>
  );
};

export default DeleteButton;
"use client";

import React, { useEffect } from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import { TrashIcon } from "@heroicons/react/24/outline";

const DeleteButton: React.FC = () => {
  const { activeObject, deleteActiveObject } = useCanvasStore();

  const handleDelete = React.useCallback(() => {
    if (activeObject) {
      deleteActiveObject();
    }
  }, [activeObject, deleteActiveObject]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.key === "Delete" || event.key === "Backspace") &&
        activeObject
      ) {
        const focusedElement = document.activeElement;
        if (
          focusedElement &&
          (focusedElement.tagName === "INPUT" ||
            focusedElement.tagName === "TEXTAREA" ||
            focusedElement.getAttribute("contenteditable") === "true")
        ) {
          return;
        }

        if (activeObject.type === "textbox") {
          const textbox = activeObject as { isEditing?: boolean };
          if (textbox.isEditing) {
            return;
          }
        }

        event.preventDefault();
        handleDelete();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleDelete, activeObject]);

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

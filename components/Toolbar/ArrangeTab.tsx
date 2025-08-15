import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";

const ArrangeTab: React.FC = () => {
  const { 
    moveObjectForward, 
    moveObjectBackward, 
    moveObjectToFront, 
    moveObjectToBack,
    canMoveForward,
    canMoveBackward,
    canMoveToFront,
    canMoveToBack
  } = useCanvasStore();

  const handleZIndexAction = (action: string) => {
    switch (action) {
      case "forward":
        moveObjectForward();
        break;
      case "backward":
        moveObjectBackward();
        break;
      case "front":
        moveObjectToFront();
        break;
      case "back":
        moveObjectToBack();
        break;
      default:
        console.log(`Unknown z-index action: ${action}`);
    }
  };

  const handleAlignAction = (alignment: string) => {
    // TODO: Implement alignment functionality with canvas store
    console.log(`Align action: ${alignment}`);
  };

  return (
    <div>
      {/* Z-Index Controls */}
      <div className="grid grid-cols-2 gap-2 mb-6">
        <button
          onClick={() => handleZIndexAction("forward")}
          disabled={!canMoveForward}
          className={`rounded-lg py-2 ${
            canMoveForward 
              ? "bg-gray-100 hover:bg-gray-200 cursor-pointer" 
              : "bg-gray-50 text-gray-400 cursor-not-allowed"
          }`}
        >
          ↑ Forward
        </button>
        <button
          onClick={() => handleZIndexAction("backward")}
          disabled={!canMoveBackward}
          className={`rounded-lg py-2 ${
            canMoveBackward 
              ? "bg-gray-100 hover:bg-gray-200 cursor-pointer" 
              : "bg-gray-50 text-gray-400 cursor-not-allowed"
          }`}
        >
          ↓ Backward
        </button>
        <button
          onClick={() => handleZIndexAction("front")}
          disabled={!canMoveToFront}
          className={`rounded-lg py-2 ${
            canMoveToFront 
              ? "bg-gray-100 hover:bg-gray-200 cursor-pointer" 
              : "bg-gray-50 text-gray-400 cursor-not-allowed"
          }`}
        >
          ⇧ To front
        </button>
        <button
          onClick={() => handleZIndexAction("back")}
          disabled={!canMoveToBack}
          className={`rounded-lg py-2 ${
            canMoveToBack 
              ? "bg-gray-100 hover:bg-gray-200 cursor-pointer" 
              : "bg-gray-50 text-gray-400 cursor-not-allowed"
          }`}
        >
          ⇩ To back
        </button>
      </div>

      {/* Align to Page */}
      <div className="mb-4">
        <h3 className="text-xs font-medium text-gray-500 mb-2">
          Align to page
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => handleAlignAction("top")}
            className="bg-gray-100 rounded-lg py-2"
          >
            Top
          </button>
          <button
            onClick={() => handleAlignAction("left")}
            className="bg-gray-100 rounded-lg py-2"
          >
            Left
          </button>
          <button
            onClick={() => handleAlignAction("middle")}
            className="bg-gray-100 rounded-lg py-2"
          >
            Middle
          </button>
          <button
            onClick={() => handleAlignAction("center")}
            className="bg-gray-100 rounded-lg py-2"
          >
            Center
          </button>
          <button
            onClick={() => handleAlignAction("bottom")}
            className="bg-gray-100 rounded-lg py-2"
          >
            Bottom
          </button>
          <button
            onClick={() => handleAlignAction("right")}
            className="bg-gray-100 rounded-lg py-2"
          >
            Right
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArrangeTab;

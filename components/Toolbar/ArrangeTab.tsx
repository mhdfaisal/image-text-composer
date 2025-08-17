import React from "react";
import { useCanvasStore } from "@/stores/canvasStore";

const ArrangeTab: React.FC = () => {
  const {
    moveObjectForward,
    moveObjectBackward,
    moveObjectToFront,
    moveObjectToBack,
    alignObjectTop,
    alignObjectLeft,
    alignObjectMiddle,
    alignObjectCenter,
    alignObjectBottom,
    alignObjectRight,
    snapToHorizontalCenter,
    snapToVerticalCenter,
    snapToBothCenters,
    canMoveForward,
    canMoveBackward,
    canMoveToFront,
    canMoveToBack,
    activeObject,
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
    switch (alignment) {
      case "top":
        alignObjectTop();
        break;
      case "left":
        alignObjectLeft();
        break;
      case "middle":
        alignObjectMiddle();
        break;
      case "center":
        alignObjectCenter();
        break;
      case "bottom":
        alignObjectBottom();
        break;
      case "right":
        alignObjectRight();
        break;
      default:
        console.log(`Unknown alignment action: ${alignment}`);
    }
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
            disabled={!activeObject}
            className={`rounded-lg py-2 ${
              activeObject
                ? "bg-gray-100 hover:bg-gray-200 cursor-pointer"
                : "bg-gray-50 text-gray-400 cursor-not-allowed"
            }`}
          >
            Top
          </button>
          <button
            onClick={() => handleAlignAction("left")}
            disabled={!activeObject}
            className={`rounded-lg py-2 ${
              activeObject
                ? "bg-gray-100 hover:bg-gray-200 cursor-pointer"
                : "bg-gray-50 text-gray-400 cursor-not-allowed"
            }`}
          >
            Left
          </button>
          <button
            onClick={() => handleAlignAction("middle")}
            disabled={!activeObject}
            className={`rounded-lg py-2 ${
              activeObject
                ? "bg-gray-100 hover:bg-gray-200 cursor-pointer"
                : "bg-gray-50 text-gray-400 cursor-not-allowed"
            }`}
          >
            Middle
          </button>
          <button
            onClick={() => handleAlignAction("center")}
            disabled={!activeObject}
            className={`rounded-lg py-2 ${
              activeObject
                ? "bg-gray-100 hover:bg-gray-200 cursor-pointer"
                : "bg-gray-50 text-gray-400 cursor-not-allowed"
            }`}
          >
            Center
          </button>
          <button
            onClick={() => handleAlignAction("bottom")}
            disabled={!activeObject}
            className={`rounded-lg py-2 ${
              activeObject
                ? "bg-gray-100 hover:bg-gray-200 cursor-pointer"
                : "bg-gray-50 text-gray-400 cursor-not-allowed"
            }`}
          >
            Bottom
          </button>
          <button
            onClick={() => handleAlignAction("right")}
            disabled={!activeObject}
            className={`rounded-lg py-2 ${
              activeObject
                ? "bg-gray-100 hover:bg-gray-200 cursor-pointer"
                : "bg-gray-50 text-gray-400 cursor-not-allowed"
            }`}
          >
            Right
          </button>
        </div>
      </div>

      {/* Snap to Center */}
      <div className="mb-4">
        <h3 className="text-xs font-medium text-gray-500 mb-2">
          Snap to center
        </h3>
        <div className="grid grid-cols-1 gap-2">
          <button
            onClick={snapToHorizontalCenter}
            disabled={!activeObject}
            className={`rounded-lg py-2 ${
              activeObject
                ? "bg-gray-100 hover:bg-gray-200 cursor-pointer"
                : "bg-gray-50 text-gray-400 cursor-not-allowed"
            }`}
            title="Snap to horizontal center (Ctrl/Cmd + Shift + H)"
          >
            Horizontal Center
          </button>
          <button
            onClick={snapToVerticalCenter}
            disabled={!activeObject}
            className={`rounded-lg py-2 ${
              activeObject
                ? "bg-gray-100 hover:bg-gray-200 cursor-pointer"
                : "bg-gray-50 text-gray-400 cursor-not-allowed"
            }`}
            title="Snap to vertical center (Ctrl/Cmd + Shift + V)"
          >
            Vertical Center
          </button>
          <button
            onClick={snapToBothCenters}
            disabled={!activeObject}
            className={`rounded-lg py-2 ${
              activeObject
                ? "bg-gray-100 hover:bg-gray-200 cursor-pointer"
                : "bg-gray-50 text-gray-400 cursor-not-allowed"
            }`}
            title="Snap to both centers (Ctrl/Cmd + Shift + C)"
          >
            Both Centers
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArrangeTab;

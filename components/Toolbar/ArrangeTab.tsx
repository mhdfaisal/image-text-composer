import React from "react";

const ArrangeTab: React.FC = () => {
  const handleZIndexAction = (action: string) => {
    // TODO: Implement z-index functionality with canvas store
    console.log(`Z-index action: ${action}`);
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
          className="bg-gray-100 rounded-lg py-2"
        >
          ↑ Forward
        </button>
        <button
          onClick={() => handleZIndexAction("backward")}
          className="bg-gray-100 rounded-lg py-2"
        >
          ↓ Backward
        </button>
        <button
          onClick={() => handleZIndexAction("front")}
          className="bg-gray-100 rounded-lg py-2"
        >
          ⇧ To front
        </button>
        <button
          onClick={() => handleZIndexAction("back")}
          className="bg-gray-100 rounded-lg py-2"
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

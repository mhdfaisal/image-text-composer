import React from "react";
import { useDrag, useDrop } from "react-dnd";

export interface Layer {
  id: number;
  text: string;
}

export interface LayerItemProps {
  layer: Layer;
  index: number;
  moveLayer: (from: number, to: number) => void;
  isSelected: boolean;
}

const ItemTypes = {
  LAYER: "layer",
};

const LayerItem: React.FC<LayerItemProps> = ({
  layer,
  index,
  moveLayer,
  isSelected,
}) => {
  const ref = React.useRef<HTMLDivElement>(null);

  const [, drop] = useDrop({
    accept: ItemTypes.LAYER,
    hover(item: { id: number; index: number }) {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;
      moveLayer(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.LAYER,
    item: { id: layer.id, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(drop(ref));

  return (
    <div
      ref={ref}
      className={`flex items-center justify-start gap-3 px-3 py-2 rounded-lg border ${
        isSelected ? "border-purple-500" : "border-transparent"
      } bg-gray-200 cursor-move`}
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      {/* drag handle */}
      <div className="flex flex-col gap-[2px] text-gray-600">
        <span className="w-1 h-1 bg-gray-600 rounded"></span>
        <span className="w-1 h-1 bg-gray-600 rounded"></span>
        <span className="w-1 h-1 bg-gray-600 rounded"></span>
        <span className="w-1 h-1 bg-gray-600 rounded"></span>
      </div>
      <div className="flex-1 font-medium">{layer.text}</div>
    </div>
  );
};

export default LayerItem;
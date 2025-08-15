import React, { useState, useCallback } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import LayerItem, { Layer } from "./LayerItem";

const LayersTab: React.FC = () => {
  const [layers, setLayers] = useState<Layer[]>([
    { id: 1, text: "Heading" },
    { id: 2, text: "Design.CO" },
    { id: 3, text: "Code Book" },
    { id: 4, text: "{ }" },
    { id: 5, text: "Black Bar" },
  ]);

  const moveLayer = useCallback(
    (from: number, to: number) => {
      setLayers((prev) => {
        const updated = [...prev];
        const [removed] = updated.splice(from, 1);
        updated.splice(to, 0, removed);
        return updated;
      });
    },
    [setLayers]
  );

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-col gap-2">
        {layers.map((layer, idx) => (
          <LayerItem
            key={layer.id}
            layer={layer}
            index={idx}
            moveLayer={moveLayer}
            isSelected={idx === 0}
          />
        ))}
      </div>
    </DndProvider>
  );
};

export default LayersTab;
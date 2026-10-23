import React from "react";
import states from "@/data/mexico-states-map.json";

interface MexicoMapLayerProps {
  transform?: string;
  className?: string;
}

export default function MexicoMapLayer({
  transform = "translate(50, 60) scale(1.5)",
  className = "",
}: MexicoMapLayerProps) {
  return (
    <g id="mexico-territory-map" transform={transform} className={className}>
      {/* 1. Subtle territory fill across all 32 federal states */}
      {states.map((state) => (
        <path
          key={`fill-${state.id}`}
          id={`map-fill-${state.id.toLowerCase()}`}
          data-state={state.name}
          d={state.d}
          fill="#00b140"
          fillOpacity={0.05}
          stroke="none"
        />
      ))}

      {/* 2. Tenous architecture state borders */}
      {states.map((state) => (
        <path
          key={`stroke-${state.id}`}
          id={`map-border-${state.id.toLowerCase()}`}
          data-state={state.name}
          d={state.d}
          fill="none"
          stroke="#00b140"
          strokeOpacity={0.28}
          strokeWidth={0.85}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

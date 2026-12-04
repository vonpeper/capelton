import React from "react";
import states from "@/data/us-states-map.json";

interface USMapLayerProps {
  transform?: string;
  className?: string;
}

const separatorD = "m 215,493 v 55 l 36,45 m -251,-168 h 147 l 68,68 h 85 l 54,54 v 46";

export default function USMapLayer({
  transform = "translate(220, 35) scale(1.25)",
  className = "",
}: USMapLayerProps) {
  return (
    <g id="us-territory-map" transform={transform} className={className}>
      {/* Subtle territory fill and tenuous architectural state borders */}
      {states.map((state) => (
        <path
          key={state.id}
          id={`state-${state.id}`}
          d={state.d}
          fill="#00b140"
          fillOpacity={0.05}
          stroke="#00b140"
          strokeOpacity={0.28}
          strokeWidth={0.85}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ))}
      {/* Architectural separator line for Alaska and Hawaii insets */}
      <path
        d={separatorD}
        fill="none"
        stroke="#00b140"
        strokeOpacity={0.22}
        strokeWidth={0.8}
        strokeDasharray="2 3"
      />
    </g>
  );
}

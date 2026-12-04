import React from "react";
import states from "@/data/mexico-states-map.json";

interface MexicoMapLayerProps {
  transform?: string;
  className?: string;
}

// Pre-combine all 32 state geometries into compound paths to keep DOM nodes minimal (2 nodes vs 64)
const combinedStatePaths = states.map((state) => state.d).join(" ");

export default function MexicoMapLayer({
  transform = "translate(50, 60) scale(1.5)",
  className = "",
}: MexicoMapLayerProps) {
  return (
    <g id="mexico-territory-map" transform={transform} className={className}>
      {/* 1. Subtle territory fill across all 32 federal states (single compound path) */}
      <path
        id="map-fill-compound"
        d={combinedStatePaths}
        fill="#00b140"
        fillOpacity={0.05}
        stroke="none"
      />

      {/* 2. Tenous architecture state borders (single compound stroke path) */}
      <path
        id="map-border-compound"
        d={combinedStatePaths}
        fill="none"
        stroke="#00b140"
        strokeOpacity={0.28}
        strokeWidth={0.85}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </g>
  );
}

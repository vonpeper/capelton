"use client";

import React from "react";

interface SciFiHeadingProps {
  text?: string;
  lines?: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  showLaser?: boolean;
  showHudTag?: boolean;
  hudTag?: string;
  align?: "center" | "left" | "right";
  delay?: number;
  duration?: number;
  scrambleOnHover?: boolean;
  trigger?: boolean;
}

/**
 * Heading component adhering strictly to Capelton's official engineering typography:
 * - Font: Kanit (Standard family)
 * - Weight: Bold (700) / SemiBold (600) — NO SUPER BOLD (no 900 Black)
 * - Color: Neutral dark (#1d1d1f / #222) — NO arbitrary colors, NO laser glow, NO matrix scramble
 * - Pure GPU CSS rendering without runtime animation overhead (Zero TBT impact)
 */
export default function SciFiHeading({
  text,
  lines,
  as: Component = "h1",
  className = "",
  align = "center",
}: SciFiHeadingProps) {
  const contentLines = lines || (text ? [text] : []);
  const fullText = contentLines.join(" ");

  const alignClasses =
    align === "left"
      ? "text-left items-start"
      : align === "right"
      ? "text-right items-end"
      : "text-center items-center";

  return (
    <div
      className={`relative flex flex-col ${alignClasses} select-text`}
      aria-label={fullText}
    >
      <Component className={`${className} font-bold text-[#1d1d1f] font-kanit`}>
        {contentLines.map((line, idx) => (
          <span key={idx} className="block leading-[1.10]">
            {line}
          </span>
        ))}
      </Component>
    </div>
  );
}

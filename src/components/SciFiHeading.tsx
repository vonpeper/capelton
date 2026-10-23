"use client";

import React from "react";
import { motion } from "framer-motion";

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
 */
export default function SciFiHeading({
  text,
  lines,
  as: Component = "h1",
  className = "",
  align = "center",
  delay = 100,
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
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.6,
        delay: delay > 10 ? (delay / 1000) * 0.4 : delay * 0.4,
        ease: [0.16, 1, 0.3, 1],
      }}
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
    </motion.div>
  );
}

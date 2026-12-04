"use client";

import React, { useEffect, useRef, useState } from "react";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none" | "scale";
  className?: string;
  duration?: number;
  threshold?: number;
}

// Single static shared IntersectionObserver for all FadeIn elements across the entire page.
// Prevents instantiating dozens of observers and saves CPU during hydration.
let sharedObserver: IntersectionObserver | null = null;
const observedCallbacks = new Map<Element, () => void>();

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cb = observedCallbacks.get(entry.target);
            if (cb) {
              cb();
              observedCallbacks.delete(entry.target);
              sharedObserver?.unobserve(entry.target);
            }
          }
        });
      },
      { rootMargin: "60px 0px" }
    );
  }
  return sharedObserver;
}

export default function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
  duration = 600,
}: FadeInProps) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = domRef.current;
    if (!el) return;

    // Fast path: if element is already within initial viewport, render visible immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80 && rect.bottom > -80) {
      setIsVisible(true);
      return;
    }

    const observer = getSharedObserver();
    if (!observer) {
      setIsVisible(true);
      return;
    }

    observedCallbacks.set(el, () => setIsVisible(true));
    observer.observe(el);

    return () => {
      observedCallbacks.delete(el);
      observer.unobserve(el);
    };
  }, []);

  const delayMs = delay > 5 ? delay : delay * 1000;
  const durationMs = duration > 10 ? duration : duration * 1000;

  const getTransform = () => {
    if (isVisible) return "none";
    switch (direction) {
      case "up":
        return "translate3d(0, 28px, 0)";
      case "down":
        return "translate3d(0, -28px, 0)";
      case "left":
        return "translate3d(28px, 0, 0)";
      case "right":
        return "translate3d(-28px, 0, 0)";
      case "scale":
        return "scale(0.96)";
      case "none":
      default:
        return "none";
    }
  };

  return (
    <div
      ref={domRef}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition: `opacity ${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform ${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
        willChange: isVisible ? "auto" : "opacity, transform",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

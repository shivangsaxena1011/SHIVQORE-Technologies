"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

export function CursorAura() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const { reducedMotion, theme } = useTheme();

  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion]);

  if (reducedMotion || theme === "light" || pos.x < -400) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      style={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(37, 200, 245, 0.055), rgba(145, 104, 245, 0.02) 40%, transparent 72%)`,
      }}
    />
  );
}

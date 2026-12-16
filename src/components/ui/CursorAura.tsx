"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

export function CursorAura() {
  const auraRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, theme } = useTheme();

  useEffect(() => {
    if (reducedMotion || theme === "light") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId = 0;
    let latestX = -500;
    let latestY = -500;

    const update = () => {
      rafId = 0;
      if (!auraRef.current) return;
      auraRef.current.style.background = `radial-gradient(480px circle at ${latestX}px ${latestY}px, rgba(37, 200, 245, 0.05), rgba(145, 104, 245, 0.02) 42%, transparent 72%)`;
    };

    const onMove = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, theme]);

  if (reducedMotion || theme === "light") return null;

  return (
    <div
      ref={auraRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useTheme } from "@/components/providers/ThemeProvider";
import { IntelligenceSphereScene } from "./IntelligenceSphereScene";

interface IntelligenceSphereCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function StaticOrbitalFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-72 w-72 sm:h-88 sm:w-88">
        <div className="absolute inset-0 rounded-full border border-[#25C8F5]/30" />
        <div className="absolute inset-6 rounded-full border border-[#9168F5]/35" />
        <div className="absolute inset-14 rounded-full border border-[#A8F0FF]/25 bg-gradient-to-br from-[#25C8F5]/10 to-[#9168F5]/15 backdrop-blur-md" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-5 w-5 rounded-full bg-[#25C8F5] shadow-[0_0_28px_#25C8F5]" />
        </div>
      </div>
    </div>
  );
}

export function IntelligenceSphereCanvas({
  scrollProgressRef,
}: IntelligenceSphereCanvasProps) {
  const { reducedMotion } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [webglSupported] = useState(() => {
    if (typeof document === "undefined") return true;
    try {
      const canvas = document.createElement("canvas");
      return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", checkViewport);

    const el = containerRef.current;
    let observer: IntersectionObserver | undefined;
    if (el && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { rootMargin: "120px" }
      );
      observer.observe(el);
    }

    return () => {
      window.removeEventListener("resize", checkViewport);
      observer?.disconnect();
    };
  }, []);

  if (reducedMotion || !webglSupported) {
    return <StaticOrbitalFallback />;
  }

  return (
    <div ref={containerRef} className="h-full w-full">
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        camera={{ position: [0, 0, isMobile ? 6.7 : 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="h-full w-full"
      >
        <IntelligenceSphereScene
          scrollProgressRef={scrollProgressRef}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  );
}

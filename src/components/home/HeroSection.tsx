"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowRight, Shield, Cpu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useTheme } from "@/components/providers/ThemeProvider";

const IntelligenceSphereCanvas = dynamic(
  () =>
    import("@/components/three/IntelligenceSphereCanvas").then(
      (mod) => mod.IntelligenceSphereCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-64 w-64 animate-pulse rounded-full border border-[#25C8F5]/20 bg-[#10182A]/50" />
      </div>
    ),
  }
);

const decorativeNodes = [
  {
    label: "SYSTEM INTEGRITY",
    position: "top-6 left-2 sm:left-4",
    accent: "bg-[#25C8F5]",
  },
  {
    label: "INTELLIGENCE NETWORK",
    position: "top-14 right-0 sm:right-2",
    accent: "bg-[#9168F5]",
  },
  {
    label: "SECURE ARCHITECTURE",
    position: "bottom-14 left-0 sm:left-2",
    accent: "bg-[#A8F0FF]",
  },
  {
    label: "RESEARCH NODE",
    position: "bottom-6 right-2 sm:right-4",
    accent: "bg-[#25C8F5]",
  },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const { reducedMotion } = useTheme();

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: heroRef.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });

    return () => {
      trigger.kill();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-tech-grid pt-28 pb-16 sm:pt-36 sm:pb-24 lg:min-h-[92vh] lg:pt-36 lg:pb-20"
    >
      {/* Atmospheric radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full opacity-30 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(37,200,245,0.28) 0%, rgba(145,104,245,0.2) 55%, transparent 80%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* LEFT COLUMN */}
        <div className="flex min-w-0 flex-col items-start lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-glow)] bg-[var(--bg-card)]/80 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#25C8F5]" aria-hidden="true" />
            <span className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--accent-blue)] sm:text-[11px] sm:tracking-[0.18em]">
              {siteConfig.eyebrow}
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
            Securing Tomorrow.
            <span className="mt-1 block bg-gradient-to-r from-[#25C8F5] via-[#A8F0FF] to-[#9168F5] bg-clip-text text-transparent">
              Engineering Intelligence.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            We help organizations strengthen their digital security and transform
            complex challenges into intelligent technology solutions.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton href="#capabilities" variant="primary">
              <span>Explore Our Capabilities</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="/contact" variant="secondary">
              <span>Discuss a Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>

          {/* Studio Positioning Strip (No fabricated metrics) */}
          <div className="mt-10 grid w-full max-w-xl grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#25C8F5]/25 bg-[#25C8F5]/10 text-[#25C8F5]">
                <Shield className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-primary)]">
                  Cybersecurity
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  Authorized audits &amp; posture reviews
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#9168F5]/25 bg-[#9168F5]/10 text-[#9168F5]">
                <Cpu className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-primary)]">
                  AI Research
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  Requirement-driven intelligent systems
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — 3D Intelligence Sphere */}
        <div className="relative h-[320px] w-full min-w-0 sm:h-[440px] lg:col-span-6 lg:h-[540px]">
          <IntelligenceSphereCanvas scrollProgressRef={scrollProgressRef} />

          {/* Decorative Architectural Labels (Explicitly non-telemetry) */}
          {decorativeNodes.map((node) => (
            <div
              key={node.label}
              aria-hidden="true"
              className={`pointer-events-none absolute ${node.position} hidden items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)]/75 px-3 py-1.5 backdrop-blur-md sm:inline-flex`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${node.accent}`} />
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-secondary)]">
                {node.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

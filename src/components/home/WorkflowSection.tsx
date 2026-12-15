"use client";

import React, { useState } from "react";
import { methodologySteps } from "@/data/approach";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WorkflowSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = methodologySteps[activeIndex];

  return (
    <section className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="HOW WE WORK"
            title="A Structured, Requirement-First Process"
            description="Every engagement follows a clear, transparent sequence—from initial discovery to mutually agreed scope and clean handover."
          />
        </Reveal>

        {/* Interactive Horizontal Stepper */}
        <Reveal delay={0.08}>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {methodologySteps.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isActive
                      ? "border-[#25C8F5]/60 bg-[var(--bg-card-elevated)] shadow-[0_0_24px_rgba(37,200,245,0.12)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)]/70 hover:border-[var(--border-glow)]"
                  }`}
                >
                  <span
                    className={`font-mono-tech text-xs font-semibold ${
                      isActive ? "text-[#25C8F5]" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="mt-2 font-display text-lg font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </span>
                  <span className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {step.summary}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Panel */}
          <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#25C8F5]">
                  Stage {activeStep.number} — {activeStep.title}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-primary)]">
                  {activeStep.detail}
                </p>
              </div>
              <div className="lg:col-span-5">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Typical Stage Outputs
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeStep.outputs.map((out) => (
                    <span
                      key={out}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-1.5 font-mono-tech text-xs text-[var(--accent-ice)]"
                    >
                      {out}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { illustrativeAiArchitecture } from "@/data/services";

export function IllustrativeAiArchitecture() {
  const [selectedId, setSelectedId] = useState(illustrativeAiArchitecture[0].id);
  const active =
    illustrativeAiArchitecture.find((s) => s.id === selectedId) ??
    illustrativeAiArchitecture[0];

  return (
    <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-6 sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#9168F5]">
            ILLUSTRATIVE ARCHITECTURE
          </span>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)]">
            Conceptual Organizational AI Flow
          </h2>
        </div>
        <span className="rounded-full border border-[#9168F5]/30 bg-[#9168F5]/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-violet)]">
          Static Blueprint • No Live Inference
        </span>
      </div>

      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
        Select any stage below to inspect how we structure private, accountable
        AI workflows around controlled data and human review.
      </p>

      {/* Interactive 5-stage pipeline */}
      <div className="mt-8 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
        {illustrativeAiArchitecture.map((stage, index) => {
          const isSelected = stage.id === selectedId;
          const borderAccent =
            stage.accent === "violet"
              ? "border-[#9168F5] shadow-[0_0_24px_rgba(145,104,245,0.18)]"
              : "border-[#25C8F5] shadow-[0_0_24px_rgba(37,200,245,0.18)]";

          return (
            <React.Fragment key={stage.id}>
              <button
                type="button"
                onClick={() => setSelectedId(stage.id)}
                className={`flex flex-1 flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200 ${
                  isSelected
                    ? `${borderAccent} bg-[var(--bg-card-elevated)]`
                    : "border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 hover:border-[var(--border-glow)]"
                }`}
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Stage {stage.step}
                </span>
                <span className="mt-1.5 font-display text-base font-semibold text-[var(--text-primary)]">
                  {stage.title}
                </span>
                <span className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {stage.subtitle}
                </span>
              </button>
              {index < illustrativeAiArchitecture.length - 1 && (
                <ArrowRight
                  className="hidden h-4 w-4 shrink-0 text-[var(--text-secondary)] lg:block"
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected stage description */}
      <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-tech text-xs font-semibold text-[#25C8F5]">
            STAGE {active.step}
          </span>
          <span className="font-display text-lg font-semibold text-[var(--text-primary)]">
            {active.title}
          </span>
          <span className="text-xs text-[var(--text-secondary)]">
            — {active.subtitle}
          </span>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {active.description}
        </p>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import React from "react";
import { BookOpen } from "lucide-react";
import { insightArticles } from "@/data/insights";
import { InsightsExplorer } from "@/components/insights/InsightsExplorer";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Research & Insights",
  description:
    "Editorial briefs on website security fundamentals, private organizational AI systems, and document intelligence engineering.",
};

export default function InsightsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-tech-grid pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#25C8F5]/30 bg-[#25C8F5]/10 px-3.5 py-1.5 text-[#25C8F5]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em]">
              Research &amp; Insights
            </span>
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Technical Briefs &amp; Architectural Thinking.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Static editorial articles exploring practical cybersecurity
            fundamentals and responsible applied AI engineering.
          </p>
        </div>
      </section>

      <section className="border-t border-[var(--border-subtle)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InsightsExplorer articles={insightArticles} />
        </div>
      </section>

      <CtaSection />
    </>
  );
}

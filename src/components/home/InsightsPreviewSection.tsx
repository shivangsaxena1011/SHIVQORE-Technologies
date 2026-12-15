import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { insightArticles } from "@/data/insights";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function InsightsPreviewSection() {
  return (
    <section className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="RESEARCH & INSIGHTS"
              title="Practical Perspectives on Security & Applied AI"
            />
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#25C8F5] transition-colors hover:text-[#A8F0FF]"
            >
              <span>View All Insights</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {insightArticles.map((article, idx) => (
            <Reveal key={article.slug} delay={idx * 0.06}>
              <Link
                href={`/insights/${article.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-6 transition-all duration-300 hover:border-[#25C8F5]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#25C8F5]">
                      {article.category}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
                      {article.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[#25C8F5] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 font-display text-xs font-semibold text-[var(--text-primary)] group-hover:text-[#25C8F5]">
                  <span>Read Brief</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

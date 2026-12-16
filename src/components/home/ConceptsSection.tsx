import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { conceptDemonstrations } from "@/data/concepts";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ConceptsSection() {
  return (
    <section className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="SELECTED SOLUTION CONCEPTS"
            title="Illustrative Capability Demonstrations"
            description="These architectural concepts demonstrate how we approach real organizational problems. They are illustrative demonstrations—not client case studies or live telemetry."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {conceptDemonstrations.map((concept, idx) => (
            <Reveal key={concept.id} delay={idx * 0.06}>
              <Link
                href={concept.targetHref}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/85 p-6 transition-all duration-300 hover:border-[#25C8F5]/40 hover:bg-[var(--bg-card-elevated)] sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[#25C8F5]/30 bg-[#25C8F5]/10 px-2.5 py-1 font-mono-tech text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--accent-blue)]">
                      {concept.badge}
                    </span>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                      {concept.domain}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-[var(--text-primary)] group-hover:text-[#25C8F5] transition-colors">
                    {concept.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {concept.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex flex-wrap gap-2">
                    {concept.architectureFocus.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#25C8F5]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { whyWorkWithUs } from "@/data/approach";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WhyUsSection() {
  return (
    <section className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="WHY WORK WITH US"
            title="Built on Clarity, Discipline, and Technical Rigor"
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyWorkWithUs.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 p-6 transition-colors hover:border-[#9168F5]/40">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9168F5]">
                  {item.tag}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

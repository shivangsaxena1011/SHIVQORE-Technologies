import type { Metadata } from "next";
import React from "react";
import { CheckCircle2, Compass } from "lucide-react";
import { approachFaqs, methodologySteps } from "@/data/approach";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How SHIVQORE Technologies works with clients: discovery, requirement analysis, feasibility evaluation, written proposal, mutual agreement, engineering, and delivery.",
};

const engagementCommitments = [
  "Every project starts with a direct discovery discussion.",
  "Requirements are analyzed thoroughly before any development begins.",
  "Technical feasibility is evaluated honestly—including when simpler tools fit better.",
  "A clear written proposal is prepared for your review.",
  "Scope, timeline, and pricing are mutually agreed upfront.",
  "Engineering begins only after explicit approval.",
  "Delivery, handover, and ongoing support are agreed separately.",
];

export default function ApproachPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-tech-grid pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#25C8F5]/30 bg-[#25C8F5]/10 px-3.5 py-1.5 text-[#25C8F5]">
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em]">
              Working Methodology
            </span>
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Every Engagement Starts With Understanding.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            We operate as an engineering partner—not an automated software
            subscription. Every project is scoped, proposed, and approved
            collaboratively before work begins.
          </p>
        </div>
      </section>

      {/* Commitments */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-7 sm:p-10">
              <SectionHeader
                eyebrow="ENGAGEMENT PRINCIPLES"
                title="How We Structure Client Collaboration"
              />
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {engagementCommitments.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4 text-sm text-[var(--text-primary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#25C8F5]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5 Detailed Phases */}
      <section className="border-t border-[var(--border-subtle)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="FIVE-STAGE PROCESS"
              title="From Discovery to Clean Handover"
            />
          </Reveal>

          <div className="mt-10 space-y-6">
            {methodologySteps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.05}>
                <div className="grid gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/85 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-3">
                    <span className="font-mono-tech text-xs font-semibold text-[#25C8F5]">
                      STAGE {step.number}
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)]">
                      {step.title}
                    </h2>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {step.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {step.detail}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 lg:col-span-3 lg:justify-end">
                    {step.outputs.map((out) => (
                      <span
                        key={out}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-1.5 font-mono-tech text-[11px] text-[var(--accent-ice)]"
                      >
                        {out}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="FREQUENTLY ASKED QUESTIONS"
              title="Clarity Before You Reach Out"
              align="center"
            />
          </Reveal>
          <div className="mt-10">
            <Accordion items={approachFaqs} />
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

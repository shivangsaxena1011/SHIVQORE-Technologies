import type { Metadata } from "next";
import React from "react";
import { ArrowRight, BrainCircuit } from "lucide-react";
import { aiResearchServices } from "@/data/services";
import { ServiceDetailSection } from "@/components/services/ServiceDetailSection";
import { IllustrativeAiArchitecture } from "@/components/services/IllustrativeAiArchitecture";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "AI Research & Product Studio",
  description:
    "Domain-specific AI prototypes, document intelligence, private knowledge search, data classification, and workflow automation engineered around real organizational requirements.",
};

export default function AiResearchPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-tech-grid pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-[#9168F5]/18 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#9168F5]/30 bg-[#9168F5]/10 px-3.5 py-1.5 text-[#9168F5]">
            <BrainCircuit className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em]">
              AI Research &amp; Product Studio
            </span>
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Intelligence Designed Around Your Needs.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            We explore, prototype, and engineer domain-specific AI solutions
            that address real organizational challenges—with clear data
            boundaries and human oversight.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <MagneticButton href="/contact?service=AI%20Research" variant="primary">
              <span>Discuss an AI Prototype</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="/approach" variant="secondary">
              <span>Explore Our Methodology</span>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Illustrative Architecture Diagram */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <IllustrativeAiArchitecture />
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-[var(--border-subtle)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {aiResearchServices.map((service) => (
            <ServiceDetailSection
              key={service.id}
              service={service}
              accent="violet"
              serviceParam="AI Research"
            />
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}

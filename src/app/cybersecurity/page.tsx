import type { Metadata } from "next";
import React from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { cybersecurityServices } from "@/data/services";
import { ServiceDetailSection } from "@/components/services/ServiceDetailSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Cybersecurity & Digital Safety",
  description:
    "Authorized website security audits, configuration reviews, vulnerability assessments, backup planning, access control reviews, and security awareness workshops.",
};

export default function CybersecurityPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-tech-grid pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#25C8F5]/15 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#25C8F5]/30 bg-[#25C8F5]/10 px-3.5 py-1.5 text-[#25C8F5]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em]">
              Cybersecurity &amp; Digital Safety
            </span>
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Security Begins With Understanding.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Identify configuration gaps, review digital exposure, and strengthen
            your organization&apos;s security practices through structured,
            permission-based engineering reviews.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <MagneticButton href="/contact?service=Cybersecurity" variant="primary">
              <span>Request a Security Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="/approach" variant="secondary">
              <span>See How We Engage</span>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-[var(--border-subtle)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {cybersecurityServices.map((service) => (
            <ServiceDetailSection
              key={service.id}
              service={service}
              accent="blue"
              serviceParam="Cybersecurity"
            />
          ))}
        </div>
      </section>

      {/* Authorization & Responsible Testing Statement */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#25C8F5]/30 bg-[var(--bg-card)]/90 p-7 sm:p-10">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#25C8F5]">
              ETHICAL &amp; LEGAL BOUNDARY
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
              Authorization &amp; Responsible Assessment Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              All security reviews and vulnerability assessments are conducted
              strictly with explicit written authorization from the asset owner,
              within mutually agreed scope boundaries and testing windows. We
              never perform unauthorized testing, unsolicited scanning, or
              disruptive exploitation.
            </p>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

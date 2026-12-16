"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, BrainCircuit, CheckCircle2, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const CyberShieldCanvas = dynamic(
  () =>
    import("@/components/three/CapabilityVisuals").then(
      (mod) => mod.CyberShieldCanvas
    ),
  { ssr: false }
);

const NeuralNetworkCanvas = dynamic(
  () =>
    import("@/components/three/CapabilityVisuals").then(
      (mod) => mod.NeuralNetworkCanvas
    ),
  { ssr: false }
);

const cyberList = [
  "Website Security Audits",
  "Security Configuration Reviews",
  "Vulnerability Assessments",
  "Backup & Recovery Planning",
  "Access Control Reviews",
  "Security Awareness Workshops",
];

const aiList = [
  "Document Intelligence",
  "Business Knowledge Search",
  "AI Research Assistants",
  "Data Classification",
  "Custom AI Prototypes",
  "Workflow Automation",
];

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="CORE CAPABILITIES"
            title="Two Focused Divisions. One Engineering Standard."
            description="Every engagement is tailored around your organization's infrastructure, risk tolerance, and operational goals."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* CARD A: CYBERSECURITY & DIGITAL SAFETY */}
          <Reveal delay={0.05} className="min-w-0">
            <article className="group flex h-full min-w-0 flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-5 transition-all duration-300 hover:border-[#25C8F5]/45 sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#25C8F5]/25 bg-[#25C8F5]/10 px-3 py-1.5 text-[#25C8F5]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em]">
                      Cybersecurity &amp; Digital Safety
                    </span>
                  </div>
                </div>

                {/* 3D Animated Shield Visual */}
                <div className="relative mt-6 h-48 w-full min-w-0 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70">
                  <CyberShieldCanvas />
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                  Strengthen Your Digital Foundation.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Practical security assessments and configuration reviews that
                  help organizations identify weaknesses and improve their
                  digital security posture.
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {cyberList.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-[var(--text-primary)]/90"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#25C8F5]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
                <Link
                  href="/cybersecurity"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#25C8F5]/35 bg-[#25C8F5]/10 px-4 py-2.5 font-display text-sm font-semibold text-[#25C8F5] transition-colors hover:bg-[#25C8F5] hover:text-[#080B16]"
                >
                  <span>Explore Cybersecurity</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>

          {/* CARD B: AI RESEARCH & PRODUCT STUDIO */}
          <Reveal delay={0.12} className="min-w-0">
            <article className="group flex h-full min-w-0 flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-5 transition-all duration-300 hover:border-[#9168F5]/45 sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#9168F5]/25 bg-[#9168F5]/10 px-3 py-1.5 text-[#9168F5]">
                    <BrainCircuit className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em]">
                      AI Research &amp; Product Studio
                    </span>
                  </div>
                </div>

                {/* 3D Animated Neural Network Visual */}
                <div className="relative mt-6 h-48 w-full min-w-0 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70">
                  <NeuralNetworkCanvas />
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                  Turn Ideas Into Intelligent Systems.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Domain-specific AI prototypes and customized intelligent tools
                  designed around real organizational requirements.
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {aiList.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-[var(--text-primary)]/90"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#9168F5]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
                <Link
                  href="/ai-research"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#9168F5]/35 bg-[#9168F5]/10 px-4 py-2.5 font-display text-sm font-semibold text-[#9168F5] transition-colors hover:bg-[#9168F5] hover:text-[#080B16]"
                >
                  <span>Explore AI Research</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

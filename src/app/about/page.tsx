import type { Metadata } from "next";
import React from "react";
import { ArrowRight, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "About SHIVQORE Technologies — an independent cybersecurity and applied AI research studio operating under the Youth Forge ecosystem.",
};

const studioValues = [
  {
    icon: ShieldCheck,
    title: "Security-Conscious Engineering",
    text: "Digital safety is treated as an architectural foundation, not an afterthought. Every assessment is authorized, documented, and practical.",
  },
  {
    icon: Sparkles,
    title: "Applied AI Without Hype",
    text: "We focus on domain-specific prototypes, document intelligence, and private retrieval systems that solve concrete operational problems.",
  },
  {
    icon: Layers,
    title: "Independent & Requirement-First",
    text: "Because we are not tied to selling a pre-packaged SaaS subscription, our recommendations are shaped entirely by what fits your organization.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-tech-grid pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#9168F5]/30 bg-[#9168F5]/10 px-3.5 py-1.5 text-[#9168F5]">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em]">
              About {siteConfig.name}
            </span>
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Independent Research. Responsible Systems.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {siteConfig.name} operates under the {siteConfig.parentEcosystem}{" "}
            ecosystem as a specialized client-service technology and research
            studio focused on cybersecurity posture and custom AI engineering.
          </p>
        </div>
      </section>

      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeader
                  eyebrow="OUR POSITIONING"
                  title="Built Around Real Client Requirements"
                />
              </div>
              <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] lg:col-span-7">
                <p>
                  Organizations rarely fail for lack of software tools—they
                  struggle when tools are disconnected from actual operational
                  constraints, security boundaries, and human workflows.
                </p>
                <p>
                  At {siteConfig.name}, every engagement begins with a direct
                  conversation. Whether reviewing the security configuration of a
                  web application or prototyping a private document intelligence
                  pipeline, we evaluate feasibility first and build only what is
                  mutually agreed.
                </p>
                <div className="pt-3">
                  <MagneticButton href="/approach" variant="secondary">
                    <span>Read Our Working Methodology</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {studioValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.06}>
                  <div className="flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-6 sm:p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#25C8F5]/25 bg-[#25C8F5]/10 text-[#25C8F5]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 font-display text-xl font-semibold text-[var(--text-primary)]">
                      {val.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {val.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

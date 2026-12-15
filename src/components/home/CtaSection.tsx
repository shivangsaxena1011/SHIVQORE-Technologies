import React from "react";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";

export function CtaSection() {
  return (
    <section className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border-glow)] bg-gradient-to-br from-[#10182A] via-[#111B31] to-[#10182A] p-8 text-center sm:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#25C8F5]/15 blur-[90px]"
            />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#A8F0FF]">
              START A CONVERSATION
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#E7EBF5] sm:text-4xl lg:text-5xl">
              Have a Challenge Worth Solving?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Tell us what you&apos;re trying to achieve. We&apos;ll start by
              understanding your requirements and exploring the right technical
              direction.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton href="/contact" variant="primary">
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton href="/#capabilities" variant="secondary">
                <span>Explore Our Capabilities</span>
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

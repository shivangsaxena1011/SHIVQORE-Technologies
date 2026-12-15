import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function IntroSection() {
  return (
    <section className="relative border-t border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="BEYOND CONVENTIONAL TECHNOLOGY"
                title="Complex Challenges. Intelligent Engineering."
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                We partner directly with organizations to understand real
                technical challenges before writing a single line of code. By
                combining practical cybersecurity expertise with applied AI
                research, we engineer solutions scoped to your actual
                environment—never generic templates or bloated subscriptions.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

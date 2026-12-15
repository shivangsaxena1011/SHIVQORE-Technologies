import type { Metadata } from "next";
import React from "react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <article className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#25C8F5]">
          LEGAL
        </span>
        <h1 className="mt-3 font-display text-4xl font-semibold text-[var(--text-primary)]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 font-mono-tech text-xs text-[var(--text-secondary)]">
          {siteConfig.name} • {siteConfig.parentEcosystem} Ecosystem
        </p>

        <div className="mt-10 space-y-8 border-t border-[var(--border-subtle)] pt-8 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              1. Informational Purpose
            </h2>
            <p>
              All materials, capability descriptions, architectural diagrams,
              and concept demonstrations published on this website are provided
              for informational purposes to describe the consulting and
              engineering services offered by {siteConfig.name}.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              2. No Automated SaaS Offering or Binding Proposal
            </h2>
            <p>
              Nothing on this website constitutes a binding offer, guaranteed
              security outcome, or subscription software license. Every client
              engagement requires a separate written proposal and mutual
              agreement specifying scope, deliverables, timeline, and fees.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              3. Authorized Security Assessments Only
            </h2>
            <p>
              Cybersecurity reviews and vulnerability assessments are performed
              exclusively for systems where the client has provided explicit
              written authorization and verified ownership or legal authority.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              4. Intellectual Property
            </h2>
            <p>
              Site design, visual assets, and editorial articles belong to{" "}
              {siteConfig.name} / {siteConfig.parentEcosystem} unless otherwise
              noted. Ownership of custom client deliverables is governed by the
              applicable project agreement.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

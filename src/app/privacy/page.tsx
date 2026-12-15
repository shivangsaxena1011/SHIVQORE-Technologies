import type { Metadata } from "next";
import React from "react";
import { siteConfig } from "@/config/site";
import { contactConfig } from "@/config/contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}.`,
};

export default function PrivacyPage() {
  return (
    <article className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#25C8F5]">
          LEGAL
        </span>
        <h1 className="mt-3 font-display text-4xl font-semibold text-[var(--text-primary)]">
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono-tech text-xs text-[var(--text-secondary)]">
          {siteConfig.name} • {siteConfig.parentEcosystem} Ecosystem
        </p>

        <div className="mt-10 space-y-8 border-t border-[var(--border-subtle)] pt-8 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              1. Static Frontend Architecture
            </h2>
            <p>
              This website is a static frontend showcase for {siteConfig.name}.
              We do not operate user accounts, tracking databases, or automated
              form-collection servers on this site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              2. Contact Inquiries
            </h2>
            <p>
              When you complete the project inquiry form on our Contact page,
              the website validates your input locally in your browser and
              prepares a <code className="font-mono-tech">mailto:</code> draft
              using your own email client. Nothing is transmitted to or stored
              by a backend server from this site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              3. Local Preferences
            </h2>
            <p>
              Your selected color theme (dark or light mode) is stored locally
              in your browser&apos;s <code className="font-mono-tech">localStorage</code>{" "}
              solely to remember your display preference across visits.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              4. Client Engagement Confidentiality
            </h2>
            <p>
              Confidentiality, data handling, and scope boundaries for active
              client engagements are governed by separate mutual agreements
              executed prior to project work. For questions, reach out via{" "}
              <span className="font-mono-tech text-[var(--accent-ice)]">
                {contactConfig.businessEmail}
              </span>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

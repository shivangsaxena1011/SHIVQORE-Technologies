import type { Metadata } from "next";
import React, { Suspense } from "react";
import { Calendar, Globe, Mail, MessageSquare, ArrowUpRight } from "lucide-react";
import { contactConfig } from "@/config/contact";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Project Inquiries",
  description:
    "Start a conversation with SHIVQORE Technologies regarding cybersecurity reviews, AI research prototypes, or technical consultations.",
};

async function ContactFormWithParams({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; topic?: string }>;
}) {
  const params = await searchParams;
  return (
    <ContactForm
      key={`${params.service ?? ""}-${params.topic ?? ""}`}
      initialService={params.service}
      initialTopic={params.topic}
    />
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; topic?: string }>;
}) {

  const channels = [
    {
      icon: Mail,
      label: "Business Email (Placeholder)",
      value: contactConfig.businessEmail,
      href: `mailto:${contactConfig.businessEmail}`,
      note: "Editable in src/config/contact.ts",
    },
    {
      icon: Calendar,
      label: "Discovery Call Booking (Placeholder)",
      value: "Calendly / Google Calendar Link",
      href: contactConfig.bookingUrl,
      note: "Schedule an initial requirements discussion",
    },
    {
      icon: Globe,
      label: "LinkedIn (Placeholder)",
      value: "Company Profile",
      href: contactConfig.linkedinUrl,
      note: "Connect with the studio",
    },
    {
      icon: MessageSquare,
      label: "WhatsApp (Placeholder)",
      value: "Direct Messaging Channel",
      href: contactConfig.whatsappUrl,
      note: "Editable in src/config/contact.ts",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-tech-grid pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#25C8F5]">
            PROJECT INQUIRIES
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Let&apos;s Discuss What You&apos;re Building or Securing.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {contactConfig.responseNote}
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[540px] animate-pulse rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/70" />
              }
            >
              <ContactFormWithParams searchParams={searchParams} />
            </Suspense>
          </div>

          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Direct Contact Channels
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                All contact destinations below are centralized in{" "}
                <code className="font-mono-tech text-[var(--accent-ice)]">
                  src/config/contact.ts
                </code>{" "}
                for straightforward updating before launch.
              </p>

              <div className="mt-6 space-y-3">
                {channels.map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <a
                      key={ch.label}
                      href={ch.href}
                      target={ch.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        ch.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-4 transition-colors hover:border-[#25C8F5]/45"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#25C8F5]/25 bg-[#25C8F5]/10 text-[#25C8F5]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                            {ch.label}
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[#25C8F5]">
                            {ch.value}
                          </p>
                          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                            {ch.note}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[#25C8F5]"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

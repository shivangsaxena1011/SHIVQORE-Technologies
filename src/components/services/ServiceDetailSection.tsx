import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  DatabaseBackup,
  FileSearch,
  GlobeLock,
  KeyRound,
  SearchCode,
  ShieldAlert,
  SlidersHorizontal,
  Tags,
  Users,
  Workflow,
} from "lucide-react";
import type { ServiceDetail } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GlobeLock,
  SlidersHorizontal,
  ShieldAlert,
  DatabaseBackup,
  KeyRound,
  Users,
  FileSearch,
  SearchCode,
  Bot,
  Tags,
  Cpu,
  Workflow,
};

interface ServiceDetailSectionProps {
  service: ServiceDetail;
  accent: "blue" | "violet";
  serviceParam: string;
}

export function ServiceDetailSection({
  service,
  accent,
  serviceParam,
}: ServiceDetailSectionProps) {
  const Icon = iconMap[service.iconName] ?? ShieldAlert;
  const accentColor = accent === "violet" ? "text-[#9168F5]" : "text-[#25C8F5]";
  const badgeBg =
    accent === "violet"
      ? "border-[#9168F5]/30 bg-[#9168F5]/10 text-[#9168F5]"
      : "border-[#25C8F5]/30 bg-[#25C8F5]/10 text-[#25C8F5]";
  const hoverBorder =
    accent === "violet" ? "hover:border-[#9168F5]/45" : "hover:border-[#25C8F5]/45";

  return (
    <Reveal>
      <section
        id={service.id}
        className={`scroll-mt-28 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-7 transition-colors duration-300 ${hoverBorder} sm:p-9`}
      >
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${badgeBg}`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                {service.title}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {service.shortSummary}
              </p>
            </div>
          </div>

          <Link
            href={`/contact?service=${encodeURIComponent(serviceParam)}&topic=${encodeURIComponent(service.title)}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[#25C8F5]/50 hover:text-[#25C8F5]"
          >
            <span>Discuss This Service</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* What it covers */}
          <div className="lg:col-span-5">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)]">
              What It Covers
            </h3>
            <ul className="mt-3.5 space-y-2.5">
              {service.whatItCovers.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${accentColor}`}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Why it matters */}
          <div className="lg:col-span-4">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)]">
              Why It Matters
            </h3>
            <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {service.whyItMatters}
            </p>
          </div>

          {/* Potential deliverables */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)]">
              Potential Deliverables
            </h3>
            <ul className="mt-3.5 space-y-2">
              {service.potentialDeliverables.map((del) => (
                <li
                  key={del}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-2 text-xs leading-relaxed text-[var(--text-primary)]/90"
                >
                  {del}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-tech-grid px-4 pt-24">
      <div className="max-w-lg rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-8 text-center sm:p-12">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#25C8F5]">
          ERROR 404
        </span>
        <h1 className="mt-4 font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
          Route Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          The page you requested does not exist or has moved. Return to the
          studio homepage or explore our cybersecurity and AI research
          divisions.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#25C8F5] px-5 py-2.5 text-sm font-semibold text-[#080B16] hover:bg-[#5CD8F8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-xl border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[#25C8F5]/50"
          >
            Contact Studio
          </Link>
        </div>
      </div>
    </section>
  );
}

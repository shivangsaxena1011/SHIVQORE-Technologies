"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Copy, Info, Mail } from "lucide-react";
import { contactConfig } from "@/config/contact";

const serviceOptions = [
  "Cybersecurity",
  "AI Research",
  "Both",
  "Technical Consultation",
  "Other",
] as const;

const contactMethodOptions = [
  "Email",
  "Discovery Call (Calendar)",
  "LinkedIn",
  "WhatsApp",
] as const;

interface FormState {
  name: string;
  email: string;
  organization: string;
  service: string;
  description: string;
  requirements: string;
  preferredMethod: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  description?: string;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") ?? undefined;
  const initialTopic = searchParams.get("topic") ?? undefined;

  return (
    <ContactFormInner
      key={`${initialService ?? ""}-${initialTopic ?? ""}`}
      initialService={initialService}
      initialTopic={initialTopic}
    />
  );
}

function ContactFormInner({
  initialService,
  initialTopic,
}: {
  initialService?: string;
  initialTopic?: string;
}) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    organization: "",
    service:
      initialService &&
      serviceOptions.includes(initialService as (typeof serviceOptions)[number])
        ? initialService
        : "Cybersecurity",
    description: initialTopic
      ? `Interested in discussing: ${initialTopic}.\n\n`
      : "",
    requirements: "",
    preferredMethod: "Email",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      next.email = "Please enter a valid work or personal email address.";
    }
    if (!form.description.trim() || form.description.trim().length < 20) {
      next.description =
        "Please share a brief project description (at least 20 characters).";
    }
    return next;
  };

  const buildEmailBody = () => {
    return [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Organization: ${form.organization.trim() || "Not specified"}`,
      `Service of Interest: ${form.service}`,
      `Preferred Contact Method: ${form.preferredMethod}`,
      "",
      "Project Description:",
      form.description.trim(),
      "",
      "Approximate Project Requirements:",
      form.requirements.trim() || "To be discussed during discovery",
    ].join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setPreparedMailto(null);
      return;
    }

    const subject = `${contactConfig.emailSubjectPrefix} ${form.service} — ${form.name.trim()}`;
    const body = buildEmailBody();
    const mailto = `mailto:${contactConfig.businessEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setPreparedMailto(mailto);
    window.location.href = mailto;
  };

  const handleCopySummary = async () => {
    const text = `To: ${contactConfig.businessEmail}\nSubject: ${contactConfig.emailSubjectPrefix} ${form.service}\n\n${buildEmailBody()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-6 sm:p-8"
    >
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#25C8F5]/25 bg-[#25C8F5]/8 p-4">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#25C8F5]" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Frontend-only inquiry flow:</strong>{" "}
          This website does not store form submissions on a server. Submitting
          validates your details and opens your local email application
          addressed to{" "}
          <span className="font-mono-tech text-[var(--accent-ice)]">
            {contactConfig.businessEmail}
          </span>
          .
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)]"
          >
            Name <span className="text-[#25C8F5]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            placeholder="Your full name"
            className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#25C8F5] focus:outline-none"
          />
          {errors.name && (
            <p role="alert" className="mt-1.5 text-xs text-rose-400">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)]"
          >
            Email <span className="text-[#25C8F5]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            placeholder="you@organization.com"
            className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#25C8F5] focus:outline-none"
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-xs text-rose-400">
              {errors.email}
            </p>
          )}
        </div>

        {/* Organization */}
        <div>
          <label
            htmlFor="contact-org"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)]"
          >
            Organization
          </label>
          <input
            id="contact-org"
            type="text"
            value={form.organization}
            onChange={(e) => setForm({ ...form, organization: e.target.value })}
            placeholder="Company or team name (optional)"
            className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#25C8F5] focus:outline-none"
          />
        </div>

        {/* Service of Interest */}
        <div>
          <label
            htmlFor="contact-service"
            className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)]"
          >
            Service of Interest
          </label>
          <select
            id="contact-service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[#25C8F5] focus:outline-none"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Project Description */}
      <div className="mt-5">
        <label
          htmlFor="contact-description"
          className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)]"
        >
          Project Description <span className="text-[#25C8F5]">*</span>
        </label>
        <textarea
          id="contact-description"
          rows={4}
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          aria-invalid={Boolean(errors.description)}
          placeholder="Describe the challenge you're exploring, your current environment, or what you'd like to review..."
          className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#25C8F5] focus:outline-none"
        />
        {errors.description && (
          <p role="alert" className="mt-1.5 text-xs text-rose-400">
            {errors.description}
          </p>
        )}
      </div>

      {/* Approximate Requirements */}
      <div className="mt-5">
        <label
          htmlFor="contact-requirements"
          className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)]"
        >
          Approximate Project Requirements &amp; Timeline
        </label>
        <textarea
          id="contact-requirements"
          rows={3}
          value={form.requirements}
          onChange={(e) => setForm({ ...form, requirements: e.target.value })}
          placeholder="Optional: target timeline, number of systems/documents, or compliance constraints..."
          className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#25C8F5] focus:outline-none"
        />
      </div>

      {/* Preferred Contact Method */}
      <div className="mt-5">
        <span className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)]">
          Preferred Contact Method
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          {contactMethodOptions.map((method) => {
            const selected = form.preferredMethod === method;
            return (
              <button
                key={method}
                type="button"
                onClick={() => setForm({ ...form, preferredMethod: method })}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                  selected
                    ? "bg-[#25C8F5] font-semibold text-[#080B16]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {method}
              </button>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#25C8F5] px-6 py-3 text-sm font-semibold text-[#080B16] shadow-[0_0_24px_rgba(37,200,245,0.22)] transition-all hover:bg-[#5CD8F8]"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Open Email Draft</span>
        </button>

        <button
          type="button"
          onClick={handleCopySummary}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[#25C8F5]/50"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Copied Inquiry Summary</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy Inquiry Text</span>
            </>
          )}
        </button>
      </div>

      {preparedMailto && (
        <div className="mt-5 rounded-xl border border-[var(--border-glow)] bg-[var(--bg-primary)]/80 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
          Your email client should now open with your pre-filled inquiry. If it
          did not launch automatically, you can{" "}
          <a
            href={preparedMailto}
            className="font-semibold text-[#25C8F5] underline"
          >
            click here to trigger the mailto link
          </a>{" "}
          or use &ldquo;Copy Inquiry Text&rdquo; above.
        </div>
      )}
    </form>
  );
}

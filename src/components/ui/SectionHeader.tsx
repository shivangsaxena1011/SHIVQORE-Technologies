import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  accent?: "blue" | "violet";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  accent = "blue",
}: SectionHeaderProps) {
  const dotColor = accent === "violet" ? "bg-[#9168F5]" : "bg-[#25C8F5]";
  const alignClasses =
    align === "center" ? "mx-auto text-center items-center" : "items-start";

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignClasses}`}>
      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/70 px-3 py-1">
        <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
        <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--accent-ice)]">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

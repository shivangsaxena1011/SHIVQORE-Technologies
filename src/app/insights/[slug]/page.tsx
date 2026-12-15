import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { insightArticles } from "@/data/insights";
import { CtaSection } from "@/components/home/CtaSection";

export function generateStaticParams() {
  return insightArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = insightArticles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = insightArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = insightArticles.filter((a) => a.slug !== article.slug);

  return (
    <>
      <article className="pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--text-secondary)] transition-colors hover:text-[#25C8F5]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Insights</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#25C8F5]/30 bg-[#25C8F5]/10 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#25C8F5]">
              {article.category}
            </span>
            <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
              {article.publishedLabel} • {article.readingTime}
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {article.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[var(--text-secondary)]">
            {article.excerpt}
          </p>

          <div className="mt-10 space-y-10 border-t border-[var(--border-subtle)] pt-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-[var(--text-secondary)]"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 p-5 sm:p-6">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-primary)]/90 sm:text-base"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#25C8F5]"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="rounded-2xl border border-[#25C8F5]/30 bg-[#25C8F5]/8 p-6">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#25C8F5]">
                KEY TAKEAWAY
              </span>
              <p className="mt-2 text-base font-medium leading-relaxed text-[var(--text-primary)]">
                {article.takeaway}
              </p>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-16 border-t border-[var(--border-subtle)] pt-10">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              More From {article.category === "Cybersecurity" ? "Our Studio" : "Research & Insights"}
            </h3>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/insights/${item.slug}`}
                  className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 p-5 transition-colors hover:border-[#25C8F5]/40"
                >
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#25C8F5]">
                    {item.category}
                  </span>
                  <h4 className="mt-2 font-display text-base font-semibold text-[var(--text-primary)] group-hover:text-[#25C8F5]">
                    {item.title}
                  </h4>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] group-hover:text-[#25C8F5]">
                    <span>Read Brief</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CtaSection />
    </>
  );
}

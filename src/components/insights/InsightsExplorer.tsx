"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { InsightArticle } from "@/data/insights";

const categories = ["All", "Cybersecurity", "AI Research", "Engineering"] as const;

export function InsightsExplorer({ articles }: { articles: InsightArticle[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesCategory =
        selectedCategory === "All" || a.category === selectedCategory;
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [articles, query, selectedCategory]);

  return (
    <div>
      {/* Search + Category Filter Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search published research & briefs..."
            aria-label="Search insights"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#25C8F5] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-2 font-mono-tech text-xs transition-colors ${
                  active
                    ? "bg-[#25C8F5] font-semibold text-[#080B16]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/60 p-10 text-center">
          <p className="font-display text-lg font-medium text-[var(--text-primary)]">
            No matching articles found.
          </p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Try clearing your search query or selecting &ldquo;All&rdquo; categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-4 rounded-xl border border-[#25C8F5]/40 px-4 py-2 text-xs font-semibold text-[#25C8F5]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-6 transition-all duration-300 hover:border-[#25C8F5]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#25C8F5]">
                    {article.category}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
                    {article.readingTime}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[#25C8F5]">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 font-display text-xs font-semibold text-[var(--text-primary)] group-hover:text-[#25C8F5]">
                <span>Read Full Brief</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

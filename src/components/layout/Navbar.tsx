"use client";

import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useTheme } from "@/components/providers/ThemeProvider";

export function BrandMark({ size = 38 }: { size?: number }) {
  const uid = useId();
  const topId = `${uid}-top`;
  const botId = `${uid}-bot`;
  const orbitId = `${uid}-orbit`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id={topId} x1="7" y1="6" x2="31" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A8F0FF" />
          <stop offset="0.45" stopColor="#25C8F5" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id={botId} x1="10" y1="18" x2="33" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#25C8F5" />
          <stop offset="0.55" stopColor="#6366F1" />
          <stop offset="1" stopColor="#9168F5" />
        </linearGradient>
        <linearGradient id={orbitId} x1="4" y1="30" x2="36" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#25C8F5" />
          <stop offset="0.5" stopColor="#A8F0FF" />
          <stop offset="1" stopColor="#9168F5" />
        </linearGradient>
      </defs>

      {/* Tilted orbital ring (back-to-front illusion) */}
      <ellipse
        cx="20"
        cy="20"
        rx="17.5"
        ry="6.2"
        transform="rotate(-32 20 20)"
        stroke={`url(#${orbitId})`}
        strokeWidth="1.25"
        strokeOpacity="0.88"
      />

      {/* Upper isometric S-ribbon */}
      <path
        d="M20 6.5L31 12.8L26.6 15.3L20 11.5L13.8 15.1L23.8 20.8L19.4 23.3L9.2 17.4V12.7L20 6.5Z"
        fill={`url(#${topId})`}
      />
      {/* Upper inner bevel */}
      <path
        d="M20 11.5L26.6 15.3L26.6 17.8L20 14L13.8 17.5V15.1L20 11.5Z"
        fill="#0A1936"
        fillOpacity="0.45"
      />

      {/* Lower isometric S-ribbon */}
      <path
        d="M20 33.5L9 27.2L13.4 24.7L20 28.5L26.2 24.9L16.2 19.2L20.6 16.7L30.8 22.6V27.3L20 33.5Z"
        fill={`url(#${botId})`}
      />
      {/* Lower inner bevel */}
      <path
        d="M20 28.5L13.4 24.7L13.4 22.2L20 26L26.2 22.5V24.9L20 28.5Z"
        fill="#0B1124"
        fillOpacity="0.4"
      />

      {/* Orbital spark highlight */}
      <circle cx="32.2" cy="12.3" r="1.4" fill="#A8F0FF" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--border-subtle)] bg-[var(--nav-glass)] py-3 backdrop-blur-xl"
          : "bg-transparent py-5"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Left: Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-none"
        >
          <BrandMark />
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-[0.06em] text-[var(--text-primary)]">
              SHIV<span className="text-[#25C8F5]">Q</span>ORE
            </span>
            <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.26em] text-[var(--text-secondary)]">
              TECHNOLOGIES
            </span>
          </div>
        </Link>

        {/* Center: Desktop Links */}
        <div className="hidden items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/60 px-2 py-1.5 backdrop-blur-md lg:flex">
          {siteConfig.navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#25C8F5] to-[#9168F5]"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right: Theme Toggle + CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/75 text-[var(--text-secondary)] transition-colors hover:border-[#25C8F5]/40 hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/contact"
            className="hidden items-center gap-1.5 rounded-xl bg-[#25C8F5] px-4 py-2 text-sm font-semibold text-[#080B16] shadow-[0_0_20px_rgba(37,200,245,0.2)] transition-all hover:bg-[#5CD8F8] sm:inline-flex"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/75 text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 px-4 pb-6 pt-3 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {siteConfig.navLinks.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#25C8F5]/12 text-[#25C8F5]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/insights"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
              >
                Insights
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25C8F5] px-4 py-3 text-sm font-semibold text-[#080B16]"
              >
                <span>Discuss a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

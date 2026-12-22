"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Menu, Moon, Search, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import {
  cancelSmoothScroll,
  pauseSmoothScroll,
  resumeSmoothScroll,
  smoothScrollTo,
  subscribeSmoothScroll,
} from "@/lib/smoothScroll";
import { useTheme } from "./ThemeProvider";
import { EASE_EDITORIAL } from "./MotionPrimitives";
import { triggerCommandPalette } from "./CommandPalette";

const NAV_ITEMS = [
  { id: "experience", index: "01", label: "Experience" },
  { id: "projects", index: "02", label: "Projects" },
  { id: "skills", index: "03", label: "Skills" },
  { id: "education", index: "04", label: "Education" },
  { id: "contact", index: "05", label: "Contact" },
] as const;

export function Header() {
  const { theme, mounted, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Prevents scroll-spy updates while programmatic smooth scroll is running
  const isProgrammaticScrollRef = useRef(false);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const computeActiveSection = useCallback(() => {
    const scrollY = window.scrollY;
    setScrolled(scrollY > 24);

    if (isProgrammaticScrollRef.current) return;

    if (scrollY < 240) {
      setActiveId("");
      return;
    }

    const distanceFromBottom =
      document.documentElement.scrollHeight - (scrollY + window.innerHeight);
    if (distanceFromBottom < 48) {
      setActiveId(NAV_ITEMS[NAV_ITEMS.length - 1].id);
      return;
    }

    const triggerOffset = scrollY + window.innerHeight * 0.3;
    let current = "";

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el && el.offsetTop <= triggerOffset) {
        current = item.id;
      }
    }

    setActiveId(current);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeActiveSection();
      });
    };

    computeActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    const unsubscribeSmoothScroll = subscribeSmoothScroll((targetId) => {
      if (targetId !== null) {
        isProgrammaticScrollRef.current = true;
        setActiveId(targetId);
      } else {
        isProgrammaticScrollRef.current = false;
        computeActiveSection();
      }
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      unsubscribeSmoothScroll();
      cancelSmoothScroll();
      isProgrammaticScrollRef.current = false;
      window.removeEventListener("scroll", handleScroll);
    };
  }, [computeActiveSection]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        window.setTimeout(() => mobileToggleRef.current?.focus(), 0);
      }
    };
    document.body.style.overflow = "hidden";
    pauseSmoothScroll();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      resumeSmoothScroll();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    targetId: string,
    closeMobile = false
  ) => {
    event.preventDefault();
    if (closeMobile) {
      setMobileOpen(false);
      resumeSmoothScroll();
    }

    isProgrammaticScrollRef.current = true;
    setActiveId(targetId);

    smoothScrollTo(targetId || "top", {
      onComplete: () => {
        isProgrammaticScrollRef.current = false;
        setScrolled(window.scrollY > 24);
      },
      onCancel: () => {
        isProgrammaticScrollRef.current = false;
        computeActiveSection();
      },
    });
  };

  return (
    <>
      {/* Blurred backdrop overlay for mobile menu (click outside to close) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-[var(--bg)]/55 backdrop-blur-md md:hidden"
          />
        )}
      </AnimatePresence>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 w-full px-4 pt-3 sm:px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div
            style={{
              WebkitBackdropFilter: "blur(18px) saturate(140%)",
              backdropFilter: "blur(18px) saturate(140%)",
            }}
            className={`pointer-events-auto flex h-14 items-center justify-between rounded-full border px-3 pl-3.5 transition-all duration-300 sm:h-[60px] sm:px-4 ${
              scrolled || mobileOpen
                ? "glass-surface border-[var(--border-strong)] shadow-[var(--shadow-nav)]"
                : "glass-surface border-[var(--border)] shadow-[var(--shadow-card)]"
            }`}
          >
            {/* Brand */}
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, "", mobileOpen)}
              className="group inline-flex items-center gap-2.5 font-display text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg)] font-display text-[12px] font-bold tracking-[-0.03em] text-[var(--ink)] transition-colors group-hover:border-[var(--accent)] dark:text-[var(--accent)]">
                {portfolioData.profile.monogram}
              </span>
              <span className="hidden sm:inline">{portfolioData.profile.name}</span>
            </a>

            {/* Desktop Nav */}
            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-[var(--ink)]"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 36,
                          mass: 0.7,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)]"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={triggerCommandPalette}
                aria-label="Open command palette"
                className="hidden h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 font-mono text-[11px] font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)] lg:inline-flex"
              >
                <Search className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>Ctrl+K</span>
              </button>

              <motion.a
                whileTap={{ scale: 0.92 }}
                href={portfolioData.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
              >
                <Github className="h-4 w-4" strokeWidth={1.8} />
              </motion.a>

              {/* Animated Theme Toggle */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                aria-label={
                  mounted
                    ? theme === "dark"
                      ? "Switch to light theme"
                      : "Switch to dark theme"
                    : "Toggle color theme"
                }
                className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mounted ? (
                    theme === "dark" ? (
                      <motion.span
                        key="sun"
                        initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                        animate={{ rotate: 0, scale: 1, opacity: 1 }}
                        exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                        className="inline-flex"
                      >
                        <Sun className="h-4 w-4" strokeWidth={1.8} />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="moon"
                        initial={{ rotate: 90, scale: 0.6, opacity: 0 }}
                        animate={{ rotate: 0, scale: 1, opacity: 1 }}
                        exit={{ rotate: -90, scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                        className="inline-flex"
                      >
                        <Moon className="h-4 w-4" strokeWidth={1.8} />
                      </motion.span>
                    )
                  ) : (
                    <span className="h-4 w-4" aria-hidden="true" />
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Animated Mobile Menu Toggle */}
              <motion.button
                ref={mobileToggleRef}
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                aria-label={
                  mobileOpen ? "Close navigation menu" : "Open navigation menu"
                }
                className={`relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border bg-[var(--bg)] transition-colors md:hidden ${
                  mobileOpen
                    ? "border-[var(--accent)]/50 text-[var(--ink)]"
                    : "border-[var(--border)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, scale: 0.65, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      exit={{ rotate: 90, scale: 0.65, opacity: 0 }}
                      transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                      className="inline-flex"
                    >
                      <X className="h-4 w-4" strokeWidth={1.9} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, scale: 0.65, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      exit={{ rotate: -90, scale: 0.65, opacity: 0 }}
                      transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                      className="inline-flex"
                    >
                      <Menu className="h-4 w-4" strokeWidth={1.9} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>

          {/* Upgraded Mobile Navigation Sheet */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.nav
                id="mobile-nav"
                aria-label="Mobile"
                initial={{ opacity: 0, y: -10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                className="pointer-events-auto mt-2.5 overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 shadow-[var(--shadow-elevated)] backdrop-blur-2xl md:hidden"
              >
                <div className="flex flex-col gap-1 p-3">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeId === item.id;
                    return (
                      <motion.a
                        key={item.id}
                        href={`#${item.id}`}
                        aria-current={isActive ? "location" : undefined}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.22,
                          delay: 0.03 + idx * 0.035,
                          ease: EASE_EDITORIAL,
                        }}
                        onClick={(e) => handleNavClick(e, item.id, true)}
                        className={`group flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium transition-colors ${
                          isActive
                            ? "border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink)]"
                            : "border border-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]/70 hover:text-[var(--ink)]"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`font-mono text-[11px] tabular-nums transition-colors ${
                              isActive
                                ? "text-[var(--accent)]"
                                : "text-[var(--ink-muted)]"
                            }`}
                          >
                            {item.index}
                          </span>
                          <span>{item.label}</span>
                        </span>

                        {isActive ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                        ) : (
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-[var(--ink-muted)] opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={1.8}
                          />
                        )}
                      </motion.a>
                    );
                  })}
                </div>

                {/* Subtle editorial footer row */}
                <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-3 font-mono text-[11px] text-[var(--ink-muted)]">
                  <span>{portfolioData.profile.name}</span>
                  <span>{portfolioData.profile.currentLocation}</span>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}

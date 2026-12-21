"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { EASE_EDITORIAL } from "../MotionPrimitives";
import { SmoothAnchor } from "../SmoothAnchor";
import { AnimatedCounter } from "../AnimatedCounter";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip">
      {/* Subtle architectural dot-grid backdrop (softly feathered into continuous canvas) */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        {/* Main Hero Viewport Row: always fills the initial screen height cleanly */}
        <div className="grid min-h-[100svh] grid-cols-1 content-center items-center gap-8 pt-24 pb-10 lg:grid-cols-12 lg:gap-8 lg:pt-[clamp(4.75rem,9svh,6rem)] lg:pb-8">
          <div className="relative z-10 min-w-0 lg:col-span-7">
            {/* Status Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 shadow-[var(--shadow-card)] lg:mb-[clamp(1rem,2.6svh,1.75rem)]"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--metric)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--metric)]" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wide text-[var(--ink-secondary)]">
                {portfolioData.profile.role} · {portfolioData.profile.company} ·{" "}
                {portfolioData.profile.currentLocation}
              </span>
            </motion.div>

            {/* Identity + Main Headline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_EDITORIAL }}
              className="mb-3 font-display text-lg font-medium tracking-[-0.015em] text-[var(--accent)] sm:text-xl"
            >
              {portfolioData.profile.name}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE_EDITORIAL }}
              className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--ink)] sm:text-5xl lg:text-[clamp(2.4rem,min(4.2vw,6.8svh),3.875rem)]"
            >
              {portfolioData.profile.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_EDITORIAL }}
              className="mt-5 max-w-xl text-base leading-[1.68] text-[var(--ink-secondary)] sm:text-[17px] lg:mt-[clamp(1rem,2.4svh,1.5rem)]"
            >
              {portfolioData.profile.summary}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_EDITORIAL }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:justify-start lg:mt-[clamp(1.25rem,3svh,2rem)]"
            >
              <SmoothAnchor
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-all hover:opacity-90"
              >
                <span>View Selected Work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={1.8}
                />
              </SmoothAnchor>

              <SmoothAnchor
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <span>Get in Touch</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[var(--ink-secondary)] transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </SmoothAnchor>

              <a
                href={portfolioData.profile.resumeUrl}
                download="Ayush_Das_Resume.pdf"
                className="group inline-flex items-center gap-2 rounded-full px-3.5 py-2.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
              >
                <Download
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                  strokeWidth={1.8}
                />
                <span>Resume</span>
              </a>
            </motion.div>
          </div>

          {/* Revolving coding-skills orbit (right-aligned & vertically centered on desktop, centered on mobile) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.18, ease: EASE_EDITORIAL }}
            className="flex min-w-0 items-center justify-center lg:col-span-5 lg:justify-end lg:translate-x-6 xl:translate-x-10"
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* Key Impact Strip (sits cleanly just below the opening viewport) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36, ease: EASE_EDITORIAL }}
          className="relative z-10 mb-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] sm:mb-20 lg:grid-cols-4"
        >
          {portfolioData.impactMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`flex flex-col gap-1.5 p-5 sm:p-6 ${
                idx % 2 === 1 ? "border-l border-[var(--border)]" : ""
              } ${
                idx >= 2 ? "border-t border-[var(--border)] lg:border-t-0" : ""
              } ${idx >= 1 ? "lg:border-l lg:border-[var(--border)]" : ""}`}
            >
              <AnimatedCounter
                value={metric.value}
                className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--ink)] tabular-nums sm:text-3xl"
              />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
                {metric.label}
              </span>
              <span className="text-xs leading-relaxed text-[var(--ink-muted)]">
                {metric.detail}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

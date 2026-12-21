"use client";

import { GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "../MotionPrimitives";

export function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      {/* Unclipped concentric orbital arcs watermark (clipped horizontally only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-28 -bottom-28 overflow-x-clip"
      >
        <svg
          viewBox="0 0 600 600"
          fill="none"
          className="absolute top-12 -right-40 h-[560px] w-[560px] text-[var(--ink)] opacity-[0.045] dark:opacity-[0.06]"
          style={{
            maskImage:
              "radial-gradient(circle at center, rgba(0,0,0,0.9) 25%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(circle at center, rgba(0,0,0,0.9) 25%, transparent 72%)",
          }}
        >
          <circle cx="300" cy="300" r="110" stroke="currentColor" strokeWidth="1" />
          <circle
            cx="300"
            cy="300"
            r="185"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="5 7"
          />
          <circle cx="300" cy="300" r="260" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          index="04"
          eyebrow="Education"
          title="Academic foundation."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {portfolioData.education.map((item, idx) => (
            <Reveal key={item.institution} delay={idx * 0.08}>
              <article
                className={`card-surface flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 ${
                  item.featured ? "ring-1 ring-[var(--accent)]/25" : ""
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)]">
                      <GraduationCap className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-[var(--ink)]">
                    {item.institution}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.credential}
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between gap-3 border-t border-[var(--border)] pt-4">
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)]">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.7} />
                    {item.location}
                  </span>

                  <div className="text-right">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {item.scoreLabel}
                    </p>
                    <p className="font-display text-lg font-semibold tracking-tight text-[var(--accent)] tabular-nums">
                      {item.scoreValue}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

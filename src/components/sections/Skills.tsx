"use client";

import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeading } from "../MotionPrimitives";

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      {/* Feathered minimalist dot-matrix dissolving into the continuous canvas */}
      <div
        aria-hidden="true"
        className="bg-section-dots pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          index="03"
          eyebrow="Technical Capabilities"
          title="Core stack & engineering tools."
          description="Languages, frameworks, data stores, and platforms I rely on to take ideas from architecture to production."
        />

        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]">
            {portfolioData.skills.map((category, idx) => (
              <Reveal
                key={category.index}
                delay={idx * 0.05}
                y={10}
                className={`group grid gap-4 px-5 py-5 transition-colors hover:bg-[var(--bg)] sm:px-7 sm:py-6 md:grid-cols-12 md:items-center md:gap-6 ${
                  idx !== 0 ? "border-t border-[var(--border)]" : ""
                }`}
              >
                <div className="flex items-center gap-3 md:col-span-4">
                  <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums transition-colors group-hover:text-[var(--accent)]">
                    {category.index}
                  </span>
                  <h3 className="font-display text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)] sm:text-base">
                    {category.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2 md:col-span-8">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--ink-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:text-[var(--ink)] group-hover:border-[var(--border-strong)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

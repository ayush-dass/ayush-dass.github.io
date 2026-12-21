"use client";

import { Building2, Calendar, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "../MotionPrimitives";

export function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      {/* Feathered blueprint grid dissolving into the continuous canvas */}
      <div
        aria-hidden="true"
        className="bg-section-grid pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Sticky Left Editorial Rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="mb-3 flex items-center gap-3">
                  <span className="font-mono text-xs font-medium tracking-wider text-[var(--accent)] tabular-nums">
                    01
                  </span>
                  <span
                    className="h-px w-6 bg-[var(--border-strong)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Experience
                  </span>
                </div>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                  Building impact at enterprise scale.
                </h2>
                <p className="mt-4 text-sm leading-[1.7] text-[var(--ink-secondary)] sm:text-base">
                  Progressed from IT Intern to full-time IT Engineer at{" "}
                  <span className="font-medium text-[var(--ink)]">
                    Keysight Technologies
                  </span>
                  , shipping compliance platforms, approval engines, and analytics
                  automation across global manufacturing and trade operations.
                </p>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                  <Building2 className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.8} />
                  <span>July 2024 – Present · Gurugram</span>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Vertical Timeline Column */}
          <div className="relative lg:col-span-8">
            {/* Full completed gradient vertical rail */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[11px] hidden w-px bg-gradient-to-b from-[var(--accent)] via-[var(--accent)] to-[var(--metric)] opacity-85 sm:block"
            />

            <div className="flex flex-col gap-10">
              {portfolioData.experience.map((role, roleIndex) => (
                <Reveal
                  key={role.id}
                  delay={roleIndex * 0.08}
                  className="relative sm:pl-10"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 left-[5px] z-10 hidden h-3.5 w-3.5 rounded-full border-2 bg-[var(--bg)] sm:block ${
                      roleIndex === 0
                        ? "border-[var(--accent)] shadow-[0_0_0_4px_var(--accent-soft)]"
                        : "border-[var(--metric)] shadow-[0_0_0_4px_var(--metric-soft)]"
                    }`}
                  />

                  <article className="card-surface rounded-2xl p-6 transition-all duration-300 sm:p-7">
                    {/* Role Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                            {role.role}
                          </h3>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                              role.type === "Full-Time"
                                ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                                : "bg-[var(--bg-subtle)] text-[var(--ink-secondary)]"
                            }`}
                          >
                            {role.type}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-[var(--ink-secondary)]">
                          {role.company}
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-1 text-xs text-[var(--ink-muted)] sm:items-end">
                        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                          <Calendar className="h-3.5 w-3.5" strokeWidth={1.7} />
                          {role.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" strokeWidth={1.7} />
                          {role.location}
                        </span>
                      </div>
                    </div>

                    {/* Initiatives */}
                    <div className="mt-5 flex flex-col gap-5">
                      {role.initiatives.map((initiative) => (
                        <div
                          key={initiative.title}
                          className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-4 transition-colors hover:border-[var(--border-strong)] sm:p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-display text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                              {initiative.title}
                            </h4>
                            {initiative.metricBadge && (
                              <span className="rounded-full bg-[var(--metric-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--metric)]">
                                {initiative.metricBadge}
                              </span>
                            )}
                          </div>

                          <p className="mt-2.5 text-sm leading-[1.68] text-[var(--ink-secondary)]">
                            {initiative.summary}
                          </p>

                          <div className="mt-3.5 flex flex-wrap gap-1.5">
                            {initiative.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

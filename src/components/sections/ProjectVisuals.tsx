"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectVisualKey } from "@/data/portfolio";
import { EASE_EDITORIAL } from "../MotionPrimitives";

const BASE_MATRIX = [
  1, 0, 1, 2, 0,
  2, 1, 0, 1, 1,
  0, 1, 2, 0, 1,
  1, 2, 1, 1, 0,
];

// Slots that subtly cycle active booking highlights in real time
const CYCLING_SLOTS = [0, 4, 8, 13, 18, 10, 2, 14, 19, 6];

function ResourceAllocationVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [cycleIndex, setCycleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % CYCLING_SLOTS.length);
    }, 2200);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const activeSlot = CYCLING_SLOTS[cycleIndex];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4"
    >
      <div className="w-full max-w-[290px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3.5 shadow-[var(--shadow-card)]">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[10px] font-medium text-[var(--ink)]">
            Campus Schedule Matrix
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--metric-soft)] px-2 py-0.5 font-mono text-[9px] font-medium text-[var(--metric)]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--metric)] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--metric)]" />
            </span>
            SendGrid Sync
          </span>
        </div>

        {/* 5x4 Booking Grid with gentle live allocation handoff */}
        <div className="grid grid-cols-5 gap-1.5">
          {BASE_MATRIX.map((state, idx) => {
            const isDynamicActive = !prefersReducedMotion && idx === activeSlot;
            return (
              <div
                key={idx}
                style={
                  state === 2
                    ? {
                        animationDelay: `${(idx % 5) * 0.35 + Math.floor(idx / 5) * 0.25}s`,
                      }
                    : undefined
                }
                className={`h-5 rounded-[5px] border transition-all duration-700 ${
                  isDynamicActive
                    ? "scale-[1.04] border-transparent bg-[var(--accent)] shadow-[0_0_0_2px_var(--accent-soft)]"
                    : state === 2
                    ? "animate-cell-shimmer border-transparent bg-[var(--accent)]"
                    : state === 1
                    ? "border-transparent bg-[var(--metric-soft)]"
                    : "border-[var(--border)] bg-[var(--bg-subtle)]"
                }`}
              />
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-2.5 font-mono text-[10px] text-[var(--ink-muted)]">
          <span>Efficiency +70%</span>
          <span className="text-[var(--ink)]">-60 hrs/mo</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({ type }: { type: ProjectVisualKey }) {
  if (type === "activity-tracker") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5"
      >
        <div className="w-full max-w-md rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 shadow-[var(--shadow-card)]">
          {/* Mini browser chrome */}
          <div className="mb-3.5 flex items-center justify-between border-b border-[var(--border)] pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-55" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </span>
              Declarative Guard · Active
            </span>
          </div>

          {/* Animated domain telemetry bars with subtle live breath & sheen */}
          <div className="space-y-2.5">
            {[
              {
                domain: "github.com",
                time: "2h 14m",
                target: "78%",
                tone: "bg-[var(--accent)]",
                motionClass: "animate-bar-breathe-a",
                sheen: true,
              },
              {
                domain: "docs.dev",
                time: "1h 08m",
                target: "54%",
                tone: "bg-[var(--metric)]",
                motionClass: "animate-bar-breathe-b",
                sheen: true,
              },
              {
                domain: "social.feed",
                time: "30m cap",
                target: "96%",
                tone: "bg-[var(--ink-muted)]",
                motionClass: "",
                sheen: false,
              },
            ].map((row, idx) => (
              <div key={row.domain} className="space-y-1">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[var(--ink)]">{row.domain}</span>
                  <span className="text-[var(--ink-muted)] tabular-nums">
                    {row.time}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: row.target }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.9,
                      delay: 0.12 + idx * 0.12,
                      ease: EASE_EDITORIAL,
                    }}
                    className={`relative h-full overflow-hidden rounded-full ${row.tone} ${row.motionClass} ${
                      row.sheen ? "bar-sheen-overlay" : ""
                    } opacity-90`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Micro stats row */}
          <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-3 font-mono text-[10px]">
            <div>
              <p className="text-[var(--ink-muted)]">Focus</p>
              <p className="font-semibold text-[var(--ink)] tabular-nums">84%</p>
            </div>
            <div>
              <p className="text-[var(--ink-muted)]">Rules</p>
              <p className="font-semibold text-[var(--accent)] tabular-nums">
                12 active
              </p>
            </div>
            <div>
              <p className="text-[var(--ink-muted)]">Sync</p>
              <p className="inline-flex items-center gap-1.5 font-semibold text-[var(--metric)]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--metric)] opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--metric)]" />
                </span>
                Live
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "local-navigation") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4"
      >
        <svg
          viewBox="0 0 320 180"
          className="h-full w-full max-w-[320px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle coordinate grid */}
          <g stroke="currentColor" className="text-[var(--border)]" strokeWidth="1">
            <line x1="0" y1="45" x2="320" y2="45" />
            <line x1="0" y1="90" x2="320" y2="90" />
            <line x1="0" y1="135" x2="320" y2="135" />
            <line x1="80" y1="0" x2="80" y2="180" />
            <line x1="160" y1="0" x2="160" y2="180" />
            <line x1="240" y1="0" x2="240" y2="180" />
          </g>

          {/* Animated radar search wave */}
          <circle
            cx="160"
            cy="90"
            r="68"
            stroke="currentColor"
            className="animate-radar-pulse text-[var(--accent)]"
            strokeWidth="1.2"
          />

          {/* Geospatial search radius rings */}
          <circle
            cx="160"
            cy="90"
            r="68"
            stroke="currentColor"
            className="animate-orbit-ring text-[var(--accent)] opacity-20"
            strokeDasharray="4 4"
          />
          <circle
            cx="160"
            cy="90"
            r="42"
            fill="currentColor"
            className="text-[var(--accent-soft)]"
            stroke="currentColor"
            strokeOpacity="0.35"
          />

          {/* Inner discovery pins orbiting slowly clockwise */}
          <g className="animate-orbit-slow">
            {[
              { cx: 128, cy: 68, r: 5, cls: "text-[var(--accent)]", delay: 0.1 },
              { cx: 195, cy: 76, r: 4.5, cls: "text-[var(--metric)]", delay: 0.2 },
              { cx: 144, cy: 116, r: 4.5, cls: "text-[var(--metric)]", delay: 0.28 },
            ].map((pin) => (
              <motion.circle
                key={`${pin.cx}-${pin.cy}`}
                cx={pin.cx}
                cy={pin.cy}
                r={pin.r}
                fill="currentColor"
                className={pin.cls}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: pin.delay, ease: EASE_EDITORIAL }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
            ))}
          </g>

          {/* Outer discovery pins orbiting slowly counter-clockwise */}
          <g className="animate-orbit-reverse">
            {[
              { cx: 204, cy: 114, r: 3.5, cls: "text-[var(--ink-muted)]", delay: 0.36 },
              { cx: 106, cy: 102, r: 3.5, cls: "text-[var(--ink-muted)]", delay: 0.42 },
            ].map((pin) => (
              <motion.circle
                key={`${pin.cx}-${pin.cy}`}
                cx={pin.cx}
                cy={pin.cy}
                r={pin.r}
                fill="currentColor"
                className={pin.cls}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: pin.delay, ease: EASE_EDITORIAL }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
            ))}
          </g>

          {/* Center campus marker */}
          <circle
            cx="160"
            cy="90"
            r="8"
            fill="var(--bg-elevated)"
            stroke="var(--accent)"
            strokeWidth="2.5"
          />
          <circle cx="160" cy="90" r="3" fill="var(--accent)" />
        </svg>

        <div className="absolute right-3 bottom-3 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--metric)] shadow-[var(--shadow-card)]">
          Redis Cache · -70% latency
        </div>
      </div>
    );
  }

  return <ResourceAllocationVisual />;
}

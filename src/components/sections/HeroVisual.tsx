"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Braces,
  Code2,
  Database,
  GitBranch,
  Layers,
} from "lucide-react";

interface OrbitItem {
  id: string;
  label: string;
  angleDeg: number;
  tone: "accent" | "metric" | "neutral";
  content: ReactNode;
}

const OUTER_RING: OrbitItem[] = [
  {
    id: "angular",
    label: "Angular",
    angleDeg: 0,
    tone: "accent",
    content: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M12 3l8 3-1.4 11L12 21l-6.6-4L4 6l8-3z" />
        <path d="M8.8 15.5L12 8.2l3.2 7.3" />
        <path d="M9.9 13.2h4.2" />
      </svg>
    ),
  },
  {
    id: "react",
    label: "ReactJS",
    angleDeg: 60,
    tone: "metric",
    content: (
      <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: "typescript",
    label: "TypeScript",
    angleDeg: 120,
    tone: "metric",
    content: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <text
          x="13.5"
          y="16.5"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="-0.4"
        >
          TS
        </text>
      </svg>
    ),
  },
  {
    id: "java",
    label: "Java / Spring Boot",
    angleDeg: 180,
    tone: "accent",
    content: (
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17" />
        <path d="M5 11h12v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5z" />
        <path d="M8.5 4.5c0 1.4 1.3 1.8 1.3 3.2" />
        <path d="M13.2 4.5c0 1.4 1.3 1.8 1.3 3.2" />
      </svg>
    ),
  },
  {
    id: "node",
    label: "NodeJS",
    angleDeg: 240,
    tone: "neutral",
    content: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M12 2.8l7.8 4.5v9L12 20.8l-7.8-4.5v-9L12 2.8z" />
        <path d="M9.6 15V9l4.8 6V9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "python",
    label: "Python",
    angleDeg: 300,
    tone: "neutral",
    content: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor">
        <path d="M11.9 3c-3.1 0-2.9 1.3-2.9 1.3v1.4h3v.4H7.8S5.8 5.9 5.8 9s1.7 3 1.7 3h1v-1.4s-.1-1.7 1.7-1.7h2.9s1.6 0 1.6-1.6V4.6S15 3 11.9 3zm-1.6 1a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2z" />
        <path d="M12.1 21c3.1 0 2.9-1.3 2.9-1.3v-1.4h-3v-.4h4.2s2 .2 2-2.9-1.7-3-1.7-3h-1v1.4s.1 1.7-1.7 1.7h-2.9s-1.6 0-1.6 1.6v2.7S9 21 12.1 21zm1.6-1a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2z" />
      </svg>
    ),
  },
];

const INNER_RING: OrbitItem[] = [
  {
    id: "databases",
    label: "PostgreSQL · MySQL · MongoDB",
    angleDeg: 35,
    tone: "metric",
    content: <Database className="h-4 w-4" strokeWidth={1.7} />,
  },
  {
    id: "redis",
    label: "Redis & Caching",
    angleDeg: 125,
    tone: "accent",
    content: <Layers className="h-4 w-4" strokeWidth={1.7} />,
  },
  {
    id: "git",
    label: "Git / GitHub",
    angleDeg: 215,
    tone: "neutral",
    content: <GitBranch className="h-4 w-4" strokeWidth={1.7} />,
  },
  {
    id: "apis",
    label: "REST APIs & Systems",
    angleDeg: 305,
    tone: "accent",
    content: <Braces className="h-4 w-4" strokeWidth={1.7} />,
  },
];

function toneClasses(tone: OrbitItem["tone"]) {
  if (tone === "accent") {
    return "border-[var(--accent)]/35 text-[var(--accent)]";
  }
  if (tone === "metric") {
    return "border-[var(--metric)]/35 text-[var(--metric)]";
  }
  return "border-[var(--border-strong)] text-[var(--ink-secondary)]";
}

/**
 * Calm, minimalist revolving coding-skills orbit tailored to Ayush's stack.
 * Each badge counter-rotates so icons and labels stay strictly upright.
 * Responsive across desktop (right-aligned, vertically centered) and mobile.
 */
export function HeroVisual() {
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 720], [0, 56]);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <motion.div
      style={isDesktop ? { y: parallaxY } : undefined}
      aria-label="Core technologies orbit: Angular, React, TypeScript, Java, Node.js, Python, Databases, Redis, Git, REST APIs"
      className="relative mx-auto flex h-[256px] w-[256px] shrink-0 items-center justify-center sm:h-[340px] sm:w-[340px] lg:mx-0 lg:h-[min(460px,56svh)] lg:w-[min(460px,56svh)] xl:h-[min(500px,62svh)] xl:w-[min(500px,62svh)]"
    >
      {/* Calm radial color blooms behind orbit (pure gradient, zero blur filter lag on mobile) */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 100%)",
        }}
        className="animate-aura-breathe pointer-events-none absolute top-[6%] left-1/2 h-[88%] w-[88%] rounded-full"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(closest-side, var(--metric-soft) 0%, transparent 100%)",
        }}
        className="animate-hero-bloom pointer-events-none absolute left-1/2 top-1/2 h-[66%] w-[66%] rounded-full"
      />

      {/* Outer Dashed Track */}
      <div
        aria-hidden="true"
        className="absolute inset-[7%] rounded-full border border-dashed border-[var(--border-strong)] opacity-75"
      />

      {/* Inner Track */}
      <div
        aria-hidden="true"
        className="absolute inset-[25.5%] rounded-full border border-[var(--border-strong)] opacity-75"
      />

      {/* Quiet Inner Core Ring */}
      <div
        aria-hidden="true"
        className="animate-hero-core-ring absolute inset-[40%] rounded-full border border-[var(--accent)]/25"
      />

      {/* Outer Orbit Ring (clockwise) with upright counter-rotating skill badges */}
      <div className="animate-skills-orbit-outer absolute inset-[7%] rounded-full">
        {OUTER_RING.map((item) => {
          const rad = (item.angleDeg * Math.PI) / 180;
          const xPct = (50 + 50 * Math.cos(rad)).toFixed(4);
          const yPct = (50 + 50 * Math.sin(rad)).toFixed(4);
          return (
            <div
              key={item.id}
              style={{ left: `${xPct}%`, top: `${yPct}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 hover:z-20"
            >
              <div
                aria-label={item.label}
                className={`group animate-skills-counter-outer relative flex h-9 w-9 items-center justify-center rounded-full border bg-[var(--bg-elevated)]/92 shadow-[var(--shadow-card)] backdrop-blur-md transition-colors hover:scale-105 sm:h-10 sm:w-10 lg:h-11 lg:w-11 ${toneClasses(
                  item.tone
                )}`}
              >
                {item.content}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--ink)] opacity-0 shadow-[var(--shadow-card)] backdrop-blur-md transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100 lg:block"
                >
                  {item.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inner Orbit Ring (counter-clockwise) with upright counter-rotating skill badges */}
      <div className="animate-skills-orbit-inner absolute inset-[25.5%] rounded-full">
        {INNER_RING.map((item) => {
          const rad = (item.angleDeg * Math.PI) / 180;
          const xPct = (50 + 50 * Math.cos(rad)).toFixed(4);
          const yPct = (50 + 50 * Math.sin(rad)).toFixed(4);
          return (
            <div
              key={item.id}
              style={{ left: `${xPct}%`, top: `${yPct}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 hover:z-20"
            >
              <div
                aria-label={item.label}
                className={`group animate-skills-counter-inner relative flex h-8 w-8 items-center justify-center rounded-full border bg-[var(--bg-elevated)]/92 shadow-[var(--shadow-card)] backdrop-blur-md transition-colors hover:scale-105 sm:h-9 sm:w-9 lg:h-10 lg:w-10 ${toneClasses(
                  item.tone
                )}`}
              >
                {item.content}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--ink)] opacity-0 shadow-[var(--shadow-card)] backdrop-blur-md transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100 lg:block"
                >
                  {item.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Center Minimalist Code Core (Circle) */}
      <div className="relative z-10 flex h-16 w-16 flex-col items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card)] sm:h-[68px] sm:w-[68px] lg:h-[76px] lg:w-[76px]">
        <Code2
          className="h-5 w-5 text-[var(--accent)] sm:h-6 sm:w-6"
          strokeWidth={1.7}
        />
        <span className="mt-0.5 font-mono text-[9px] font-medium uppercase tracking-widest text-[var(--ink-muted)]">
          dev
        </span>
      </div>
    </motion.div>
  );
}

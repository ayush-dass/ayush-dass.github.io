import { ArrowLeftRight, ArrowRight } from "lucide-react";
import type { ProjectVisualKey } from "@/data/portfolio";

interface ArchNode {
  label: string;
  sublabel: string;
  tone?: "accent" | "metric" | "neutral";
  connector?: "arrow" | "bidirectional";
}

const ARCH_FLOWS: Record<ProjectVisualKey, ArchNode[]> = {
  "activity-tracker": [
    { label: "Chrome APIs", sublabel: "Domain Events", tone: "accent", connector: "arrow" },
    { label: "Declarative Rules", sublabel: "URL Thresholds", tone: "neutral", connector: "arrow" },
    { label: "Node.js / MySQL", sublabel: "Telemetry Sync", tone: "metric", connector: "arrow" },
    { label: "React Dashboard", sublabel: "Focus Analytics", tone: "neutral" },
  ],
  "local-navigation": [
    { label: "React UI", sublabel: "Search & Filters", tone: "neutral", connector: "arrow" },
    { label: "Node.js API", sublabel: "Query Handler", tone: "neutral", connector: "arrow" },
    { label: "Redis Cache", sublabel: "-70% Latency", tone: "metric", connector: "bidirectional" },
    { label: "MongoDB Geo", sublabel: "Listings & Reviews", tone: "accent" },
  ],
  "resource-allocation": [
    { label: "React + Tailwind", sublabel: "Booking UI", tone: "neutral", connector: "arrow" },
    { label: "Node.js API", sublabel: "Workflows", tone: "accent", connector: "arrow" },
    { label: "MySQL", sublabel: "Schedules & State", tone: "neutral", connector: "arrow" },
    { label: "SendGrid", sublabel: "Auto Alerts", tone: "metric" },
  ],
};

function nodeToneClass(tone: ArchNode["tone"]) {
  if (tone === "accent") {
    return "border-[var(--accent)]/35 bg-[var(--accent-soft)]/50";
  }
  if (tone === "metric") {
    return "border-[var(--metric)]/35 bg-[var(--metric-soft)]/45";
  }
  return "border-[var(--border)] bg-[var(--bg)]";
}

export function ProjectArchitecture({ type }: { type: ProjectVisualKey }) {
  const nodes = ARCH_FLOWS[type];

  return (
    <div>
      <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)]">
        System Flow
      </h4>
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-3.5 sm:p-4">
        <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-1.5">
          {nodes.map((node) => (
            <div
              key={node.label}
              className="flex flex-1 flex-col items-center gap-2 sm:flex-row sm:gap-1.5"
            >
              <div
                className={`w-full flex-1 rounded-xl border px-3 py-2.5 text-center transition-colors ${nodeToneClass(
                  node.tone
                )}`}
              >
                <p className="font-display text-xs font-semibold tracking-[-0.01em] text-[var(--ink)]">
                  {node.label}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                  {node.sublabel}
                </p>
              </div>
              {node.connector && (
                <span
                  aria-hidden="true"
                  className="inline-flex shrink-0 items-center justify-center text-[var(--ink-muted)]"
                >
                  {node.connector === "bidirectional" ? (
                    <ArrowLeftRight className="h-3.5 w-3.5 rotate-90 sm:rotate-0" strokeWidth={1.7} />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5 rotate-90 sm:rotate-0" strokeWidth={1.7} />
                  )}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

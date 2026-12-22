import { ArrowUp, Github } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SmoothAnchor } from "./SmoothAnchor";
import { DynamicYear } from "./DynamicYear";
import { CopyLinkButton } from "./CopyLinkButton";

export function Footer() {
  return (
    <footer className="relative z-10">
      <div aria-hidden="true" className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent opacity-50" />
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center md:px-10">
        <div className="flex flex-col gap-1">
          <p className="font-display text-sm font-medium text-[var(--ink)]">
            {portfolioData.profile.name}
          </p>
          <p className="text-xs text-[var(--ink-muted)]">
            © <DynamicYear fallbackYear={new Date().getFullYear()} /> · {portfolioData.profile.currentLocation}
          </p>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <kbd className="hidden items-center rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-[10px] text-[var(--ink-muted)] lg:inline-flex">
            Ctrl+K
          </kbd>
          <CopyLinkButton />
          <a
            href={portfolioData.profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            <Github className="h-3.5 w-3.5" strokeWidth={1.8} />
          </a>
          <SmoothAnchor
            href="#top"
            className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" strokeWidth={2} />
          </SmoothAnchor>
        </div>
      </div>
    </footer>
  );
}

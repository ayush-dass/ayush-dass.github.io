import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--bg)] px-6 py-20 text-center">
      {/* Subtle atmospheric radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(640px circle at 50% 42%, var(--accent-soft), transparent 70%), radial-gradient(520px circle at 58% 58%, var(--metric-soft), transparent 72%)",
        }}
      />

      <div className="relative z-10 flex max-w-md flex-col items-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-display text-lg font-bold tracking-[-0.03em] text-[var(--ink)] shadow-[var(--shadow-card)] dark:text-[var(--accent)]">
          {portfolioData.profile.monogram}
        </span>

        <p className="mt-7 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
          Page not found.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Head back to the portfolio to explore my work.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] shadow-[var(--shadow-card)] transition-opacity hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
          <span>Back to portfolio</span>
        </Link>
      </div>
    </div>
  );
}

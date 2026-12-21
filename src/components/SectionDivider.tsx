interface SectionDividerProps {
  tone?: "accent" | "metric";
  align?: "left" | "center" | "right";
}

/**
 * Delicate fading chapter hairline paired with a soft radial gradient bridge
 * that blends the end of one section into the start of the next.
 */
export function SectionDivider({
  tone = "accent",
  align = "center",
}: SectionDividerProps) {
  const colorVar = tone === "metric" ? "var(--metric-soft)" : "var(--accent-soft)";
  const positionClass =
    align === "left"
      ? "-left-32 sm:-left-24"
      : align === "right"
      ? "-right-32 sm:-right-24"
      : "left-1/2 -translate-x-1/2";

  return (
    <div aria-hidden="true" className="relative mx-auto max-w-6xl px-6 md:px-10">
      {/* Soft radial gradient bridge on mobile/tablet only (desktop uses clean continuous canvas) */}
      <div
        style={{
          background: `radial-gradient(closest-side, ${colorVar} 0%, transparent 80%)`,
        }}
        className={`pointer-events-none absolute -top-44 h-[360px] w-[620px] opacity-85 sm:-top-52 sm:h-[440px] sm:w-[820px] lg:hidden ${positionClass}`}
      />
      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent opacity-55" />
    </div>
  );
}

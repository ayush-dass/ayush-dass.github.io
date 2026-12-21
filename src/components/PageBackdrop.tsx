"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Continuous fixed atmospheric canvas behind <main> (z-0 so it paints
 * above body's background color, strictly below z-10 content).
 * Uses pure radial gradients (zero heavy blur filters) and overshoots
 * top/bottom by 96px for lag-free mobile scrolling with zero edge seams.
 */
export function PageBackdrop() {
  const { scrollYProgress } = useScroll();

  // Gentle, GPU-composited scroll-linked parallax drift
  const topOrbY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const midOrbY = useTransform(scrollYProgress, [0, 1], ["-8%", "20%"]);
  const midOrbX = useTransform(scrollYProgress, [0, 1], ["-4%", "6%"]);
  const bottomOrbY = useTransform(scrollYProgress, [0, 1], ["10%", "-12%"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 -top-24 -bottom-24 z-0 overflow-hidden"
    >
      {/* Top rose/indigo atmospheric wash */}
      <motion.div
        style={{
          y: topOrbY,
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 72%)",
        }}
        className="animate-aura-breathe absolute -top-36 left-1/2 h-[720px] w-[1180px] will-change-transform"
      />

      {/* Mid-page flowing steel-blue / blush wash */}
      <motion.div
        style={{
          y: midOrbY,
          x: midOrbX,
          background:
            "radial-gradient(closest-side, var(--metric-soft) 0%, transparent 72%)",
        }}
        className="absolute top-[28%] -left-56 h-[760px] w-[960px] opacity-90 will-change-transform"
      />

      {/* Secondary accent veil gliding right */}
      <motion.div
        style={{
          y: bottomOrbY,
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 72%)",
        }}
        className="absolute top-[54%] -right-48 h-[780px] w-[980px] opacity-85 will-change-transform"
      />

      {/* Bottom bookend glow behind Contact & Footer */}
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 74%)",
        }}
        className="absolute -bottom-36 left-1/2 h-[700px] w-[1100px] -translate-x-1/2 opacity-80"
      />

      {/* Whisper-soft matte grain texture (desktop/tablet only to keep mobile scrolling silky) */}
      <div className="bg-noise-grain absolute inset-0 hidden sm:block" />
    </div>
  );
}

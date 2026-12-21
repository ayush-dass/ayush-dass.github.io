"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Continuous fixed atmospheric canvas behind the entire document.
 * Uses pure radial gradients (zero heavy Gaussian blur filters) and
 * overshoots top/bottom by 96px so iOS Safari's collapsing address bar
 * never reveals a flat strip or causes scroll stutter.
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
      className="pointer-events-none fixed inset-x-0 -top-24 -bottom-24 -z-10 overflow-hidden"
    >
      {/* Top rose/indigo atmospheric wash */}
      <motion.div
        style={{
          y: topOrbY,
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 100%)",
        }}
        className="animate-aura-breathe absolute -top-32 left-1/2 h-[640px] w-[1080px] -translate-x-1/2 will-change-transform"
      />

      {/* Mid-page flowing blue/slate wash */}
      <motion.div
        style={{
          y: midOrbY,
          x: midOrbX,
          background:
            "radial-gradient(closest-side, var(--metric-soft) 0%, transparent 100%)",
        }}
        className="absolute top-[30%] -left-56 h-[680px] w-[860px] opacity-80 will-change-transform"
      />

      {/* Secondary accent veil gliding right */}
      <motion.div
        style={{
          y: bottomOrbY,
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 100%)",
        }}
        className="absolute top-[56%] -right-48 h-[720px] w-[880px] opacity-75 will-change-transform"
      />

      {/* Bottom bookend glow behind Contact & Footer */}
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 100%)",
        }}
        className="absolute -bottom-32 left-1/2 h-[620px] w-[980px] -translate-x-1/2 opacity-70"
      />

      {/* Whisper-soft matte grain texture (desktop/tablet only to keep mobile scrolling silky) */}
      <div className="bg-noise-grain absolute inset-0 hidden sm:block" />
    </div>
  );
}

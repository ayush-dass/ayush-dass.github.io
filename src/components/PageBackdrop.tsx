"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Continuous fixed atmospheric canvas behind the entire document so
 * sections flow as one seamless surface with zero hard border seams.
 */
export function PageBackdrop() {
  const { scrollYProgress } = useScroll();

  // Gentle, silky scroll-linked parallax drift
  const topOrbY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const midOrbY = useTransform(scrollYProgress, [0, 1], ["-10%", "22%"]);
  const midOrbX = useTransform(scrollYProgress, [0, 1], ["-4%", "8%"]);
  const bottomOrbY = useTransform(scrollYProgress, [0, 1], ["12%", "-14%"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Top sapphire atmospheric wash */}
      <motion.div
        style={{ y: topOrbY }}
        className="animate-aura-breathe absolute -top-48 left-1/2 h-[540px] w-[960px] rounded-full bg-[var(--accent-soft)] blur-[110px]"
      />

      {/* Mid-page flowing emerald / slate wash */}
      <motion.div
        style={{ y: midOrbY, x: midOrbX }}
        className="absolute top-[34%] -left-48 h-[520px] w-[720px] rounded-full bg-[var(--metric-soft)] opacity-75 blur-[120px]"
      />

      {/* Secondary cool accent veil gliding right */}
      <motion.div
        style={{ y: bottomOrbY }}
        className="absolute top-[60%] -right-40 h-[560px] w-[740px] rounded-full bg-[var(--accent-soft)] opacity-70 blur-[130px]"
      />

      {/* Bottom bookend glow behind Contact & Footer */}
      <div className="absolute -bottom-48 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-[var(--accent-soft)] opacity-65 blur-[120px]" />

      {/* Whisper-soft matte grain texture to prevent dark-mode gradient banding */}
      <div className="bg-noise-grain absolute inset-0" />
    </div>
  );
}

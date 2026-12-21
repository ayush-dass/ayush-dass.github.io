"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function DesktopParallaxBackdrop() {
  const { scrollYProgress } = useScroll();

  const topOrbY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const midOrbY = useTransform(scrollYProgress, [0, 1], ["-8%", "20%"]);
  const midOrbX = useTransform(scrollYProgress, [0, 1], ["-4%", "6%"]);
  const bottomOrbY = useTransform(scrollYProgress, [0, 1], ["10%", "-12%"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top rose/indigo atmospheric wash */}
      <motion.div
        style={{ y: topOrbY }}
        className="absolute -top-36 left-1/2 h-[720px] w-[1180px] -translate-x-1/2 will-change-transform"
      >
        <div
          style={{
            background:
              "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 72%)",
          }}
          className="animate-aura-breathe-centered h-full w-full"
        />
      </motion.div>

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

      {/* Whisper-soft matte grain texture */}
      <div className="bg-noise-grain absolute inset-0" />
    </div>
  );
}

/**
 * Mobile / touch (<1024px): exact same 4 gradient positions and sizes as desktop,
 * rendered statically in one GPU layer with zero scroll listeners or transform
 * animations so section transitions and stopping never stutter.
 */
function MobileStaticBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 -top-28 -bottom-28 z-0 overflow-hidden transform-gpu"
    >
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 72%)",
        }}
        className="absolute -top-36 left-1/2 h-[720px] w-[1180px] -translate-x-1/2"
      />
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--metric-soft) 0%, transparent 72%)",
        }}
        className="absolute top-[28%] -left-56 h-[760px] w-[960px] opacity-90"
      />
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 72%)",
        }}
        className="absolute top-[54%] -right-48 h-[780px] w-[980px] opacity-85"
      />
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 74%)",
        }}
        className="absolute -bottom-36 left-1/2 h-[700px] w-[1100px] -translate-x-1/2 opacity-80"
      />
    </div>
  );
}

export function PageBackdrop() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isDesktop ? <DesktopParallaxBackdrop /> : <MobileStaticBackdrop />;
}

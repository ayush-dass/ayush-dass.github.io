"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function DesktopParallaxBackdrop() {
  const { scrollYProgress } = useScroll();

  const topOrbY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const midOrbY = useTransform(scrollYProgress, [0, 1], ["-6%", "14%"]);
  const lowerOrbY = useTransform(scrollYProgress, [0, 1], ["8%", "-10%"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top rose wash centered behind Hero */}
      <motion.div
        style={{ y: topOrbY }}
        className="absolute -top-44 left-1/2 h-[760px] w-[1240px] -translate-x-1/2 will-change-transform"
      >
        <div
          style={{
            background:
              "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 74%)",
          }}
          className="animate-aura-breathe-centered h-full w-full opacity-85"
        />
      </motion.div>

      {/* Mid-left calm steel-blue wash */}
      <motion.div
        style={{
          y: midOrbY,
          background:
            "radial-gradient(closest-side, var(--metric-soft) 0%, transparent 74%)",
        }}
        className="absolute top-[26%] -left-56 h-[820px] w-[1040px] opacity-75 will-change-transform"
      />

      {/* Lower-right whisper dusty-rose wash */}
      <motion.div
        style={{
          y: lowerOrbY,
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 76%)",
        }}
        className="absolute top-[58%] -right-52 h-[820px] w-[1040px] opacity-75 will-change-transform"
      />

      {/* Whisper-soft matte grain texture */}
      <div className="bg-noise-grain absolute inset-0" />
    </div>
  );
}

/**
 * Mobile / touch (<1024px): anchored to the document itself (position: absolute)
 * instead of position: fixed. When mobile Chrome collapses or expands its URL bar,
 * viewport height changes NEVER move or repaint a single pixel of the gradient.
 */
function MobileStaticBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Hero top rose wash */}
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 86%)",
        }}
        className="absolute -top-44 left-1/2 h-[980px] w-[1240px] -translate-x-1/2"
      />
      {/* Hero steel-blue wash */}
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--metric-soft) 0%, transparent 86%)",
        }}
        className="absolute top-[120px] -left-56 h-[980px] w-[1080px]"
      />
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 86%)",
        }}
        className="absolute top-[20%] -right-56 h-[1080px] w-[1180px]"
      />
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--metric-soft) 0%, transparent 86%)",
        }}
        className="absolute top-[40%] -left-56 h-[1080px] w-[1180px]"
      />
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 86%)",
        }}
        className="absolute top-[60%] -right-56 h-[1080px] w-[1180px]"
      />
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--metric-soft) 0%, transparent 86%)",
        }}
        className="absolute top-[76%] -left-56 h-[1020px] w-[1140px]"
      />
      <div
        style={{
          background:
            "radial-gradient(closest-side, var(--accent-soft) 0%, transparent 86%)",
        }}
        className="absolute -bottom-44 left-1/2 h-[980px] w-[1280px] -translate-x-1/2"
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

"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { setLenisInstance } from "@/lib/smoothScroll";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.07,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      autoRaf: true,
      respectReducedMotion: false,
      prevent: (node) => Boolean(node.closest?.("[data-lenis-prevent]")),
    });

    setLenisInstance(lenis);
    document.documentElement.dataset.scrollEngine = "lenis";

    return () => {
      delete document.documentElement.dataset.scrollEngine;
      setLenisInstance(null);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

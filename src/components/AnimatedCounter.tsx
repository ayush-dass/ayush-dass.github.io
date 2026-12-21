"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

/**
 * Animates numeric values like "$42.9K", "60%", "70%", or "8.99"
 * smoothly from 0 once scrolled into view while preserving prefix/suffix.
 */
export function AnimatedCounter({ value, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  const parsed = useMemo(() => {
    const match = value.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) return null;
    const [, prefix, numStr, suffix] = match;
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
    return {
      prefix,
      target: Number(numStr),
      decimals,
      suffix,
    };
  }, [value]);

  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView || !parsed) return;

    const controls = animate(0, parsed.target, {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const formatted = latest.toFixed(parsed.decimals);
        setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);
      },
      onComplete: () => {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [isInView, parsed, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

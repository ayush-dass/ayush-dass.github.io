"use client";

import { motion, MotionConfig, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-medium tracking-wider text-[var(--accent)] tabular-nums">
          {index}
        </span>
        <span className="h-px w-6 bg-[var(--border-strong)]" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
          {description}
        </p>
      )}
    </Reveal>
  );
}

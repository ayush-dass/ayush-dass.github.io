"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { smoothScrollTo } from "@/lib/smoothScroll";

interface SmoothAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
}

export function SmoothAnchor({
  href,
  onClick,
  children,
  ...rest
}: SmoothAnchorProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (href.startsWith("#")) {
      event.preventDefault();
      smoothScrollTo(href);
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

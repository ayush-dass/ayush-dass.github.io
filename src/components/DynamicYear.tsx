"use client";

import { useEffect, useState } from "react";

export function DynamicYear({ fallbackYear }: { fallbackYear: number }) {
  const [year, setYear] = useState(fallbackYear);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <span suppressHydrationWarning>{year}</span>;
}

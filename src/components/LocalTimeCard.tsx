"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

const TIME_FORMATTER = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

const DAY_FORMATTER = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  weekday: "short",
  day: "numeric",
  month: "short",
});

export function LocalTimeCard() {
  const [time, setTime] = useState<string>("--:--:--");
  const [day, setDay] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(TIME_FORMATTER.format(now).toUpperCase());
      setDay(DAY_FORMATTER.format(now));
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="card-surface flex items-center gap-3 rounded-2xl p-5 sm:p-6">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--metric-soft)] text-[var(--metric)]">
        <Clock className="h-4 w-4" strokeWidth={1.8} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
          My Time · IST (UTC+5:30)
        </p>
        <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <p
            suppressHydrationWarning
            className="font-mono text-base font-semibold tracking-tight text-[var(--ink)] tabular-nums sm:text-[17px]"
          >
            {time}
          </p>
          {day && (
            <span className="text-xs text-[var(--ink-muted)]">{day}</span>
          )}
        </div>
      </div>
    </div>
  );
}

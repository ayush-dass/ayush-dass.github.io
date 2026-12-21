import type Lenis from "lenis";

const NAV_OFFSET_PX = 76;

let lenisInstance: Lenis | null = null;
let activeFallbackRaf: number | null = null;
let activeInterruptCleanup: (() => void) | null = null;

type ScrollListener = (targetId: string | null) => void;
const listeners = new Set<ScrollListener>();

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function setLenisInstance(instance: Lenis | null): void {
  lenisInstance = instance;
}

export function pauseSmoothScroll(): void {
  lenisInstance?.stop();
}

export function resumeSmoothScroll(): void {
  lenisInstance?.start();
}

export function subscribeSmoothScroll(listener: ScrollListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notifyListeners(targetId: string | null): void {
  listeners.forEach((listener) => listener(targetId));
}

function clearInterruptListeners(): void {
  if (activeInterruptCleanup) {
    activeInterruptCleanup();
    activeInterruptCleanup = null;
  }
}

export function cancelSmoothScroll(): void {
  if (activeFallbackRaf !== null) {
    window.cancelAnimationFrame(activeFallbackRaf);
    activeFallbackRaf = null;
  }
  clearInterruptListeners();
}

interface SmoothScrollOptions {
  onComplete?: () => void;
  onCancel?: () => void;
  updateHash?: boolean;
}

/**
 * Smoothly scrolls to a section ID (or top when targetId is "" / "top")
 * using Lenis when available, keeping the same buttery momentum feel
 * across both wheel scrolling and anchor navigation.
 */
export function smoothScrollTo(
  targetId: string,
  options: SmoothScrollOptions = {}
): void {
  if (typeof window === "undefined") return;

  const { onComplete, onCancel, updateHash = true } = options;
  const cleanId = targetId.replace(/^#/, "");
  const isTop = cleanId === "" || cleanId === "top";

  let targetY = 0;
  if (!isTop) {
    const el = document.getElementById(cleanId);
    if (!el) return;
    const rawY = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET_PX;
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    targetY = Math.min(Math.max(0, rawY), maxScroll);
  }

  cancelSmoothScroll();

  if (updateHash) {
    const nextUrl = isTop
      ? window.location.pathname + window.location.search
      : `#${cleanId}`;
    window.history.replaceState(null, "", nextUrl);
  }

  const startY = window.scrollY;
  const distance = Math.abs(targetY - startY);

  if (distance < 2) {
    notifyListeners(null);
    onComplete?.();
    return;
  }

  // Smooth, unhurried glide (0.95s for short hops, up to 1.55s across the page)
  const durationSec = Math.min(1.55, Math.max(0.95, distance / 2400));
  notifyListeners(isTop ? "" : cleanId);

  const handleInterrupt = () => {
    clearInterruptListeners();
    if (activeFallbackRaf !== null) {
      window.cancelAnimationFrame(activeFallbackRaf);
      activeFallbackRaf = null;
    }
    notifyListeners(null);
    onCancel?.();
  };

  const handleKeyInterrupt = (event: KeyboardEvent) => {
    if (
      ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(
        event.key
      )
    ) {
      handleInterrupt();
    }
  };

  window.addEventListener("wheel", handleInterrupt, { passive: true });
  window.addEventListener("touchstart", handleInterrupt, { passive: true });
  window.addEventListener("keydown", handleKeyInterrupt, { passive: true });

  activeInterruptCleanup = () => {
    window.removeEventListener("wheel", handleInterrupt);
    window.removeEventListener("touchstart", handleInterrupt);
    window.removeEventListener("keydown", handleKeyInterrupt);
  };

  if (lenisInstance) {
    lenisInstance.start();
    lenisInstance.scrollTo(targetY, {
      duration: durationSec,
      easing: easeInOutCubic,
      onComplete: () => {
        clearInterruptListeners();
        notifyListeners(null);
        onComplete?.();
      },
    });
    return;
  }

  // Fallback rAF loop if Lenis hasn't mounted yet
  const durationMs = durationSec * 1000;
  const startTime = performance.now();
  const delta = targetY - startY;

  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / durationMs);
    const eased = easeInOutCubic(progress);
    window.scrollTo({
      top: startY + delta * eased,
      behavior: "instant",
    });

    if (progress < 1) {
      activeFallbackRaf = window.requestAnimationFrame(step);
    } else {
      cancelSmoothScroll();
      notifyListeners(null);
      onComplete?.();
    }
  };

  activeFallbackRaf = window.requestAnimationFrame(step);
}

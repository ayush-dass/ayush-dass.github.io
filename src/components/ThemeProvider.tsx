"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  mounted: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyThemeClass(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");

  // Keep browser tab favicon synced with the active Light/Dark theme
  const iconHref = theme === "dark" ? "/icon-dark.svg" : "/icon-light.svg";
  const existingIcons = document.querySelectorAll<HTMLLinkElement>(
    'link[rel="icon"]'
  );
  if (existingIcons.length > 0) {
    existingIcons.forEach((link) => {
      link.type = "image/svg+xml";
      link.href = iconHref;
    });
  } else {
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    link.href = iconHref;
    document.head.appendChild(link);
  }

  // Keep mobile browser toolbar tint synced with the active Light/Dark theme
  const themeColor = theme === "dark" ? "#09090b" : "#f4f0eb";
  const existingThemeMetas = document.querySelectorAll<HTMLMetaElement>(
    'meta[name="theme-color"]'
  );
  if (existingThemeMetas.length > 0) {
    existingThemeMetas.forEach((meta) => {
      meta.content = themeColor;
    });
  } else {
    const meta = document.createElement("meta");
    meta.name = "theme-color";
    meta.content = themeColor;
    document.head.appendChild(meta);
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = (() => {
      try {
        return localStorage.getItem("theme");
      } catch {
        return null;
      }
    })();

    const initial: Theme =
      stored === "dark" || stored === "light" ? stored : getSystemTheme();

    setTheme(initial);
    applyThemeClass(initial);
    setMounted(true);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (event: MediaQueryListEvent) => {
      let currentStored: string | null = null;
      try {
        currentStored = localStorage.getItem("theme");
      } catch {
        currentStored = null;
      }
      if (currentStored !== "dark" && currentStored !== "light") {
        const next: Theme = event.matches ? "dark" : "light";
        setTheme(next);
        applyThemeClass(next);
      }
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      applyThemeClass(next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Ignore storage errors (e.g., restricted browsing contexts)
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

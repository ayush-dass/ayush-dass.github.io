"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  FolderOpen,
  Github,
  Hash,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { pauseSmoothScroll, resumeSmoothScroll, smoothScrollTo } from "@/lib/smoothScroll";
import { useTheme } from "./ThemeProvider";
import { EASE_EDITORIAL } from "./MotionPrimitives";

interface CommandItem {
  id: string;
  group: "Navigate" | "Case Studies" | "Actions";
  label: string;
  hint?: string;
  keywords: string;
  icon: ReactNode;
  onSelect: () => void;
}

const OPEN_COMMAND_EVENT = "portfolio:open-command-palette";
export const OPEN_PROJECT_EVENT = "portfolio:open-project";

export function triggerCommandPalette() {
  window.dispatchEvent(new CustomEvent(OPEN_COMMAND_EVENT));
}

export function triggerOpenProject(projectId: string) {
  window.dispatchEvent(
    new CustomEvent(OPEN_PROJECT_EVENT, { detail: { projectId } })
  );
}

export function CommandPalette() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onGlobalKeyDown);
    window.addEventListener(OPEN_COMMAND_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onGlobalKeyDown);
      window.removeEventListener(OPEN_COMMAND_EVENT, onOpenEvent);
    };
  }, []);

  const commands = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      { id: "top", label: "Home", keywords: "home hero intro start top", target: "top" },
      { id: "experience", label: "Experience", keywords: "work keysight job career", target: "experience" },
      { id: "projects", label: "Projects", keywords: "work portfolio case studies", target: "projects" },
      { id: "skills", label: "Skills", keywords: "tech stack languages tools", target: "skills" },
      { id: "education", label: "Education", keywords: "college smit school degree cgpa", target: "education" },
      { id: "contact", label: "Contact", keywords: "email message reach out hire", target: "contact" },
    ].map((item) => ({
      id: `nav-${item.id}`,
      group: "Navigate",
      label: item.label,
      keywords: item.keywords,
      icon: <Hash className="h-4 w-4" strokeWidth={1.7} />,
      onSelect: () => {
        setOpen(false);
        resumeSmoothScroll();
        window.requestAnimationFrame(() => smoothScrollTo(item.target));
      },
    }));

    const projectItems: CommandItem[] = portfolioData.projects.map((project) => ({
      id: `project-${project.id}`,
      group: "Case Studies",
      label: project.title,
      hint: project.metricBadge,
      keywords: `${project.subtitle} ${project.stack.join(" ")} ${project.metricBadge}`.toLowerCase(),
      icon: <FolderOpen className="h-4 w-4" strokeWidth={1.7} />,
      onSelect: () => {
        setOpen(false);
        resumeSmoothScroll();
        window.requestAnimationFrame(() => {
          triggerOpenProject(project.id);
        });
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-resume",
        group: "Actions",
        label: "Download Resume",
        hint: "PDF",
        keywords: "cv pdf resume download",
        icon: <FileDown className="h-4 w-4" strokeWidth={1.7} />,
        onSelect: () => {
          setOpen(false);
          const a = document.createElement("a");
          a.href = portfolioData.profile.resumeUrl;
          a.download = "Ayush_Das_Resume.pdf";
          document.body.appendChild(a);
          a.click();
          a.remove();
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
        hint: theme === "dark" ? "Light" : "Dark",
        keywords: "theme dark light mode appearance toggle",
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4" strokeWidth={1.7} />
          ) : (
            <Moon className="h-4 w-4" strokeWidth={1.7} />
          ),
        onSelect: () => {
          toggleTheme();
          setOpen(false);
        },
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "External",
        keywords: "github code repositories profile",
        icon: <Github className="h-4 w-4" strokeWidth={1.7} />,
        onSelect: () => {
          setOpen(false);
          window.open(portfolioData.profile.githubUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-copy-link",
        group: "Actions",
        label: copied ? "Link Copied!" : "Copy Portfolio Link",
        hint: "Share",
        keywords: "copy share url link clipboard",
        icon: copied ? (
          <Check className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.9} />
        ) : (
          <Copy className="h-4 w-4" strokeWidth={1.7} />
        ),
        onSelect: () => {
          navigator.clipboard?.writeText(window.location.origin).catch(() => {});
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            setOpen(false);
          }, 550);
        },
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [theme, toggleTheme, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    setQuery("");
    document.body.style.overflow = "hidden";
    pauseSmoothScroll();

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      } else if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'input, button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      resumeSmoothScroll();
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [open]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filtered[activeIndex];
      if (target) target.onSelect();
    }
  };

  if (!mounted) return null;

  const groups: CommandItem["group"][] = ["Navigate", "Case Studies", "Actions"];

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 shadow-[var(--shadow-elevated)] backdrop-blur-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-5 py-3.5">
              <Search
                className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                strokeWidth={1.8}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to a section, project, or action…"
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <kbd className="hidden shrink-0 rounded-md border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)] sm:inline-block">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div
              data-lenis-prevent
              className="drawer-scroll max-h-[52vh] overflow-y-auto p-2.5"
            >
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-[var(--ink-muted)]">
                  No matching commands for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                        {group}
                      </p>
                      <div className="space-y-0.5">
                        {groupItems.map((item) => {
                          const flatIndex = filtered.findIndex((x) => x.id === item.id);
                          const isActive = flatIndex === activeIndex;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onMouseEnter={() => setActiveIndex(flatIndex)}
                              onClick={item.onSelect}
                              className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                                isActive
                                  ? "bg-[var(--bg-subtle)] text-[var(--ink)]"
                                  : "text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]/60"
                              }`}
                            >
                              <span className="flex min-w-0 items-center gap-3">
                                <span
                                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                    isActive
                                      ? "border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]"
                                      : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)]"
                                  }`}
                                >
                                  {item.icon}
                                </span>
                                <span className="truncate font-medium">
                                  {item.label}
                                </span>
                              </span>

                              <span className="flex shrink-0 items-center gap-1.5">
                                {item.hint && (
                                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                                    {item.hint}
                                  </span>
                                )}
                                {item.id === "action-github" && (
                                  <ArrowUpRight
                                    className="h-3.5 w-3.5 text-[var(--ink-muted)]"
                                    strokeWidth={1.8}
                                  />
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-2.5 font-mono text-[10px] text-[var(--ink-muted)]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
              </div>
              <span>Ctrl+K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

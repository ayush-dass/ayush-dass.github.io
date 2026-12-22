"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Lenis from "lenis";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { EASE_EDITORIAL } from "../MotionPrimitives";
import { ProjectVisual } from "./ProjectVisuals";
import { ProjectArchitecture } from "./ProjectArchitecture";
import { pauseSmoothScroll, resumeSmoothScroll } from "@/lib/smoothScroll";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
}

function DrawerScrollBody({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    const drawerLenis = new Lenis({
      wrapper,
      content,
      lerp: 0.07,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      autoRaf: true,
      respectReducedMotion: false,
    });

    return () => {
      drawerLenis.destroy();
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      data-lenis-prevent
      className="drawer-scroll flex-1 overflow-y-auto overscroll-contain"
    >
      <div
        ref={contentRef}
        className="space-y-6 px-6 py-6 sm:px-8 sm:py-7"
      >
        {children}
      </div>
    </div>
  );
}

export function ProjectDrawer({
  project,
  projects,
  onSelectProject,
  onClose,
}: ProjectDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  const currentIndex = project
    ? projects.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIndex >= 0
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : null;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "ArrowLeft" && prevProject && projects.length > 1) {
        onSelectProject(prevProject);
        return;
      }

      if (event.key === "ArrowRight" && nextProject && projects.length > 1) {
        onSelectProject(nextProject);
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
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

    document.body.style.overflow = "hidden";
    pauseSmoothScroll();
    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      resumeSmoothScroll();
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, prevProject, nextProject, projects.length, onSelectProject, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
          aria-describedby="project-drawer-desc"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-elevated)] sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-5 sm:px-8">
              <div>
                <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                    <Calendar className="h-3 w-3" strokeWidth={1.8} />
                    {project.period}
                  </span>
                  <span className="rounded-full bg-[var(--metric-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--metric)]">
                    {project.metricBadge}
                  </span>
                </div>
                <h3
                  id="project-drawer-title"
                  className="font-display text-2xl font-semibold tracking-[-0.025em] text-[var(--ink)]"
                >
                  {project.title}
                </h3>
                <p
                  id="project-drawer-desc"
                  className="mt-0.5 text-sm text-[var(--ink-secondary)]"
                >
                  {project.subtitle}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>

            {/* Body with scoped Lenis smooth scroll */}
            <DrawerScrollBody key={project.id}>
              <div className="h-48 sm:h-52">
                <ProjectVisual type={project.visual} />
              </div>

              <div>
                <h4 className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Overview
                </h4>
                <p className="text-sm leading-[1.72] text-[var(--ink-secondary)] sm:text-[15px]">
                  {project.summary}
                </p>
              </div>

              {/* System Architecture Flow */}
              <ProjectArchitecture type={project.visual} />

              {/* Outcomes grid */}
              <div>
                <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Outcomes
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {project.outcomes.map((outcome) => (
                    <div
                      key={outcome.label}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        {outcome.label}
                      </p>
                      <p className="mt-1 font-display text-sm font-semibold text-[var(--ink)] sm:text-base">
                        {outcome.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering highlights */}
              <div>
                <h4 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        strokeWidth={1.8}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {project.liveUrl && (
                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </a>
                </div>
              )}
            </DrawerScrollBody>

            {/* Previous / Next Case Study Footer */}
            {projects.length > 1 && prevProject && nextProject && (
              <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3.5 sm:px-8">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="group inline-flex min-w-0 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                >
                  <ArrowLeft
                    className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-x-0.5"
                    strokeWidth={1.8}
                  />
                  <span className="truncate">{prevProject.title}</span>
                </button>

                <span className="hidden shrink-0 font-mono text-[10px] text-[var(--ink-muted)] tabular-nums sm:inline">
                  {currentIndex + 1} / {projects.length}
                </span>

                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="group inline-flex min-w-0 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                >
                  <span className="truncate">{nextProject.title}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { OPEN_PROJECT_EVENT } from "@/components/CommandPalette";
import { Reveal, SectionHeading } from "../MotionPrimitives";
import { ProjectVisual } from "./ProjectVisuals";
import { ProjectDrawer } from "./ProjectDrawer";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const onOpenProject = (event: Event) => {
      const custom = event as CustomEvent<{ projectId?: string }>;
      const match = portfolioData.projects.find(
        (p) => p.id === custom.detail?.projectId
      );
      if (match) setSelectedProject(match);
    };
    window.addEventListener(OPEN_PROJECT_EVENT, onOpenProject);
    return () => window.removeEventListener(OPEN_PROJECT_EVENT, onOpenProject);
  }, []);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      {/* Feathered diagonal micro-hatch dissolving into the continuous canvas */}
      <div
        aria-hidden="true"
        className="bg-section-hatch pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          index="02"
          eyebrow="Selected Projects"
          title="Engineered to solve real problems."
          description="A curated set of full-stack applications and developer tools—click any project to inspect the architecture, engineering highlights, and measurable outcomes."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolioData.projects.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={idx * 0.08}
              className={project.featured ? "md:col-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className={`card-surface group flex h-full w-full flex-col rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-0.5 sm:p-6 ${
                  project.featured
                    ? "md:grid md:grid-cols-12 md:items-center md:gap-8"
                    : "gap-5"
                }`}
              >
                {/* Visual Preview */}
                <div
                  className={
                    project.featured
                      ? "mb-5 h-52 sm:h-56 md:col-span-6 md:mb-0 md:h-64"
                      : "h-48 sm:h-52"
                  }
                >
                  <ProjectVisual type={project.visual} />
                </div>

                {/* Details */}
                <div
                  className={`flex flex-1 flex-col justify-between ${
                    project.featured ? "md:col-span-6" : ""
                  }`}
                >
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                        {project.period}
                      </span>
                      <span className="rounded-full bg-[var(--metric-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--metric)]">
                        {project.metricBadge}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[var(--accent)]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-[1.68] text-[var(--ink-secondary)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 4 && (
                        <span className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                          +{project.stack.length - 4}
                        </span>
                      )}
                    </div>

                    <span className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors group-hover:border-[var(--accent)]/40 group-hover:text-[var(--accent)] sm:w-auto sm:justify-start sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
                      <span>Case study</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.9}
                      />
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectDrawer
        project={selectedProject}
        projects={portfolioData.projects}
        onSelectProject={(project) => setSelectedProject(project)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

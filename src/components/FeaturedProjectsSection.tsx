"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { FEATURED_CASE_STUDIES } from "@/data/projects";
import { ACCENT_STYLES } from "@/lib/accent";
import { EditorialReveal } from "@/components/MotionWrapper";

const FILTERS: { key: string; label: string; slugs: string[] }[] = [
  { key: "all", label: "All projects", slugs: [] },
  {
    key: "finance",
    label: "Finance",
    slugs: ["finance360"],
  },
  {
    key: "ecommerce",
    label: "E-Commerce",
    slugs: ["ecommerce-revenue-retention"],
  },
  {
    key: "retail",
    label: "Retail",
    slugs: ["retail-customer-winback"],
  },
  {
    key: "ai",
    label: "Applied AI",
    slugs: ["ai-citizen-assistant"],
  },
  {
    key: "health",
    label: "Healthcare",
    slugs: ["hospital-readmission-risk"],
  },
];

export function FeaturedProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const current = FILTERS.find((f) => f.key === activeFilter) ?? FILTERS[0];
  const visible =
    activeFilter === "all"
      ? FEATURED_CASE_STUDIES
      : FEATURED_CASE_STUDIES.filter((p) => current.slugs.includes(p.slug));

  return (
    <section id="work" className="relative border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <EditorialReveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/35 bg-cobalt/[0.08] px-3.5 py-1 font-sans text-xs font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
            Featured work
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Selected <span className="text-gradient">Analytics & AI Projects</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            Five repos documented end-to-end — business problem, verified numbers, honest limits.
          </p>
        </EditorialReveal>

        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setActiveFilter(f.key)}
              aria-pressed={activeFilter === f.key}
              className={`rounded-full border px-4 py-2 font-sans text-xs transition-all ${
                activeFilter === f.key
                  ? "border-cobalt/60 bg-cobalt/15 text-ink"
                  : "border-line-strong text-ink-muted hover:border-cobalt/40 hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => {
            const accent = ACCENT_STYLES[project.accent];
            return (
              <EditorialReveal key={project.slug} delay={index * 0.04}>
                <article className="glass group flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/45 hover:shadow-glow">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] ${accent.badge}`}
                    >
                      {project.domain.split(" · ")[0]}
                    </span>
                    <span className="font-mono text-[10px] text-ink-soft">
                      {project.number}
                    </span>
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-4 block overflow-hidden rounded-xl border border-line bg-paper"
                  >
                    <img
                      src={project.primaryScreenshot.src}
                      alt={project.primaryScreenshot.alt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-ink">
                    {project.shortTitle}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                    {project.businessProblem}
                  </p>

                  <div className="mt-4 rounded-xl border border-line bg-ivory/50 px-3.5 py-3">
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-teal-deep">
                      Verified finding
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-ink">
                      {project.keyFindingLabel}: {project.keyFindingValue}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                      {project.keyFindingDetail}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-line bg-paper/50 px-2 py-1 font-sans text-[10px] text-ink-muted"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="gradient-button inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 font-sans text-xs font-semibold text-white"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line-strong px-3.5 py-2.5 font-sans text-xs text-ink-muted transition-colors hover:border-cobalt hover:text-ink"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

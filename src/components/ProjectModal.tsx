"use client";

import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/lib/types";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilar: (project: ProjectItem) => void;
}

export default function ProjectModal({ project, onClose, onStartSimilar }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-black/80 p-4 backdrop-blur-md overscroll-none sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      <div
        data-lenis-prevent
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain border border-white/15 bg-[#0b0b0d] text-[#f2f1ec] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0b0b0d]/90 px-6 py-4 backdrop-blur">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/60">
            VIRGIS // CASE {project.index} — {project.client} ({project.year})
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:bg-white hover:text-black"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Visual header */}
        <div
          className="relative h-64 sm:h-80 w-full overflow-hidden"
          style={{ backgroundColor: project.bgTone }}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center"
              style={{
                background: `radial-gradient(circle at 60% 40%, ${project.accent}44, ${project.bgTone} 65%)`,
              }}
            >
              <span className="font-display text-[clamp(4rem,10vw,8rem)] font-black uppercase tracking-tight text-white/12">
                {project.index}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-black/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <span
              className="inline-block px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
              style={{
                backgroundColor: project.accent,
                color: project.accent === "#f5f5f0" || project.accent === "#c8ff00" ? "#090909" : "#ffffff",
              }}
            >
              {project.category}
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-black uppercase leading-[0.9] tracking-tight text-white">
              {project.title}
            </h2>
            <p className="mt-1 text-sm sm:text-base text-white/75">{project.subtitle}</p>
          </div>
        </div>

        {/* Body content */}
        <div className="space-y-8 p-6 sm:p-10">
          {/* Metrics row */}
          <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-6">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-display text-2xl sm:text-4xl font-black text-white">
                  {m.value}
                </div>
                <div className="mt-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-white/50">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <p className="text-base sm:text-lg leading-relaxed text-white/85">{project.summary}</p>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border border-white/10 bg-white/[0.02] p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
                The Challenge
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{project.challenge}</p>
            </div>
            <div className="border border-white/10 bg-white/[0.02] p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
                The Solution
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{project.solution}</p>
            </div>
          </div>

          <div>
            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
              Stack &amp; Architecture
            </div>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <a
              href={`/projects/${project.slug}`}
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/75 underline underline-offset-4 transition hover:text-[#c8ff00]"
            >
              Open Full Case Page →
            </a>
            <button
              type="button"
              onClick={() => onStartSimilar(project)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f2f1ec] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#080808] transition hover:bg-[#c8ff00]"
            >
              <span>Build Similar</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import type { ProjectItem } from "@/lib/types";

const WorkTunnelCanvas = dynamic(() => import("./WorkTunnelCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#050505] font-mono text-xs uppercase tracking-[0.25em] text-[#f0efec]/40">
      Initializing WebGL Tunnel…
    </div>
  ),
});

interface WorkTunnelSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const BADGE_ITEMS = [
  { label: "THREE.JS", bg: "#c8ff00", fg: "#090909", tilt: "-6deg" },
  { label: "NEXT.JS 15", bg: "#f5f5f0", fg: "#0a0a0a", tilt: "4deg" },
  { label: "NODE.JS", bg: "#1d4ed8", fg: "#ffffff", tilt: "-3deg" },
  { label: "GLSL SHADERS", bg: "#ff4d2e", fg: "#ffffff", tilt: "7deg" },
  { label: "TYPESCRIPT", bg: "#161618", fg: "#f2f1ec", tilt: "-5deg" },
  { label: "WEBGL 3D", bg: "#e5b887", fg: "#0a0a0a", tilt: "5deg" },
  { label: "MOTION UX", bg: "#22c55e", fg: "#090909", tilt: "-4deg" },
  { label: "REST APIS", bg: "#f2f1ec", fg: "#090909", tilt: "6deg" },
];

export default function WorkTunnelSection({ projects, onSelectProject }: WorkTunnelSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = el.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;
        progressRef.current = Math.min(1, Math.max(0, -rect.top / scrollable));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const jumpToProject = (idx: number) => {
    const el = trackRef.current;
    if (!el || projects.length <= 1) return;
    const targetProgress = idx / (projects.length - 1);
    const scrollable = el.offsetHeight - window.innerHeight;
    const top = el.offsetTop + targetProgress * scrollable;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <section id="work" className="relative w-full bg-[#050505] text-[#f2f1ec]">
      {/* Sticky scroll-linked Three.js 3D curved showcase tunnel */}
      <div ref={trackRef} className="relative h-[380vh] w-full">
        <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-[#050505]">
          {/* Subtle top HUD */}
          <div className="relative z-10 flex items-center justify-between px-5 pt-20 sm:px-10">
            <div className="flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#c8ff00]" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-white/85">
                VIRGIS — SELECTED WORK
              </span>
            </div>
            <div className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-white/80">
              {activeProject ? `${activeProject.index} / 0${projects.length}` : "—"}
            </div>
          </div>

          {/* Centerpiece WebGL Curved Filmstrip Canvas */}
          <div className="relative flex-1 w-full">
            <WorkTunnelCanvas
              projects={projects}
              progressRef={progressRef}
              onSelectProject={onSelectProject}
              onActiveIndexChange={setActiveIndex}
            />
          </div>

          {/* Bottom interactive project controls */}
          <div className="relative z-10 flex flex-col gap-4 px-5 pb-7 sm:flex-row sm:items-end sm:justify-between sm:px-10">
            <div>
              {activeProject && (
                <>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-white/75">
                    {activeProject.category} · {activeProject.year}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProject(activeProject)}
                    className="group mt-1 flex cursor-pointer items-center gap-3 text-left"
                  >
                    <span className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white transition-colors group-hover:text-[#c8ff00]">
                      {activeProject.title}
                    </span>
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white/80 transition-transform group-hover:translate-x-1">
                      Open Case →
                    </span>
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {projects.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => jumpToProject(i)}
                    aria-label={`Jump to ${p.title}`}
                    className={`h-1.5 cursor-pointer rounded-full transition-all ${
                      i === activeIndex ? "w-8 bg-[#f2f1ec]" : "w-1.5 bg-[#f2f1ec]/30 hover:bg-[#f2f1ec]/60"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => jumpToProject(Math.max(0, activeIndex - 1))}
                  aria-label="Previous project"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f2f1ec]/20 text-[#f2f1ec]/80 transition hover:border-[#f2f1ec] hover:bg-[#f2f1ec] hover:text-[#050505]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToProject(Math.min(projects.length - 1, activeIndex + 1))}
                  aria-label="Next project"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f2f1ec]/20 text-[#f2f1ec]/80 transition hover:border-[#f2f1ec] hover:bg-[#f2f1ec] hover:text-[#050505]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial "EXPLORE OUR PORTFOLIO" collage strip echoing 0:14–0:16 of reference video */}
      <div className="relative overflow-hidden border-t border-[#f2f1ec]/10 bg-[#070708] px-5 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f2f1ec]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#f2f1ec]/65">
            <Sparkles className="h-3 w-3 text-[#c8ff00]" />
            VIRGIS — CRAFTED WITH
          </div>
          <h2 className="font-display text-[clamp(3rem,9vw,7.5rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#f2f1ec]">
            EXPLORE OUR
            <br />
            <span className="text-[#f2f1ec]/35">PORTFOLIO</span>
          </h2>

          {/* Tilted kinetic badge ribbon */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl">
            {BADGE_ITEMS.map((item) => (
              <span
                key={item.label}
                style={{
                  backgroundColor: item.bg,
                  color: item.fg,
                  transform: `rotate(${item.tilt})`,
                }}
                className="inline-block select-none border border-black/10 px-5 py-2.5 font-display text-lg sm:text-2xl font-black uppercase tracking-tight shadow-xl transition-transform duration-300 hover:scale-110 hover:rotate-0"
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

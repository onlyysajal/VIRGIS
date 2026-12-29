"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/lib/types";

interface ServicesSectionProps {
  services: ServiceItem[];
  onBookService: (serviceTitle: string) => void;
}

function ServiceVisual({ theme }: { theme: ServiceItem["theme"] }) {
  switch (theme) {
    case "editorial":
      return (
        <div className="relative h-36 w-full overflow-hidden bg-[#101012] p-3">
          <div className="flex h-full w-full flex-col justify-between border border-white/15 bg-gradient-to-br from-[#1f1f24] to-[#0a0a0c] p-3">
            <div className="flex items-center justify-between">
              <span className="h-1.5 w-10 rounded-full bg-white/40" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff00]" />
            </div>
            <div className="space-y-1.5">
              <div className="h-3 w-3/4 bg-white/90" />
              <div className="h-2 w-1/2 bg-white/30" />
            </div>
          </div>
        </div>
      );
    case "webgl":
      return (
        <div className="relative h-36 w-full overflow-hidden bg-[#08090b]">
          <img
            src="/images/work-velox.jpg"
            alt="Three.js WebGL interface layers"
            loading="lazy"
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <span className="absolute bottom-2 left-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#c8ff00]">
            GLSL · 60 FPS
          </span>
        </div>
      );
    case "fullstack":
      return (
        <div className="relative h-36 w-full overflow-hidden bg-[#0d0d10] p-3 font-mono text-[10px] text-[#f0efec]/80">
          <div className="space-y-1 leading-relaxed">
            <div className="text-[#c8ff00]">POST /api/inquiries</div>
            <div className="text-white/45">{"{"} runtime: &quot;node20&quot;,</div>
            <div className="pl-3 text-white/65">ssr: &quot;nextjs-15&quot;,</div>
            <div className="pl-3 text-white/65">latency: &quot;18ms&quot; {"}"}</div>
            <div className="pt-2 flex items-center gap-1.5 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              201 Created
            </div>
          </div>
        </div>
      );
    case "rebrand":
      return (
        <div className="relative h-36 w-full overflow-hidden bg-[#181614]">
          <img
            src="/images/work-atelier.jpg"
            alt="Architectural brand redesign"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      );
    default:
      return (
        <div className="relative flex h-36 w-full items-end gap-1.5 overflow-hidden bg-[#0b0c10] p-4">
          {[32, 54, 42, 76, 60, 88, 70, 96, 82].map((pct, i) => (
            <div
              key={i}
              style={{ height: `${pct}%` }}
              className={`flex-1 ${i > 6 ? "bg-[#c8ff00]" : "bg-white/25"}`}
            />
          ))}
        </div>
      );
  }
}

export default function ServicesSection({ services, onBookService }: ServicesSectionProps) {
  const trackRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const lastScrollAtRef = useRef(0);
  const tapStartRef = useRef<{ x: number; y: number; scrollY: number } | null>(null);

  useEffect(() => {
    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const p = Math.min(1, Math.max(0, -rect.top / scrollable));

      if (titleRef.current) {
        titleRef.current.style.opacity = String(1 - p * 0.32);
        titleRef.current.style.transform = `translate3d(${-p * 6}%, -12%, 0)`;
      }
      if (rowRef.current) {
        const tx = 14 - p * 68;
        rowRef.current.style.transform = `translate3d(${tx}vw, 0, 0)`;
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.max(0.06, p)})`;
      }
    };

    const onScroll = () => {
      lastScrollAtRef.current = performance.now();
      tapStartRef.current = null;
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="services"
      ref={trackRef}
      className="relative h-[260vh] w-full bg-[#f6f6f3] text-[#09090b]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#f6f6f3]">
        <div className="absolute left-5 right-5 top-20 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#09090b]/72 sm:left-10 sm:right-10">
          <span>Capabilities</span>
          <span>01 — 0{services.length}</span>
        </div>

        <h2
          ref={titleRef}
          aria-hidden="true"
          className="font-display pointer-events-none select-none whitespace-nowrap px-4 sm:px-10 font-black uppercase leading-[0.86] tracking-[-0.03em] text-[#09090b]"
          style={{
            fontSize: "clamp(4.6rem, 18vw, 17rem)",
            transform: "translate3d(0, -12%, 0)",
          }}
        >
          SERVICES
        </h2>

        <div
          ref={rowRef}
          className="relative z-10 -mt-10 sm:-mt-16 flex items-stretch gap-5 sm:gap-7 px-5 sm:px-10 will-change-transform"
          style={{ transform: "translate3d(14vw, 0, 0)" }}
        >
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex w-[280px] sm:w-[335px] shrink-0 flex-col justify-between border border-[#09090b]/16 bg-white p-5 sm:p-6 shadow-[0_14px_40px_rgba(0,0,0,0.07)] transition-transform duration-300 hover:-translate-y-1.5 hover:border-[#09090b]/50"
            >
              <div>
                <div className="mb-4 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#09090b]/68">
                  <span>{service.index}</span>
                  <span>{service.tagline}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-[26px] font-bold uppercase leading-[1.02] tracking-tight text-[#09090b]">
                  {service.title}
                </h3>

                <p className="mt-3 text-[13px] leading-relaxed text-[#09090b]/80">
                  {service.description}
                </p>

                <div className="mt-5 overflow-hidden border border-[#09090b]/12">
                  <ServiceVisual theme={service.theme} />
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.deliverables.map((d) => (
                    <span
                      key={d}
                      className="border border-[#09090b]/16 bg-[#f6f6f3] px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-[#09090b]/80"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onPointerDown={(e) => {
                  tapStartRef.current = { x: e.clientX, y: e.clientY, scrollY: window.scrollY };
                }}
                onPointerCancel={() => {
                  tapStartRef.current = null;
                }}
                onClick={(e) => {
                  const start = tapStartRef.current;
                  tapStartRef.current = null;
                  if (performance.now() - lastScrollAtRef.current < 180) {
                    e.preventDefault();
                    return;
                  }
                  if (start) {
                    const dx = e.clientX - start.x;
                    const dy = e.clientY - start.y;
                    if (dx * dx + dy * dy > 100 || Math.abs(window.scrollY - start.scrollY) > 4) {
                      e.preventDefault();
                      return;
                    }
                  }
                  onBookService(service.title);
                }}
                className="mt-5 flex w-full cursor-pointer select-none touch-manipulation items-center justify-between border-t border-[#09090b]/14 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#09090b]"
              >
                <span>Start a project</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </article>
          ))}
        </div>

        <div className="absolute bottom-8 left-5 right-5 sm:left-10 sm:right-10 h-[1px] bg-[#0a0a0a]/12 overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[#0a0a0a] will-change-transform"
            style={{ transform: "scaleX(0.06)" }}
          />
        </div>
      </div>
    </section>
  );
}

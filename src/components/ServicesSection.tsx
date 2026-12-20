"use client";

import { useEffect, useRef, useState } from "react";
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
              className={`flex-1 transition-all duration-500 ${
                i > 6 ? "bg-[#c8ff00]" : "bg-white/25"
              }`}
            />
          ))}
        </div>
      );
  }
}

export default function ServicesSection({ services, onBookService }: ServicesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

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
        setProgress(Math.min(1, Math.max(0, -rect.top / scrollable)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Horizontal parallax travel for service cards over the pinned giant "SERVICES" wordmark
  const translateX = 18 - progress * 72;

  return (
    <section
      id="services"
      ref={trackRef}
      className="relative h-[280vh] w-full bg-[#f0efec] text-[#0a0a0a]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden bg-[#f0efec]">
        {/* Subtle top eyebrow */}
        <div className="absolute left-5 right-5 top-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#0c0c0c]/55 sm:left-10 sm:right-10">
          <span>Capabilities</span>
          <span>01 — 0{services.length}</span>
        </div>

        {/* Giant monumental "SERVICES" wordmark anchored behind the sliding cards */}
        <h2
          aria-hidden="true"
          className="font-display pointer-events-none select-none whitespace-nowrap px-4 sm:px-10 font-black uppercase leading-[0.82] tracking-[-0.03em] text-[#0a0a0a]"
          style={{
            fontSize: "clamp(5.2rem, 19vw, 18rem)",
            opacity: 1 - progress * 0.62,
            transform: `translate3d(${-progress * 6}%, -12%, 0)`,
          }}
        >
          SERVICES
        </h2>

        {/* Horizontal scroll-linked card row sliding right across the pinned title */}
        <div
          className="relative z-10 -mt-12 sm:-mt-20 flex items-stretch gap-5 sm:gap-7 px-5 sm:px-10 will-change-transform"
          style={{
            transform: `translate3d(${translateX}vw, 0, 0)`,
          }}
        >
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex w-[290px] sm:w-[340px] shrink-0 flex-col justify-between border border-[#0a0a0a]/12 bg-[#f7f6f3]/92 p-5 sm:p-6 backdrop-blur-md shadow-[0_18px_50px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0a0a0a]/40 hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
            >
              <div>
                <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#0a0a0a]/50">
                  <span>{service.index}</span>
                  <span>{service.tagline}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-[26px] font-bold uppercase leading-[1.02] tracking-tight text-[#0a0a0a]">
                  {service.title}
                </h3>

                <p className="mt-3 text-[13px] leading-relaxed text-[#0a0a0a]/70">
                  {service.description}
                </p>

                <div className="mt-5 overflow-hidden border border-[#0a0a0a]/10">
                  <ServiceVisual theme={service.theme} />
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.deliverables.map((d) => (
                    <span
                      key={d}
                      className="border border-[#0a0a0a]/12 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#0a0a0a]/65"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBookService(service.title)}
                className="mt-5 flex w-full cursor-pointer items-center justify-between border-t border-[#0a0a0a]/12 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a] transition-colors group-hover:text-[#0a0a0a]"
              >
                <span>Start a project</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </article>
          ))}
        </div>

        {/* Minimal scroll progress hairline */}
        <div className="absolute bottom-8 left-5 right-5 sm:left-10 sm:right-10 h-[1px] bg-[#0a0a0a]/12">
          <div
            className="h-full bg-[#0a0a0a] transition-all duration-75"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}

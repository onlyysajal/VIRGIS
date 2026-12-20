"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const HeroSculpture3D = dynamic(() => import("./HeroSculpture3D"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-[#e2e1dc]" />,
});

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = el.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;
        const p = Math.min(1, Math.max(0, -rect.top / scrollable));
        setProgress(p);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Split choreography:
  // 0.0 -> 0.5: Subtle hero drift + monumental wordmark slides slightly
  // 0.3 -> 1.0: Signature expanding black portal capsule floods viewport into dark work tunnel
  const wordmarkShift = progress * 48;
  const wordmarkScale = 1 + progress * 0.22;
  const portalScaleX = progress < 0.18 ? 0 : Math.pow((progress - 0.18) / 0.82, 1.35) * 18;
  const portalScaleY = progress < 0.18 ? 0 : Math.pow((progress - 0.18) / 0.82, 1.15) * 14;
  const portalRadius = Math.max(0, 999 - progress * 999);
  const captionOpacity = Math.max(0, 1 - progress * 2.4);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[200vh] w-full bg-[#f0efec]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-[#f0efec]">
        {/* Top subtle spacer + editorial studio status */}
        <div className="flex items-start justify-between px-5 pt-20 sm:px-10">
          <div
            className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.2em] text-[#0c0c0c]/55 transition-opacity"
            style={{ opacity: captionOpacity }}
          >
            Digital Design &amp; WebGL Studio
          </div>
          <div
            className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.2em] text-[#0c0c0c]/55 transition-opacity"
            style={{ opacity: captionOpacity }}
          >
            Est. 2026 — Worldwide
          </div>
        </div>

        {/* Center editorial square monochrome Three.js frame + left micro-caption */}
        <div className="relative z-10 flex flex-1 items-center justify-center px-5">
          <div
            className="relative flex w-full max-w-5xl items-center justify-center"
            style={{
              transform: `translateY(${-progress * 32}px) scale(${1 - progress * 0.08})`,
            }}
          >
            {/* Left stacked micro caption from reference video */}
            <div
              className="hidden md:flex absolute left-4 lg:left-16 bottom-6 flex-col font-mono text-[10px] font-medium uppercase leading-[1.4] tracking-[0.18em] text-[#0c0c0c]/75"
              style={{ opacity: captionOpacity }}
            >
              <span>Scroll to</span>
              <span>explore the</span>
              <span>frames</span>
            </div>

            {/* Centerpiece interactive Three.js monochrome sculpture */}
            <div className="group relative aspect-[4/4.3] w-[260px] sm:w-[320px] lg:w-[360px] overflow-hidden bg-[#e6e5e0] shadow-[0_24px_80px_rgba(0,0,0,0.08)]">
              <HeroSculpture3D />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#0c0c0c]/60">
                <span>Interactive 3D</span>
                <span>001 / VIRGIS</span>
              </div>
            </div>

            {/* Right subtle descriptor */}
            <div
              className="hidden lg:flex absolute right-12 top-6 max-w-[180px] flex-col gap-2 text-right"
              style={{ opacity: captionOpacity }}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0c0c0c]/55">
                Next.js · Three.js · Node.js
              </p>
              <p className="text-[12px] leading-relaxed text-[#0c0c0c]/70">
                We craft memorable websites that refuse to look like templates.
              </p>
            </div>
          </div>
        </div>

        {/* Monumental bottom edge-to-edge display wordmark */}
        <div className="relative z-10 w-full overflow-hidden px-2 pb-1 sm:px-4">
          <h1
            className="font-display select-none text-center font-black uppercase leading-[0.78] tracking-[-0.03em] text-[#0a0a0a] will-change-transform"
            style={{
              fontSize: "clamp(5.2rem, 23.5vw, 22rem)",
              transform: `translate3d(${-wordmarkShift}px, ${progress * 18}px, 0) scale(${wordmarkScale})`,
            }}
          >
            VIRGIS
          </h1>
        </div>

        {/* Expanding black vertical capsule portal mask transitioning into dark work tunnel */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-1/2 top-1/2 z-20 h-[26vh] w-[14vw] -translate-x-1/2 -translate-y-1/2 bg-[#050505] will-change-transform"
          style={{
            display: progress > 0.16 ? "block" : "none",
            borderRadius: `${portalRadius}px`,
            transform: `translate(-50%, -50%) scale(${portalScaleX}, ${portalScaleY})`,
            opacity: progress > 0.96 ? 1 : 0.98,
          }}
        />
      </div>
    </section>
  );
}

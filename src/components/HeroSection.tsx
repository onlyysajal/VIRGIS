"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";

const HeroSculpture3D = dynamic(() => import("./HeroSculpture3D"), {
  ssr: false,
  loading: () => null,
});

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const sculptureWrapRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const captionLeftRef = useRef<HTMLDivElement>(null);
  const captionRightRef = useRef<HTMLDivElement>(null);
  const statusLeftRef = useRef<HTMLDivElement>(null);
  const statusRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let ticking = false;

    // Pure GPU DOM mutation — ZERO React re-renders on scroll!
    const update = () => {
      ticking = false;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const captionOpacity = String(Math.max(0, 1 - progress * 2.5));

      if (captionLeftRef.current) captionLeftRef.current.style.opacity = captionOpacity;
      if (captionRightRef.current) captionRightRef.current.style.opacity = captionOpacity;
      if (statusLeftRef.current) statusLeftRef.current.style.opacity = captionOpacity;
      if (statusRightRef.current) statusRightRef.current.style.opacity = captionOpacity;

      if (sculptureWrapRef.current) {
        sculptureWrapRef.current.style.transform = `translate3d(0, ${-progress * 38}px, 0) scale(${1 - progress * 0.1})`;
      }

      if (wordmarkRef.current) {
        // Gentle subtle parallax only (avoids vector raster blur from big CSS scale)
        const scale = 1 + progress * 0.04;
        wordmarkRef.current.style.transform = `translate3d(0, ${progress * 14}px, 0) scale(${scale})`;
      }

      if (portalRef.current) {
        if (progress <= 0.24) {
          portalRef.current.style.opacity = "0";
          portalRef.current.style.transform = "translate(-50%, -50%) scale(0)";
        } else {
          const t = (progress - 0.24) / 0.76;
          const sx = Math.pow(t, 1.3) * 18;
          const sy = Math.pow(t, 1.1) * 14;
          const radius = Math.max(0, (1 - t) * 999);
          portalRef.current.style.opacity = String(Math.min(1, t * 2.4));
          portalRef.current.style.borderRadius = `${radius}px`;
          portalRef.current.style.transform = `translate(-50%, -50%) scale(${sx}, ${sy})`;
        }
      }
    };

    const onScroll = () => {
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
      id="top"
      ref={sectionRef}
      className="relative h-[190vh] w-full bg-[#f6f6f3]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#f6f6f3]">
        {/* Top subtle studio bar */}
        <div className="flex items-start justify-between px-5 pt-20 sm:px-10">
          <div
            ref={statusLeftRef}
            className="hidden sm:block font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#09090b]/72"
          >
            VIRGIS PVT LTD · Web Design &amp; Development
          </div>
          <div
            ref={statusRightRef}
            className="hidden sm:block font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#09090b]/72"
          >
            CEO: Sajal Srivastava · Worldwide
          </div>
        </div>

        {/* Center seamless, borderless floating Three.js sculpture */}
        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-5">
          <div
            ref={sculptureWrapRef}
            className="relative flex h-full max-h-[54vh] w-full max-w-5xl items-center justify-center will-change-transform"
          >
            <div
              ref={captionLeftRef}
              className="hidden md:flex absolute left-4 lg:left-12 bottom-6 flex-col font-mono text-[10px] font-semibold uppercase leading-[1.48] tracking-[0.18em] text-[#09090b]/85"
            >
              <span>Scroll to</span>
              <span>explore the</span>
              <span>frames</span>
            </div>

            {/* Borderless transparent 3D canvas floating directly over #f6f6f3 */}
            <div className="relative h-[300px] w-[300px] sm:h-[380px] sm:w-[440px] lg:h-[420px] lg:w-[540px]">
              <HeroSculpture3D />
            </div>

            <div
              ref={captionRightRef}
              className="hidden lg:flex absolute right-10 top-6 max-w-[215px] flex-col gap-2 text-right"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#09090b]/75">
                Next.js · Three.js · Node.js
              </p>
              <p className="text-[12.5px] leading-relaxed text-[#09090b]/82">
                We build fast, secure websites &amp; web apps that turn visitors into paying clients.
              </p>
            </div>
          </div>
        </div>

        {/* Monumental bottom wordmark — razor-sharp carbon black */}
        <div className="relative z-10 w-full px-3 pb-4 pt-1 sm:px-6 sm:pb-6">
          <h1
            ref={wordmarkRef}
            className="font-display select-none text-center font-black uppercase leading-[0.94] tracking-[-0.02em] text-[#09090b]"
            style={{
              fontSize: "clamp(3.9rem, 18.2vw, 15.5rem)",
            }}
          >
            VIRGIS
          </h1>
        </div>

        {/* Smooth expanding black portal capsule transitioning into dark work tunnel */}
        <div
          ref={portalRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-1/2 top-1/2 z-20 h-[26vh] w-[14vw] bg-[#050505] opacity-0 will-change-transform"
          style={{
            transform: "translate(-50%, -50%) scale(0)",
            borderRadius: "999px",
          }}
        />
      </div>
    </section>
  );
}

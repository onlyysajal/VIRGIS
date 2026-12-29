"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";

const LetsCookScene3D = dynamic(() => import("./LetsCookScene3D"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#e3e2dd]" />,
});

interface LetsCookSectionProps {
  onOpenContact: () => void;
}

export default function LetsCookSection({ onOpenContact }: LetsCookSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const letsRef = useRef<HTMLSpanElement>(null);
  const cookRef = useRef<HTMLSpanElement>(null);
  const wordsWrapRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const zoomProgress = Math.min(1, progress / 0.56);
      const overlayProgress = Math.max(0, Math.min(1, (progress - 0.44) / 0.42));

      if (frameRef.current) {
        frameRef.current.style.transform = `scale(${0.58 + zoomProgress * 0.46})`;
      }

      const split = zoomProgress * 55;
      if (letsRef.current) {
        letsRef.current.style.transform = `translate3d(${-split}%, 0, 0)`;
      }
      if (cookRef.current) {
        cookRef.current.style.transform = `translate3d(${split}%, 0, 0)`;
      }
      if (wordsWrapRef.current) {
        wordsWrapRef.current.style.opacity = String(Math.max(0, 1 - Math.max(0, (progress - 0.34) * 3.4)));
      }
      if (overlayRef.current) {
        overlayRef.current.style.opacity = String(overlayProgress);
        overlayRef.current.style.pointerEvents = overlayProgress > 0.25 ? "auto" : "none";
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
      id="contact"
      ref={sectionRef}
      className="relative h-[240vh] w-full bg-[#f6f6f3]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#f6f6f3]">
        {/* Expanding Three.js Monochrome Chess Diorama */}
        <div
          ref={frameRef}
          className="relative h-full w-full overflow-hidden will-change-transform"
          style={{ transform: "scale(0.58)" }}
        >
          <LetsCookScene3D />
        </div>

        {/* Split "LET'S" and "COOK" kinetic editorial words */}
        <div
          ref={wordsWrapRef}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-4 sm:px-14"
        >
          <span
            ref={letsRef}
            className="font-display text-[clamp(2.8rem,7vw,6.4rem)] font-black uppercase leading-none tracking-[-0.02em] text-[#09090b] will-change-transform"
          >
            LET&apos;S
          </span>
          <span
            ref={cookRef}
            className="font-display text-[clamp(2.8rem,7vw,6.4rem)] font-black uppercase leading-none tracking-[-0.02em] text-[#09090b] will-change-transform"
          >
            COOK
          </span>
        </div>

        {/* Crisp low-blur dark editorial veil so typography pops cleanly and chess scene stays clear */}
        <div
          ref={overlayRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between bg-gradient-to-tr from-[#070709]/88 via-[#070709]/70 to-[#070709]/48 px-6 py-24 backdrop-blur-[4px] sm:px-14 text-white will-change-[opacity]"
          style={{ opacity: 0 }}
        >
          <div className="my-auto max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#f7f6f2]/70">
              Start a conversation
            </p>
            <h2 className="mt-3 font-display text-[clamp(3.2rem,8.5vw,7rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#ffffff]">
              GET IN
              <br />
              TOUCH
            </h2>

            <div className="mt-8 space-y-4">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#f7f6f2]/55">
                  EMAIL
                </div>
                <a
                  href="mailto:hello@virgis.studio"
                  className="text-lg sm:text-xl font-medium text-[#ffffff] transition hover:text-[#c8ff00]"
                >
                  hello@virgis.studio
                </a>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#f7f6f2]/55">
                  RESPONSE TIME
                </div>
                <p className="text-sm text-[#f7f6f2]/80">Within 24 hours · Worldwide remote studio</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="mt-9 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#f7f6f2] px-7 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#090909] transition-all hover:scale-105 hover:bg-[#c8ff00]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
            <span>VIRGIS PVT LTD · CEO SAJAL SRIVASTAVA</span>
            <div className="flex items-center gap-6">
              <a href="#work" className="hover:text-white">
                Work
              </a>
              <a href="#services" className="hover:text-white">
                Services
              </a>
              <a href="mailto:hello@virgis.studio" className="hover:text-white">
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

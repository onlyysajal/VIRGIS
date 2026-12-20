"use client";

import { useEffect, useRef, useState } from "react";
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

  // Phase 1 (0 -> 0.55): Frame zooms from editorial card to full-viewport canvas while LET'S & COOK split outward
  // Phase 2 (0.5 -> 1.0): Deep frosted blur rises + GET IN TOUCH white overlay fades in cleanly
  const zoomProgress = Math.min(1, progress / 0.58);
  const blurProgress = Math.max(0, Math.min(1, (progress - 0.45) / 0.42));

  const frameScale = 0.54 + zoomProgress * 0.52;
  const wordSplit = zoomProgress * 58;
  const wordOpacity = Math.max(0, 1 - Math.max(0, (progress - 0.35) * 3.4));
  const overlayOpacity = blurProgress;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative h-[260vh] w-full bg-[#f0efec]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#f0efec]">
        {/* Expanding Three.js Monochrome Chess Diorama */}
        <div
          className="relative h-full w-full overflow-hidden will-change-transform"
          style={{
            transform: `scale(${frameScale})`,
            borderRadius: `${Math.max(0, (1 - zoomProgress) * 4)}px`,
            boxShadow: zoomProgress < 0.9 ? "0 30px 90px rgba(0,0,0,0.1)" : "none",
          }}
        >
          <div
            className="h-full w-full transition-[filter] duration-150"
            style={{
              filter: `blur(${blurProgress * 18}px) brightness(${1 - blurProgress * 0.38})`,
            }}
          >
            <LetsCookScene3D />
          </div>
        </div>

        {/* Split "LET'S" and "COOK" kinetic editorial words matching 0:30–0:32 of reference video */}
        <div
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-4 sm:px-14"
          style={{ opacity: wordOpacity }}
        >
          <span
            className="font-display text-[clamp(2.8rem,7vw,6.4rem)] font-black uppercase leading-none tracking-[-0.02em] text-[#0a0a0a]"
            style={{ transform: `translate3d(${-wordSplit}%, 0, 0)` }}
          >
            LET&apos;S
          </span>
          <span
            className="font-display text-[clamp(2.8rem,7vw,6.4rem)] font-black uppercase leading-none tracking-[-0.02em] text-[#0a0a0a]"
            style={{ transform: `translate3d(${wordSplit}%, 0, 0)` }}
          >
            COOK
          </span>
        </div>

        {/* Frosted "GET IN TOUCH" overlay fading in cleanly over the blurred 3D studio scene */}
        <div
          className={`absolute inset-0 z-20 flex flex-col justify-between px-6 py-24 sm:px-14 text-[#f7f6f2] transition-opacity duration-200 ${
            overlayOpacity > 0.25 ? "pointer-events-auto" : "pointer-events-none"
          }`}
          style={{ opacity: overlayOpacity }}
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
            <span>VIRGIS STUDIO</span>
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

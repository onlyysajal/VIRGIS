"use client";

import { useEffect, useState } from "react";

interface EyePreloaderProps {
  onComplete: () => void;
}

export default function EyePreloader({ onComplete }: EyePreloaderProps) {
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setPupil({ x: nx * 16, y: ny * 9 });
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Choreographed editorial eye sequence matching the reference video
    const t1 = setTimeout(() => setPupil({ x: -12, y: -2 }), 350);
    const t2 = setTimeout(() => setBlink(true), 880);
    const t3 = setTimeout(() => setBlink(false), 1120);
    const t4 = setTimeout(() => setPupil({ x: 10, y: 1 }), 1380);
    const t5 = setTimeout(() => setBlink(true), 1780);
    const t6 = setTimeout(() => setBlink(false), 1980);
    const t7 = setTimeout(() => setExiting(true), 2250);
    const t8 = setTimeout(() => {
      setRemoved(true);
      onComplete();
    }, 2950);

    return () => {
      window.removeEventListener("pointermove", onMove);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
      clearTimeout(t7);
      clearTimeout(t8);
    };
  }, [onComplete]);

  if (removed) return null;

  const handleSkip = () => {
    setExiting(true);
    setTimeout(() => {
      setRemoved(true);
      onComplete();
    }, 450);
  };

  return (
    <div
      onClick={handleSkip}
      role="dialog"
      aria-label="VIRGIS Studio intro"
      className={`fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#050505] transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "pointer-events-none opacity-0 scale-110" : "opacity-100 scale-100"
      }`}
    >
      <div className="flex items-center gap-12 sm:gap-20">
        {[0, 1].map((idx) => (
          <div
            key={idx}
            className="relative h-14 w-24 sm:h-20 sm:w-36 overflow-hidden transition-transform duration-150 ease-out"
            style={{
              borderRadius: blink ? "9999px" : "52% 48% 50% 50% / 58% 58% 42% 42%",
              backgroundColor: "#f7f6f2",
              transform: blink ? "scaleY(0.11)" : "scaleY(1)",
              boxShadow: "0 0 40px rgba(255,255,255,0.08)",
            }}
          >
            {/* Dark iris + pupil */}
            <div
              className="absolute left-1/2 top-1/2 flex h-10 w-10 sm:h-12 sm:w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#070707] transition-transform duration-300 ease-out"
              style={{
                transform: `translate(calc(-50% + ${pupil.x}px), calc(-50% + ${pupil.y}px))`,
              }}
            >
              <div className="h-2.5 w-2.5 -translate-x-1.5 -translate-y-1.5 rounded-full bg-[#f7f6f2]" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-[#f0efec]/45">
        <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#f0efec]/60" />
        VIRGIS STUDIO — CLICK TO ENTER
      </div>
    </div>
  );
}

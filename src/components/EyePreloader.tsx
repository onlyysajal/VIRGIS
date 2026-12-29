"use client";

import { useEffect, useState } from "react";

interface EyePreloaderProps {
  onComplete: () => void;
}

export default function EyePreloader({ onComplete }: EyePreloaderProps) {
  const [exiting, setExiting] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    // Always start at top & lock page scroll during the auto-play eye intro
    if (window.scrollY !== 0) {
      window.scrollTo(0, 0);
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Automatically open main page right after the eyes scan around & lock straight ahead
    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 3450);

    const doneTimer = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setRemoved(true);
      onComplete();
    }, 4200);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (removed) return null;

  const handleSkip = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => {
      document.body.style.overflow = "";
      setRemoved(true);
      onComplete();
    }, 520);
  };

  return (
    <div
      onClick={handleSkip}
      role="dialog"
      aria-label="VIRGIS Studio intro animation"
      className={`fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#000000] will-change-transform transition-all duration-[750ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "pointer-events-none opacity-0 scale-[1.08]" : "opacity-100 scale-100"
      }`}
    >
      <div className="flex items-center gap-12 sm:gap-20">
        {[0, 1].map((idx) => (
          <div
            key={idx}
            className="eye-shell relative h-[54px] w-[96px] sm:h-[78px] sm:w-[138px] overflow-hidden bg-[#f7f6f2] will-change-transform"
          >
            <div className="eye-pupil absolute left-1/2 top-1/2 h-[36px] w-[36px] sm:h-[48px] sm:w-[48px] rounded-full bg-[#060606] will-change-transform">
              <div className="absolute left-[7px] top-[7px] sm:left-[9px] sm:top-[9px] h-[9px] w-[9px] sm:h-[11px] sm:w-[11px] rounded-full bg-[#f7f6f2]" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-[#f0efec]/55">
        <img
          src="/images/virgis-mark.png"
          alt="VIRGIS PVT LTD"
          className="h-5 w-5 rounded-[4px] object-cover ring-1 ring-white/15"
        />
        <span>VIRGIS PVT LTD</span>
      </div>
    </div>
  );
}

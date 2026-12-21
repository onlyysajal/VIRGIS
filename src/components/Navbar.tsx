"use client";

import { useEffect, useState } from "react";

interface NavbarProps {
  onOpenContact: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const checkTone = () => {
      const darkIds = ["work", "process"];
      const isOverDark = darkIds.some((id) => {
        const zone = document.getElementById(id);
        if (!zone) return false;
        const rect = zone.getBoundingClientRect();
        return rect.top <= 48 && rect.bottom >= 48;
      });
      setDarkMode(isOverDark);
    };
    checkTone();
    window.addEventListener("scroll", checkTone, { passive: true });
    window.addEventListener("resize", checkTone);
    return () => {
      window.removeEventListener("scroll", checkTone);
      window.removeEventListener("resize", checkTone);
    };
  }, []);

  const textClass = darkMode ? "text-white" : "text-[#09090b]";
  const subtleClass = darkMode ? "text-white/80 hover:text-white" : "text-[#09090b]/78 hover:text-[#09090b]";

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-5 py-5 sm:px-10 transition-colors duration-300 ${textClass}`}
    >
      <a
        href="#top"
        className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] transition-opacity hover:opacity-75"
      >
        <img
          src="/images/virgis-mark.png"
          alt="VIRGIS Logo"
          className={`h-7 w-7 rounded-md object-cover shadow-sm ring-1 ${
            darkMode ? "ring-white/20" : "ring-black/15"
          }`}
        />
        <span>
          VIRGIS<span className="align-super text-[8px]">®</span>
        </span>
      </a>

      <nav className="flex items-center gap-4 sm:gap-7 text-[12px] font-medium tracking-[0.02em]">
        <a href="#work" className={`transition-colors ${subtleClass}`}>
          Work
        </a>
        <a href="#services" className={`hidden sm:inline transition-colors ${subtleClass}`}>
          Services
        </a>
        <a href="#pricing" className={`transition-colors ${subtleClass}`}>
          Pricing
        </a>
        <button
          type="button"
          onClick={onOpenContact}
          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.12em] transition-all ${
            darkMode
              ? "border-[#f2f1ec]/30 bg-[#f2f1ec]/10 text-[#f2f1ec] hover:bg-[#f2f1ec] hover:text-[#080808]"
              : "border-[#0a0a0a]/20 bg-[#0a0a0a]/5 text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#f0efec]"
          }`}
        >
          Book Now
        </button>
      </nav>
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";

interface NavbarProps {
  onOpenContact: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const checkTone = () => {
      const darkZone = document.getElementById("work");
      if (!darkZone) return;
      const rect = darkZone.getBoundingClientRect();
      // Switch navbar ink to light when overlapping the dark showcase section
      setDarkMode(rect.top <= 48 && rect.bottom >= 48);
    };
    checkTone();
    window.addEventListener("scroll", checkTone, { passive: true });
    window.addEventListener("resize", checkTone);
    return () => {
      window.removeEventListener("scroll", checkTone);
      window.removeEventListener("resize", checkTone);
    };
  }, []);

  const textClass = darkMode ? "text-[#f2f1ec]" : "text-[#0c0c0c]";
  const subtleClass = darkMode ? "text-[#f2f1ec]/65 hover:text-[#f2f1ec]" : "text-[#0c0c0c]/65 hover:text-[#0c0c0c]";

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-5 py-5 sm:px-10 transition-colors duration-300 ${textClass}`}
    >
      <a
        href="#top"
        className="font-mono text-xs font-medium uppercase tracking-[0.22em] transition-opacity hover:opacity-70"
      >
        VIRGIS<span className="align-super text-[8px]">®</span>
      </a>

      <nav className="flex items-center gap-5 sm:gap-8 text-[12px] font-medium tracking-[0.02em]">
        <a href="#work" className={`transition-colors ${subtleClass}`}>
          Work
        </a>
        <a href="#about" className={`transition-colors ${subtleClass}`}>
          About
        </a>
        <a href="#services" className={`transition-colors ${subtleClass}`}>
          Services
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
          Contact
        </button>
      </nav>
    </header>
  );
}

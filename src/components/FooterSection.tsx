"use client";

import type { ProjectItem, ServiceItem } from "@/lib/types";

interface FooterSectionProps {
  services: ServiceItem[];
  projects?: ProjectItem[];
  onOpenContact: () => void;
}

export default function FooterSection({
  services,
  projects = [],
  onOpenContact,
}: FooterSectionProps) {
  return (
    <footer className="relative overflow-hidden bg-[#f6f6f3] px-5 pt-24 pb-0 text-[#09090b] sm:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Top tagline + rounded pill contact button */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#0a0a0a]/12 pb-14 sm:flex-row sm:items-end">
          <h2 className="max-w-md font-sans text-3xl sm:text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-[#0a0a0a]">
            Your web design &amp;
            <br />
            engineering partner
          </h2>
          <button
            type="button"
            onClick={onOpenContact}
            className="cursor-pointer rounded-full border border-[#0a0a0a]/25 px-7 py-2.5 text-sm font-medium text-[#0a0a0a] transition-all hover:bg-[#0a0a0a] hover:text-[#f0efec]"
          >
            Contact
          </button>
        </div>

        {/* Middle navigation columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-3 text-[13px]">
          <div>
            <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0a0a0a]/45">
              Services
            </div>
            <ul className="space-y-2 text-[#0a0a0a]/75">
              {services.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="transition-colors hover:text-[#0a0a0a]">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0a0a0a]/45">
              Explore
            </div>
            <ul className="space-y-2 text-[#0a0a0a]/75">
              <li>
                <a href="#work" className="transition-colors hover:text-[#0a0a0a]">
                  Selected Work
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#0a0a0a]">
                  Manifesto
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-[#0a0a0a]">
                  Services
                </a>
              </li>
              {projects.map((p) => (
                <li key={p.slug}>
                  <a
                    href={`/projects/${p.slug}`}
                    className="transition-colors hover:text-[#0a0a0a]"
                  >
                    Case: {p.title}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="cursor-pointer transition-colors hover:text-[#0a0a0a]"
                >
                  Start a Project
                </button>
              </li>
            </ul>
          </div>

          <div>
            <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0a0a0a]/45">
              Say hello
            </div>
            <div className="mb-4 flex items-center gap-3">
              <img
                src="/images/virgis-logo.jpg"
                alt="VIRGIS — Web Design & Development"
                className="h-14 w-14 rounded-lg object-cover shadow-sm ring-1 ring-black/15"
              />
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#09090b]">
                  VIRGIS
                </p>
                <p className="text-[11px] text-[#09090b]/70">
                  CEO: Sajal Srivastava
                </p>
                <p className="text-[10px] text-[#09090b]/55">
                  Design · Develop · Innovate
                </p>
              </div>
            </div>
            <a
              href="mailto:onlyy.sajal@gmail.com"
              className="text-[#0a0a0a]/85 underline-offset-4 transition-colors hover:text-[#09090b] hover:underline"
            >
              onlyy.sajal@gmail.com
            </a>
            <p className="mt-2 font-mono text-[11px] text-[#0a0a0a]/60">
              Next.js · Three.js · Node.js
            </p>
            <div className="mt-4 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0a0a0a]/60">
              <a href="/privacy" className="underline-offset-4 hover:text-[#0a0a0a] hover:underline">
                Privacy Policy
              </a>
              <a href="/terms" className="underline-offset-4 hover:text-[#0a0a0a] hover:underline">
                Terms
              </a>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/50">
              © 2026 VIRGIS. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Monumental bottom wordmark spanning full width with crisp vertical room */}
      <div className="-mx-5 overflow-hidden px-2 pb-4 sm:-mx-10 sm:px-4 sm:pb-6">
        <div
          aria-hidden="true"
          className="font-display select-none text-center font-black uppercase leading-[0.88] tracking-[-0.025em] text-[#0a0a0a]"
          style={{ fontSize: "clamp(4.2rem, 19vw, 17rem)" }}
        >
          VIRGIS
        </div>
      </div>
    </footer>
  );
}

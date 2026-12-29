"use client";

import { Globe, Lock, ShieldCheck, Sparkles, TrendingUp, UserCheck } from "lucide-react";

const PILLARS = [
  {
    icon: Sparkles,
    title: "Stand-Out Design",
    desc: "We replace boring templates with custom, modern layouts and smooth 3D visuals that make your brand look premium on every phone and laptop.",
  },
  {
    icon: ShieldCheck,
    title: "Built-In Security",
    desc: "Every website ships with HTTPS/SSL encryption, Content Security Policy (CSP), anti-bot protection, rate-limited forms, and strict server validation.",
  },
  {
    icon: TrendingUp,
    title: "Made to Win Clients",
    desc: "Clear messaging, fast load speeds, Google SEO, sitemap setup, and instant lead alerts so visitors turn directly into inquiries and sales.",
  },
];

const WHO_WE_HELP = [
  "Local Businesses",
  "Startups & SaaS",
  "Creators & Portfolios",
  "Clinics & Gyms",
  "Agencies & Brands",
  "E-Commerce & Stores",
];

const SECURITY_BADGES = [
  { icon: Lock, label: "HTTPS / SSL & HSTS" },
  { icon: ShieldCheck, label: "CSP & XSS Hardened" },
  { icon: UserCheck, label: "100% Code Ownership" },
  { icon: Globe, label: "NDA & Privacy Ready" },
];

export default function ManifestoSection() {
  return (
    <section
      id="about"
      className="relative w-full bg-[#f6f6f3] px-5 py-28 sm:px-10 sm:py-36 text-[#09090b]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#09090b]/16 pb-4 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#09090b]/72">
          <span>VIRGIS PVT LTD // WHAT WE DO</span>
          <span>DESIGN × ENGINEERING × SECURITY</span>
        </div>

        <h2 className="font-sans text-[clamp(1.75rem,4.5vw,4rem)] font-semibold uppercase leading-[1.16] tracking-[-0.025em] text-[#09090b]">
          WE DESIGN &amp; SHIP{" "}
          <span className="inline-block h-[0.95em] w-[1.65em] translate-y-[0.08em] overflow-hidden align-baseline bg-[#111] shadow-sm">
            <img
              src="/images/work-velox.jpg"
              alt="Layered glass interface showcase"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
            />
          </span>{" "}
          DIGITAL PRODUCTS FROM{" "}
          <span className="inline-flex h-[0.95em] w-[1.4em] translate-y-[0.08em] items-center justify-center overflow-hidden bg-[#0a0a0a] align-baseline font-mono text-[0.3em] tracking-[0.15em] text-[#c8ff00]">
            3D/GL
          </span>{" "}
          WEB EXPERIENCES TO FULL-STACK SYSTEMS, TURNING{" "}
          <span className="inline-block h-[0.95em] w-[1.7em] translate-y-[0.08em] overflow-hidden align-baseline bg-[#1a1816] shadow-sm">
            <img
              src="/images/work-atelier.jpg"
              alt="Sculpted brutalist concrete architecture"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
            />
          </span>{" "}
          YOUR IDEAS{" "}
          <span className="font-display font-black italic tracking-[-0.01em] text-[#0a0a0a]">
            INTO REAL
          </span>{" "}
          GROWTH
        </h2>

        {/* Plain-English Client Summary */}
        <p className="mt-8 max-w-3xl text-base sm:text-lg leading-relaxed text-[#09090b]/80">
          In simple words: <strong className="text-[#09090b]">VIRGIS PVT LTD</strong> handles your
          entire website from start to finish — design, mobile layout, 3D animations, domain setup,
          Google SEO, security hardening, and instant booking alerts — so you can focus on running
          your business.
        </p>

        {/* 3 Clear Pillars */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="border border-[#09090b]/14 bg-white p-6 shadow-[0_8px_28px_rgba(0,0,0,0.04)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex h-10 w-10 items-center justify-center bg-[#09090b] text-[#c8ff00]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase text-[#09090b]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#09090b]/75">{p.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Who We Help */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          <span className="mr-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#09090b]/60">
            Who we build for:
          </span>
          {WHO_WE_HELP.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#09090b]/16 bg-white px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#09090b]/85"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Leadership Card — CEO Sajal Srivastava */}
        <div className="mt-14 grid gap-8 border border-[#09090b] bg-[#09090b] p-7 text-white sm:grid-cols-12 sm:items-center sm:p-10">
          <div className="flex items-center gap-5 sm:col-span-7">
            <img
              src="/images/virgis-mark.png"
              alt="VIRGIS PVT LTD emblem"
              className="h-16 w-16 shrink-0 rounded-xl object-cover ring-1 ring-white/20 sm:h-20 sm:w-20"
            />
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#c8ff00]">
                Leadership · VIRGIS PVT LTD
              </p>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
                Sajal Srivastava
              </h3>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/65">
                CEO &amp; Founder
              </p>
            </div>
          </div>

          <div className="border-t border-white/15 pt-5 sm:col-span-5 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
            <p className="text-sm leading-relaxed text-white/82">
              &ldquo;Every business deserves a website that looks unforgettable, loads fast, stays
              secure, and actually brings in customers — without paying agency-bloat prices.&rdquo;
            </p>
          </div>
        </div>

        {/* Security & Trust Strip + Studio Stats */}
        <div className="mt-10 grid gap-8 border-t border-[#09090b]/14 pt-8 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-wrap gap-3 lg:col-span-7">
            {SECURITY_BADGES.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.label}
                  className="inline-flex items-center gap-2 border border-[#09090b]/14 bg-white px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#09090b]"
                >
                  <Icon className="h-3.5 w-3.5 text-emerald-600" />
                  {badge.label}
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-3 gap-6 lg:col-span-5">
            <div>
              <div className="font-display text-3xl sm:text-4xl font-black text-[#09090b]">40+</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#09090b]/60">
                Concepts
              </div>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-black text-[#09090b]">60</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#09090b]/60">
                FPS WebGL
              </div>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-black text-[#09090b]">99</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#09090b]/60">
                Lighthouse
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

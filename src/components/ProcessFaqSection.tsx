"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discovery & Audit",
    desc: "We align on your goal, audience, and offer in a 20-minute brief — no endless meetings.",
  },
  {
    num: "02",
    title: "Visual & 3D Direction",
    desc: "You review bold typography, interactive layout direction, and motion concepts early.",
  },
  {
    num: "03",
    title: "Next.js & WebGL Build",
    desc: "Clean TypeScript, Three.js shaders, Node.js APIs, and 60 FPS tuning across desktop and mobile.",
  },
  {
    num: "04",
    title: "SEO Launch & Handover",
    desc: "Sitemap, structured data, analytics, Vercel deployment, and full repository ownership.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Who runs VIRGIS PVT LTD?",
    a: "VIRGIS PVT LTD is led by CEO & Founder Sajal Srivastava. You work directly with leadership from kickoff to launch — zero middlemen or slow ticket queues.",
  },
  {
    q: "How quickly can VIRGIS PVT LTD launch my website?",
    a: "Launch Sites (₹4,999) ship in 5–7 days. Signature 3D Flagship builds (₹14,999) take 10–14 days, and custom full-stack web apps (₹29,999+) run 3–5 weeks depending on scope.",
  },
  {
    q: "How do you keep my website & customer data secure?",
    a: "Every build ships with HTTPS/SSL (HSTS), Content Security Policy (CSP), clickjacking protection, XSS/CSRF defenses, input sanitization, anti-bot honeypots, and rate-limited APIs. We are also NDA-ready and never resell client data.",
  },
  {
    q: "Is a custom domain (.in / .com) included?",
    a: "Yes — both the 3D Flagship (₹14,999) and Full-Stack App (₹29,999+) packages include a FREE 1st-year .in or .com domain (up to ₹1,000) plus free SSL & hosting setup. On the Launch Site (₹4,999), you can connect an existing domain for free or add a new one at actual registrar cost (~₹600–₹999/yr).",
  },
  {
    q: "Do I own the full source code and domain?",
    a: "Yes — 100%. Once complete, the GitHub repository, code, assets, and domain belong completely to you with zero vendor lock-in.",
  },
  {
    q: "How do payments work?",
    a: "50% upfront via UPI, bank transfer, Razorpay, or Stripe to reserve your slot, and 50% on final approval right before handover. Monthly Care Plans (₹1,499/mo) are cancel-anytime.",
  },
];

export default function ProcessFaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="process"
      className="relative w-full border-t border-[#09090b]/12 bg-[#070709] px-5 py-24 sm:px-10 sm:py-32 text-white"
    >
      <div className="mx-auto max-w-6xl">
        {/* 4-Step Process */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#c8ff00]">
              How We Ship
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.8rem,6.5vw,5rem)] font-black uppercase leading-[0.9] tracking-tight text-white">
              PROCESS
            </h2>
          </div>
          <p className="max-w-xs text-sm text-white/70">
            Simple milestones from first message to live revenue-ready launch.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.num}
              className="border border-white/12 bg-white/[0.03] p-6 transition hover:border-white/35"
            >
              <span className="font-mono text-xs font-semibold text-[#c8ff00]">
                {step.num}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase text-white">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/72">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-24 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-white/60">
              Common Questions
            </p>
            <h2 className="mt-2 font-display text-5xl font-black uppercase leading-[0.9] text-white">
              FAQ
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Straight answers before you spend a dollar.
            </p>
          </div>

          <div className="divide-y divide-white/12 border-y border-white/12 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg font-medium text-white">
                      {item.q}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80">
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-white/75">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

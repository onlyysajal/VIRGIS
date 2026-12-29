"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import PlanVideoPreview, { type PlanVideoVariant } from "./PlanVideoPreview";

interface PricingSectionProps {
  onSelectPlan: (service: string, budget: string) => void;
}

interface PlanDef {
  id: PlanVideoVariant;
  index: string;
  name: string;
  badge?: string;
  price: string;
  cadence: string;
  domainNote: string;
  description: string;
  featured: boolean;
  serviceValue: string;
  budgetValue: string;
  stats: { label: string; value: string }[];
  features: string[];
  cta: string;
}

const PLANS: PlanDef[] = [
  {
    id: "launch",
    index: "01",
    name: "Launch Site",
    price: "₹4,999",
    cadence: "+ domain · 5–7 days",
    domainNote: "Domain charges apply separately at actual registrar cost (.in / .com ~₹600–₹1,000/yr) · Free SSL & hosting setup",
    description:
      "Affordable, high-converting starter website for local businesses, creators, and new brands ready to go online fast.",
    featured: false,
    serviceValue: "Web Design & UI/UX",
    budgetValue: "₹4k – ₹8k",
    stats: [
      { label: "Delivery", value: "5–7 Days" },
      { label: "Pages", value: "1–3" },
      { label: "Speed", value: "95+ Score" },
      { label: "Revisions", value: "2 Rounds" },
    ],
    features: [
      "Custom mobile-first Next.js design",
      "Clean animations & modern typography",
      "SEO basics, sitemap & Google indexing setup",
      "Contact / booking form with Discord alerts",
      "Free Vercel hosting & HTTPS certificate",
    ],
    cta: "Book Launch Site",
  },
  {
    id: "flagship",
    index: "02",
    name: "3D Flagship",
    badge: "Most Popular",
    price: "₹14,999",
    cadence: "+ domain · 10–14 days",
    domainNote: "Domain charges apply separately at actual registrar cost (.in / .com ~₹600–₹1,000/yr) · Free SSL & hosting setup",
    description:
      "Our signature VIRGIS experience — interactive Three.js 3D scenes, smooth scroll storytelling, and full SEO to outshine competitors.",
    featured: true,
    serviceValue: "Three.js & WebGL 3D",
    budgetValue: "₹8k – ₹20k",
    stats: [
      { label: "Delivery", value: "10–14 Days" },
      { label: "Pages", value: "Up to 6" },
      { label: "Motion", value: "60 FPS 3D" },
      { label: "Revisions", value: "3 Rounds" },
    ],
    features: [
      "Everything in Launch Site",
      "Custom domain connection & DNS setup",
      "Custom Three.js / WebGL 3D hero & shaders",
      "Case-study pages & Schema.org rich SEO",
      "Device-optimized 60 FPS performance",
      "14 days priority post-launch support",
    ],
    cta: "Book 3D Flagship",
  },
  {
    id: "fullstack",
    index: "03",
    name: "Full-Stack App",
    price: "₹29,999",
    cadence: "+ domain · 3–5 weeks",
    domainNote: "Domain charges apply separately at actual registrar cost (.com / .in ~₹600–₹1,000/yr) · Free SSL & cloud setup",
    description:
      "Complete Next.js + Node.js web apps with databases, logins, admin dashboards, payments, and scalable cloud APIs.",
    featured: false,
    serviceValue: "Full-Stack Next.js & Node.js",
    budgetValue: "₹20k – ₹40k",
    stats: [
      { label: "Delivery", value: "3–5 Weeks" },
      { label: "Pages", value: "Unlimited" },
      { label: "Uptime", value: "99.9% Ready" },
      { label: "Revisions", value: "5 Rounds" },
    ],
    features: [
      "Everything in 3D Flagship",
      "Custom domain, SSL & cloud API setup",
      "Node.js REST API, auth & database schema",
      "Admin dashboard & payment integration (Razorpay / Stripe)",
      "30 days post-launch engineering support",
    ],
    cta: "Request Custom Quote",
  },
];

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [expandedPlan, setExpandedPlan] = useState<PlanDef | null>(null);

  useEffect(() => {
    if (!expandedPlan) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedPlan(null);
    };
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      window.removeEventListener("keydown", onKey);
    };
  }, [expandedPlan]);

  return (
    <section
      id="pricing"
      className="relative w-full border-t border-[#09090b]/12 bg-[#f6f6f3] px-5 py-24 sm:px-10 sm:py-32 text-[#09090b]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 border-b border-[#09090b]/14 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#09090b]/70">
              Transparent INR Pricing
            </p>
            <h2 className="mt-2 font-display text-[clamp(3rem,7.5vw,5.8rem)] font-black uppercase leading-[0.88] tracking-[-0.025em] text-[#09090b]">
              PACKAGES
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#09090b]/15 bg-white px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#09090b]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              2 client slots open this month
            </span>
            <p className="max-w-sm text-left text-xs text-[#09090b]/70 md:text-right">
              Watch each plan&apos;s preview reel — pocket-friendly ₹ pricing with domain support &amp; full code ownership.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`relative flex flex-col justify-between border p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1.5 ${
                plan.featured
                  ? "border-[#09090b] bg-[#09090b] text-white shadow-[0_24px_70px_rgba(0,0,0,0.22)]"
                  : "border-[#09090b]/16 bg-white text-[#09090b] shadow-[0_12px_36px_rgba(0,0,0,0.05)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-[0.22em] ${
                      plan.featured ? "text-white/65" : "text-[#09090b]/60"
                    }`}
                  >
                    {plan.index} // {plan.name}
                  </span>
                  {plan.badge && (
                    <span className="rounded-full bg-[#c8ff00] px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#09090b]">
                      {plan.badge}
                    </span>
                  )}
                </div>

                {/* Live looping plan preview video reel */}
                <div className="mt-4">
                  <PlanVideoPreview
                    variant={plan.id}
                    featured={plan.featured}
                    onExpand={() => setExpandedPlan(plan)}
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <span className="font-display text-5xl font-black tracking-tight">
                    {plan.price}
                  </span>
                  <span
                    className={`font-display text-2xl font-bold uppercase tracking-tight ${
                      plan.featured ? "text-[#c8ff00]" : "text-[#09090b]"
                    }`}
                  >
                    + Domain
                  </span>
                </div>
                <p
                  className={`mt-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
                    plan.featured ? "text-white/65" : "text-[#09090b]/60"
                  }`}
                >
                  {plan.cadence}
                </p>

                <p
                  className={`mt-2 font-mono text-[10px] leading-snug ${
                    plan.featured ? "text-[#c8ff00]/90" : "text-[#09090b]/65"
                  }`}
                >
                  {plan.domainNote}
                </p>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    plan.featured ? "text-white/80" : "text-[#09090b]/75"
                  }`}
                >
                  {plan.description}
                </p>

                {/* Pack stats grid */}
                <div
                  className={`mt-4 grid grid-cols-2 gap-2 border p-2.5 ${
                    plan.featured
                      ? "border-white/15 bg-white/[0.04]"
                      : "border-[#09090b]/12 bg-[#f6f6f3]"
                  }`}
                >
                  {plan.stats.map((st) => (
                    <div key={st.label} className="px-1.5 py-1">
                      <div
                        className={`font-mono text-[9px] uppercase tracking-[0.16em] ${
                          plan.featured ? "text-white/55" : "text-[#09090b]/55"
                        }`}
                      >
                        {st.label}
                      </div>
                      <div
                        className={`mt-0.5 font-mono text-xs font-semibold ${
                          plan.featured ? "text-white" : "text-[#09090b]"
                        }`}
                      >
                        {st.value}
                      </div>
                    </div>
                  ))}
                </div>

                <ul className="mt-5 space-y-2 border-t pt-4 text-[13px] leading-snug border-current/12">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.featured ? "text-[#c8ff00]" : "text-[#09090b]"
                        }`}
                      />
                      <span className={plan.featured ? "text-white/90" : "text-[#09090b]/85"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(plan.serviceValue, plan.budgetValue)}
                className={`mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
                  plan.featured
                    ? "bg-[#c8ff00] text-[#09090b] hover:bg-white"
                    : "bg-[#09090b] text-white hover:bg-[#27272a]"
                }`}
              >
                <span>{plan.cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>

        {/* Monthly care & domain renewal bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-[#09090b]/14 bg-white px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#09090b]/60">
              Optional Monthly Care Plan
            </p>
            <p className="mt-1 text-sm font-medium text-[#09090b]">
              Care &amp; Growth Retainer — <span className="font-bold">₹1,499/mo</span> · Content edits, speed checks, SEO tweaks, uptime &amp; domain renewal reminders.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectPlan("Care & Growth Retainer", "₹4k – ₹8k")}
            className="shrink-0 cursor-pointer rounded-full border border-[#09090b]/25 px-5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#09090b] transition hover:bg-[#09090b] hover:text-white"
          >
            Add Care Plan →
          </button>
        </div>

        <p className="mt-4 text-center font-mono text-[10px] tracking-[0.08em] text-[#09090b]/55">
          * 50% advance to start, 50% before final handover. Custom domain purchase &amp; renewals are billed separately at actual registrar cost.
        </p>
      </div>

      {/* Expanded Fullscreen Preview Reel Modal */}
      {expandedPlan && (
        <div
          data-lenis-prevent
          onClick={() => setExpandedPlan(null)}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`${expandedPlan.name} video preview`}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md overscroll-none sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl border border-white/15 bg-[#09090b] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/12 px-5 py-3.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/75">
                {expandedPlan.index} // {expandedPlan.name} — {expandedPlan.price}
              </div>
              <button
                type="button"
                onClick={() => setExpandedPlan(null)}
                aria-label="Close video preview"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-3 sm:p-5">
              <PlanVideoPreview variant={expandedPlan.id} featured expanded />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 px-5 py-4">
              <p className="text-xs sm:text-sm text-white/75">{expandedPlan.description}</p>
              <button
                type="button"
                onClick={() => {
                  const p = expandedPlan;
                  setExpandedPlan(null);
                  onSelectPlan(p.serviceValue, p.budgetValue);
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#c8ff00] px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#09090b] transition hover:bg-white"
              >
                <span>{expandedPlan.cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

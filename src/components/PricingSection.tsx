"use client";

import { ArrowUpRight, Check } from "lucide-react";

interface PricingSectionProps {
  onSelectPlan: (service: string, budget: string) => void;
}

const PLANS = [
  {
    id: "launch",
    index: "01",
    name: "Launch Site",
    price: "$990",
    cadence: "starting · 7 days",
    description: "A high-converting Next.js landing page built to turn visitors into booked calls fast.",
    featured: false,
    serviceValue: "Web Design & UI/UX",
    budgetValue: "$1k – $2.5k",
    features: [
      "Custom editorial design & copy layout",
      "Responsive mobile-first Next.js build",
      "Smooth scroll choreography & motion",
      "Technical SEO, sitemap & Schema.org",
      "Lead capture form + analytics ready",
    ],
    cta: "Book Launch Site",
  },
  {
    id: "flagship",
    index: "02",
    name: "3D Flagship",
    badge: "Most Popular",
    price: "$2,400",
    cadence: "starting · 2–3 weeks",
    description: "Our signature VIRGIS experience — interactive Three.js 3D scenes that make brands unforgettable.",
    featured: true,
    serviceValue: "Three.js & WebGL 3D",
    budgetValue: "$2.5k – $5k",
    features: [
      "Everything in Launch Site",
      "Custom Three.js / WebGL 3D centerpiece",
      "Scroll-driven shader gallery & modals",
      "Multi-page SEO case study architecture",
      "60 FPS desktop + mobile performance tuning",
      "14 days priority launch support",
    ],
    cta: "Book 3D Flagship",
  },
  {
    id: "fullstack",
    index: "03",
    name: "Full-Stack App",
    price: "$4,800+",
    cadence: "custom · 4–6 weeks",
    description: "Production Next.js + Node.js web apps, SaaS platforms, dashboards, and custom APIs.",
    featured: false,
    serviceValue: "Full-Stack Next.js & Node.js",
    budgetValue: "$5k – $15k+",
    features: [
      "Next.js App Router + Node.js backend API",
      "Database schema, auth & role dashboards",
      "Stripe payments & third-party integrations",
      "Automated CI/CD & cloud deployment",
      "30 days post-launch engineering SLA",
    ],
    cta: "Request Custom Quote",
  },
];

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="relative w-full border-t border-[#09090b]/12 bg-[#f6f6f3] px-5 py-24 sm:px-10 sm:py-32 text-[#09090b]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 border-b border-[#09090b]/14 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#09090b]/70">
              Transparent Investment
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
              Fixed scope, full source code ownership, and zero surprise invoices.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`relative flex flex-col justify-between border p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1.5 ${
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

                <div className="mt-6 flex items-baseline gap-2.5">
                  <span className="font-display text-5xl font-black tracking-tight">
                    {plan.price}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                      plan.featured ? "text-white/60" : "text-[#09090b]/55"
                    }`}
                  >
                    {plan.cadence}
                  </span>
                </div>

                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    plan.featured ? "text-white/80" : "text-[#09090b]/75"
                  }`}
                >
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t pt-6 text-[13px] leading-snug border-current/12">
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
                className={`mt-8 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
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

        {/* Monthly care retainer bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-[#09090b]/14 bg-white px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#09090b]/60">
              Optional Monthly Retainer
            </p>
            <p className="mt-1 text-sm font-medium text-[#09090b]">
              Care &amp; Growth Plan — <span className="font-bold">$350/mo</span> · Hosting checks, updates, SEO tweaks &amp; priority edits within 24h.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectPlan("Care & Growth Retainer", "$1k – $2.5k")}
            className="shrink-0 cursor-pointer rounded-full border border-[#09090b]/25 px-5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#09090b] transition hover:bg-[#09090b] hover:text-white"
          >
            Add Retainer →
          </button>
        </div>
      </div>
    </section>
  );
}

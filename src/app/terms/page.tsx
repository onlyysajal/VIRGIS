import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CEO, SITE_COMPANY_NAME, SITE_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for web design and development engagements with ${SITE_COMPANY_NAME}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#f6f6f3] text-[#09090b]">
      <header className="flex items-center justify-between border-b border-[#09090b]/12 px-5 py-5 sm:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em]"
        >
          <img
            src="/images/virgis-mark.png"
            alt={SITE_COMPANY_NAME}
            className="h-7 w-7 rounded-md object-cover ring-1 ring-black/15"
          />
          <span>{SITE_COMPANY_NAME}</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#09090b]/20 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition hover:bg-[#09090b] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Home
        </Link>
      </header>

      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-10 sm:py-24">
        <h1 className="font-display text-5xl sm:text-6xl font-black uppercase tracking-tight">
          Terms of Service
        </h1>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#09090b]/60">
          Effective Date: December 2026 · {SITE_COMPANY_NAME} · CEO: {SITE_CEO}
        </p>

        <div className="mt-10 space-y-8 text-sm sm:text-base leading-relaxed text-[#09090b]/80">
          <section>
            <h2 className="font-display text-2xl font-bold uppercase text-[#09090b]">
              1. Scope &amp; Deliverables
            </h2>
            <p className="mt-2">
              Every project starts with a written scope summarizing pages, features, timelines,
              revision rounds, and pricing in INR (₹) or agreed currency before work begins. Extra
              features outside the approved scope are quoted separately.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold uppercase text-[#09090b]">
              2. Payments &amp; Milestones
            </h2>
            <p className="mt-2">
              Standard payment terms are 50% upfront to reserve a build slot and 50% upon final
              preview approval prior to domain connection and full source code handover.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold uppercase text-[#09090b]">
              3. Code &amp; Domain Ownership
            </h2>
            <p className="mt-2">
              Upon full payment, 100% of the custom source code, assets, and purchased domain
              belong to the client. All packages are priced <strong>+ Domain</strong> — custom{" "}
              <code>.in</code> / <code>.com</code> domain registration and annual renewals are
              billed separately at actual registrar cost (or you may connect an existing domain).
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold uppercase text-[#09090b]">
              4. Confidentiality &amp; Contact
            </h2>
            <p className="mt-2">
              {SITE_COMPANY_NAME} treats all client business information, credentials, and product
              ideas as confidential and is happy to sign an NDA upon request. Questions may be sent
              to{" "}
              <a href={`mailto:${SITE_EMAIL}`} className="font-semibold underline">
                {SITE_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}

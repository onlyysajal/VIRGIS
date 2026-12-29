import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { SITE_CEO, SITE_COMPANY_NAME, SITE_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy and data protection practices for ${SITE_COMPANY_NAME}.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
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
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-800">
          <ShieldCheck className="h-3.5 w-3.5" />
          Data Protection &amp; Privacy
        </div>
        <h1 className="mt-4 font-display text-5xl sm:text-6xl font-black uppercase tracking-tight">
          Privacy Policy
        </h1>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#09090b]/60">
          Effective Date: December 2026 · {SITE_COMPANY_NAME}
        </p>

        <div className="mt-10 space-y-8 text-sm sm:text-base leading-relaxed text-[#09090b]/80">
          <section>
            <h2 className="font-display text-2xl font-bold uppercase text-[#09090b]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a project inquiry on {SITE_COMPANY_NAME}, we collect only the details
              you voluntarily provide: your name, email address, optional company name, selected
              service package, estimated budget, and project description.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold uppercase text-[#09090b]">
              2. How We Use Your Data
            </h2>
            <p className="mt-2">
              We use your information strictly to review your project request, respond with a quote
              or timeline, and communicate during active engagements. We{" "}
              <strong>never sell, rent, or trade</strong> your personal information to third
              parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold uppercase text-[#09090b]">
              3. Security Controls
            </h2>
            <p className="mt-2">
              Our platform enforces HTTPS/SSL encryption (HSTS), Content Security Policy (CSP),
              anti-XSS/CSRF protections, server-side input sanitization, automated bot filtering,
              and rate-limited API endpoints. Admin access to inquiry records requires authenticated
              bearer tokens.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold uppercase text-[#09090b]">
              4. Your Rights &amp; Contact
            </h2>
            <p className="mt-2">
              You may request access, correction, or deletion of your submitted inquiry data at any
              time by contacting CEO {SITE_CEO} and the {SITE_COMPANY_NAME} team at{" "}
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

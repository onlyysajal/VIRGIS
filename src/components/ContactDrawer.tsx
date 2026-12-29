"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Lock, Mail, Send, X } from "lucide-react";

interface ContactDrawerProps {
  open: boolean;
  initialService?: string;
  initialBudget?: string;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  "Web Design & UI/UX",
  "Three.js & WebGL 3D",
  "Full-Stack Next.js & Node.js",
  "Brand Sites & Redesigns",
  "Dashboards & Web Apps",
  "Care & Growth Retainer",
];

const BUDGET_OPTIONS = ["₹4k – ₹8k", "₹8k – ₹20k", "₹20k – ₹40k", "₹40k+"];

export default function ContactDrawer({
  open,
  initialService,
  initialBudget,
  onClose,
}: ContactDrawerProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(initialService || SERVICE_OPTIONS[1]);
  const [budget, setBudget] = useState(initialBudget || BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // invisible honeypot anti-bot field
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    id: string;
    message: string;
    directMailto?: string;
    needsManualSend?: boolean;
  } | null>(null);

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (initialBudget) setBudget(initialBudget);
  }, [initialBudget]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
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
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, service, budget, message, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please check your entries.");
      } else {
        const delivered =
          Boolean(data.delivery?.emailed) ||
          Boolean(data.delivery?.webhookSent) ||
          Boolean(data.delivery?.savedToFile);
        setReceipt({
          id: data.inquiry.id,
          message: data.message,
          directMailto: data.directMailto,
          needsManualSend: !delivered,
        });
        setName("");
        setEmail("");
        setCompany("");
        setMessage("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[90] flex justify-end overflow-hidden bg-black/65 backdrop-blur-sm overscroll-none"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Start a project with VIRGIS"
    >
      <div
        data-lenis-prevent
        className="flex h-full w-full max-w-lg flex-col overflow-y-auto overscroll-contain bg-[#f6f6f3] p-5 sm:p-8 text-[#09090b] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[#09090b]/14 pb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#09090b]/60">
              VIRGIS PVT LTD // 24h Response
            </p>
            <h2 className="mt-1 font-display text-4xl font-black uppercase leading-none tracking-tight">
              LET&apos;S BUILD
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact drawer"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#09090b]/20 text-[#09090b] transition hover:bg-[#09090b] hover:text-[#f6f6f3]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {receipt ? (
          <div className="my-auto py-12">
            <CheckCircle2 className="h-12 w-12 text-[#09090b]" />
            <h3 className="mt-5 font-display text-3xl font-black uppercase leading-tight">
              BRIEF RECEIVED
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#09090b]/80">{receipt.message}</p>
            <div className="mt-6 border border-[#09090b]/15 bg-white p-4 font-mono text-xs text-[#09090b]/75">
              Reference ID: <span className="font-semibold text-[#09090b]">{receipt.id}</span>
            </div>
            {receipt.needsManualSend && receipt.directMailto && (
              <a
                href={receipt.directMailto}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#09090b]/25 bg-white px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#09090b] transition hover:bg-[#09090b] hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                Also Send via Email App
              </a>
            )}
            <div className="mt-8">
              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  onClose();
                }}
                className="cursor-pointer rounded-full bg-[#09090b] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition hover:opacity-85"
              >
                Back to Studio
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 flex flex-1 flex-col gap-3.5">
            {/* Hidden anti-bot honeypot field */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              aria-hidden="true"
              className="hidden"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#09090b]/65">
                  Name *
                </span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1.5 w-full border border-[#09090b]/20 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#09090b]"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#09090b]/65">
                  Email *
                </span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-1.5 w-full border border-[#09090b]/20 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#09090b]"
                />
              </label>
            </div>

            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#09090b]/65">
                Company / Brand
              </span>
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Optional"
                className="mt-1.5 w-full border border-[#09090b]/20 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#09090b]"
              />
            </label>

            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#09090b]/65">
                Service / Package
              </span>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1.5 w-full border border-[#09090b]/20 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#09090b]"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#09090b]/65">
                Estimated Budget
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {BUDGET_OPTIONS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`cursor-pointer border px-2 py-2 font-mono text-[10px] uppercase tracking-[0.04em] transition ${
                      budget === b
                        ? "border-[#09090b] bg-[#09090b] text-white"
                        : "border-[#09090b]/18 bg-white text-[#09090b]/80 hover:border-[#09090b]/50"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#09090b]/65">
                Project Brief *
              </span>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what you're building, target launch date, and goals…"
                className="mt-1.5 w-full resize-none border border-[#09090b]/20 bg-white px-3.5 py-2 text-sm outline-none transition focus:border-[#09090b]"
              />
            </label>

            {error && (
              <div className="border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-auto inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#09090b] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#27272a] disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending Brief…
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  Send Project Brief
                </>
              )}
            </button>
            <p className="flex items-center justify-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#09090b]/55">
              <Lock className="h-3 w-3 text-emerald-600" />
              Encrypted &amp; rate-limited · Zero spam
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

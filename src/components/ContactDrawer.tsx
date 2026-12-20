"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Send, X } from "lucide-react";

interface ContactDrawerProps {
  open: boolean;
  initialService?: string;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  "Web Design & UI/UX",
  "Three.js & WebGL 3D",
  "Full-Stack Next.js & Node.js",
  "Brand Sites & Redesigns",
  "Dashboards & Web Apps",
];

const BUDGET_OPTIONS = ["$5k – $10k", "$10k – $25k", "$25k – $50k", "$50k+"];

export default function ContactDrawer({
  open,
  initialService,
  onClose,
}: ContactDrawerProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(initialService || SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ id: string; message: string } | null>(null);

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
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
        body: JSON.stringify({ name, email, company, service, budget, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please check your entries.");
      } else {
        setReceipt({ id: data.inquiry.id, message: data.message });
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
      className="fixed inset-0 z-[90] flex justify-end bg-black/65 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Start a project with VIRGIS"
    >
      <div
        className="flex h-full w-full max-w-lg flex-col overflow-y-auto bg-[#f0efec] p-6 sm:p-10 text-[#0a0a0a] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[#0a0a0a]/12 pb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#0a0a0a]/55">
              VIRGIS // Node.js Intake API
            </p>
            <h2 className="mt-1 font-display text-4xl font-black uppercase leading-none tracking-tight">
              LET&apos;S BUILD
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact drawer"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#0a0a0a]/20 text-[#0a0a0a] transition hover:bg-[#0a0a0a] hover:text-[#f0efec]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {receipt ? (
          <div className="my-auto py-12">
            <CheckCircle2 className="h-12 w-12 text-[#0a0a0a]" />
            <h3 className="mt-5 font-display text-3xl font-black uppercase leading-tight">
              BRIEF RECEIVED
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#0a0a0a]/75">{receipt.message}</p>
            <div className="mt-6 border border-[#0a0a0a]/15 bg-white/60 p-4 font-mono text-xs text-[#0a0a0a]/70">
              Reference ID: <span className="font-semibold text-[#0a0a0a]">{receipt.id}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setReceipt(null);
                onClose();
              }}
              className="mt-8 cursor-pointer rounded-full bg-[#0a0a0a] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#f0efec] transition hover:opacity-85"
            >
              Back to Studio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 flex flex-1 flex-col gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">
                  Name *
                </span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1.5 w-full border border-[#0a0a0a]/20 bg-white/70 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0a0a0a]"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">
                  Email *
                </span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-1.5 w-full border border-[#0a0a0a]/20 bg-white/70 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0a0a0a]"
                />
              </label>
            </div>

            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">
                Company / Brand
              </span>
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Optional"
                className="mt-1.5 w-full border border-[#0a0a0a]/20 bg-white/70 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0a0a0a]"
              />
            </label>

            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">
                Service
              </span>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1.5 w-full border border-[#0a0a0a]/20 bg-white/70 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0a0a0a]"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">
                Estimated Budget
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {BUDGET_OPTIONS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`cursor-pointer border px-2 py-2 font-mono text-[10px] uppercase tracking-[0.06em] transition ${
                      budget === b
                        ? "border-[#0a0a0a] bg-[#0a0a0a] text-[#f0efec]"
                        : "border-[#0a0a0a]/15 bg-white/50 text-[#0a0a0a]/75 hover:border-[#0a0a0a]/45"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/60">
                Project Brief *
              </span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your vision, timeline, and goals…"
                className="mt-1.5 w-full resize-none border border-[#0a0a0a]/20 bg-white/70 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#0a0a0a]"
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
              className="mt-auto inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0a0a0a] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f0efec] transition hover:bg-[#222222] disabled:opacity-60"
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
          </form>
        )}
      </div>
    </div>
  );
}

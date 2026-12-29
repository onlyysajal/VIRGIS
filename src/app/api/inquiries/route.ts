import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { createInquiry, getInquiries } from "@/lib/store";
import { SITE_COMPANY_NAME, SITE_EMAIL, SITE_NAME } from "@/lib/site";
import {
  checkRateLimit,
  escapeHtml,
  getClientIp,
  isAllowedOrigin,
  neutralizeMentions,
  sanitizeText,
  verifyAdminToken,
} from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const MAX_BODY_BYTES = 16_384; // 16 KB hard limit

interface DeliveryResult {
  savedToFile: boolean;
  emailed: boolean;
  webhookSent: boolean;
}

async function sendResendEmail(payload: {
  id: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || SITE_EMAIL;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || `${SITE_COMPANY_NAME} Leads <onboarding@resend.dev>`;

  const safeId = escapeHtml(payload.id);
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeCompany = escapeHtml(payload.company || "—");
  const safeService = escapeHtml(payload.service);
  const safeBudget = escapeHtml(payload.budget);
  const safeMessage = escapeHtml(payload.message);

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#f6f6f3;color:#09090b;">
      <h2 style="margin:0 0 12px;text-transform:uppercase;letter-spacing:0.04em;">New Client Lead — ${escapeHtml(SITE_COMPANY_NAME)}</h2>
      <p style="margin:0 0 20px;color:#52525b;font-size:13px;">Reference: <strong>${safeId}</strong></p>
      <table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e4e4e7;">
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;font-weight:600;">Name</td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${safeName}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;font-weight:600;">Email</td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${safeEmail}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;font-weight:600;">Company</td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${safeCompany}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;font-weight:600;">Service / Tier</td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${safeService}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;font-weight:600;">Budget</td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${safeBudget}</td></tr>
      </table>
      <div style="margin-top:16px;padding:16px;background:#fff;border:1px solid #e4e4e7;white-space:pre-wrap;line-height:1.6;">${safeMessage}</div>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: payload.email,
        subject: `[${SITE_NAME} Lead] ${payload.name} — ${payload.service} (${payload.budget})`,
        html,
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("Resend email delivery error:", err);
    return false;
  }
}

async function sendWebhook(payload: {
  id: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}): Promise<boolean> {
  const url = process.env.INQUIRY_WEBHOOK_URL?.trim();
  if (!url) return false;

  const isDiscord = url.includes("discord.com/api/webhooks");
  const cleanName = neutralizeMentions(payload.name);
  const cleanEmail = neutralizeMentions(payload.email);
  const cleanCompany = neutralizeMentions(payload.company || "—");
  const cleanService = neutralizeMentions(payload.service);
  const cleanBudget = neutralizeMentions(payload.budget);
  const cleanMessage = neutralizeMentions(payload.message.slice(0, 1024));

  const body = isDiscord
    ? {
        allowed_mentions: { parse: [] },
        content: `🚨 **New ${SITE_COMPANY_NAME} Client Lead** — \`${payload.id}\``,
        embeds: [
          {
            title: `${cleanService} (${cleanBudget})`,
            color: 0xc8ff00,
            fields: [
              { name: "Name", value: cleanName, inline: true },
              { name: "Email", value: cleanEmail, inline: true },
              { name: "Company", value: cleanCompany, inline: true },
              { name: "Package / Service", value: cleanService, inline: true },
              { name: "Budget", value: cleanBudget, inline: true },
              { name: "Project Brief", value: cleanMessage, inline: false },
            ],
            footer: { text: `${SITE_COMPANY_NAME} Lead Intake • Ref ${payload.id}` },
            timestamp: new Date().toISOString(),
          },
        ],
      }
    : {
        text: `New ${SITE_COMPANY_NAME} Lead [${payload.id}]: ${cleanName} <${cleanEmail}> | ${cleanService} | ${cleanBudget}\n${cleanMessage}`,
        lead: payload,
      };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return res.ok;
  } catch (err) {
    console.error("Webhook delivery error:", err);
    return false;
  }
}

export async function GET(request: Request) {
  // Never expose client inquiry data publicly — require ADMIN_API_TOKEN Bearer auth
  if (!verifyAdminToken(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const inquiries = await getInquiries();
    return NextResponse.json({
      count: inquiries.length,
      inquiries,
    });
  } catch (err) {
    console.error("GET /api/inquiries error:", err);
    return NextResponse.json({ error: "Unable to read inquiries" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    // 1. CSRF / Origin check
    if (!isAllowedOrigin(request)) {
      return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
    }

    // 2. Enforce JSON content type & payload size ceiling
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json({ error: "Invalid content type." }, { status: 415 });
    }

    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request payload too large." }, { status: 413 });
    }

    // 3. Per-IP sliding-window rate limiting
    const ip = getClientIp(request);
    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes and try again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request payload too large." }, { status: 413 });
    }

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: "Malformed JSON request." }, { status: 400 });
    }

    // 4. Hidden honeypot bot trap — silently accept without dispatching alerts
    const honeypot = typeof body.website === "string" ? body.website.trim() : "";
    if (honeypot.length > 0) {
      return NextResponse.json(
        {
          ok: true,
          inquiry: {
            id: `inq_${crypto.randomBytes(4).toString("hex")}`,
            name: "Received",
            service: "General",
            budget: "—",
            createdAt: new Date().toISOString(),
          },
          delivery: { savedToFile: false, emailed: false, webhookSent: false },
          message: `Thanks — your brief landed at ${SITE_COMPANY_NAME}. We respond within 24 hours.`,
        },
        { status: 201 }
      );
    }

    const name = typeof body.name === "string" ? sanitizeText(body.name, 100) : "";
    const email = typeof body.email === "string" ? sanitizeText(body.email, 160).toLowerCase() : "";
    const company = typeof body.company === "string" ? sanitizeText(body.company, 120) : "";
    const service =
      typeof body.service === "string"
        ? sanitizeText(body.service, 100) || "Web Design & UI/UX"
        : "Web Design & UI/UX";
    const budget =
      typeof body.budget === "string"
        ? sanitizeText(body.budget, 60) || "₹8k – ₹20k"
        : "₹8k – ₹20k";
    const message = typeof body.message === "string" ? sanitizeText(body.message, 2500) : "";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name (2–100 characters)." },
        { status: 400 }
      );
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please share a brief note about your project (10–2500 characters)." },
        { status: 400 }
      );
    }

    const fallbackId = `inq_${crypto.randomBytes(6).toString("hex")}`;
    const delivery: DeliveryResult = {
      savedToFile: false,
      emailed: false,
      webhookSent: false,
    };

    let inquiryId = fallbackId;
    let createdAt = new Date().toISOString();

    try {
      const record = await createInquiry({
        name,
        email,
        company,
        service,
        budget,
        message,
      });
      inquiryId = record.id;
      createdAt = record.createdAt;
      delivery.savedToFile = true;
    } catch (fsErr) {
      console.warn("Skipping local JSON write on serverless filesystem:", (fsErr as Error)?.message);
    }

    const payload = { id: inquiryId, name, email, company, service, budget, message };

    const [emailed, webhookSent] = await Promise.all([
      sendResendEmail(payload),
      sendWebhook(payload),
    ]);
    delivery.emailed = emailed;
    delivery.webhookSent = webhookSent;

    const mailtoSubject = encodeURIComponent(`[${SITE_COMPANY_NAME}] Project Inquiry — ${service}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company || "N/A"}\nPackage: ${service}\nBudget: ${budget}\nRef: ${inquiryId}\n\n${message}`
    );
    const directMailto = `mailto:${SITE_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

    return NextResponse.json(
      {
        ok: true,
        inquiry: {
          id: inquiryId,
          name,
          service,
          budget,
          createdAt,
        },
        delivery,
        directMailto,
        message: `Thanks — your brief landed at ${SITE_COMPANY_NAME}. CEO ${process.env.NEXT_PUBLIC_CEO_NAME?.trim() || "Sajal Srivastava"} & team respond within 24 hours.`,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/inquiries error:", err);
    return NextResponse.json(
      { error: "Could not submit your inquiry. Please try again." },
      { status: 500 }
    );
  }
}

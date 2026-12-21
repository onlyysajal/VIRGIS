import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { createInquiry, getInquiries } from "@/lib/store";
import { SITE_EMAIL, SITE_NAME } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || `${SITE_NAME} Leads <onboarding@resend.dev>`;

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#f6f6f3;color:#09090b;">
      <h2 style="margin:0 0 12px;text-transform:uppercase;letter-spacing:0.04em;">New Client Lead — ${SITE_NAME}</h2>
      <p style="margin:0 0 20px;color:#52525b;font-size:13px;">Reference: <strong>${payload.id}</strong></p>
      <table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e4e4e7;">
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;font-weight:600;">Name</td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${payload.name}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;font-weight:600;">Email</td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${payload.email}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;font-weight:600;">Company</td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${payload.company || "—"}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;font-weight:600;">Service / Tier</td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${payload.service}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #eee;font-weight:600;">Budget</td><td style="padding:10px 14px;border-bottom:1px solid #eee;">${payload.budget}</td></tr>
      </table>
      <div style="margin-top:16px;padding:16px;background:#fff;border:1px solid #e4e4e7;white-space:pre-wrap;line-height:1.6;">${payload.message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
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
  const body = isDiscord
    ? {
        content: `🚨 **New ${SITE_NAME} Client Lead** — \`${payload.id}\``,
        embeds: [
          {
            title: `${payload.service} (${payload.budget})`,
            color: 0xc8ff00,
            fields: [
              { name: "Name", value: payload.name, inline: true },
              { name: "Email", value: payload.email, inline: true },
              { name: "Company", value: payload.company || "—", inline: true },
              { name: "Package / Service", value: payload.service, inline: true },
              { name: "Budget", value: payload.budget, inline: true },
              { name: "Project Brief", value: payload.message.slice(0, 1024), inline: false },
            ],
            footer: { text: `${SITE_NAME} Lead Intake • Ref ${payload.id}` },
            timestamp: new Date().toISOString(),
          },
        ],
      }
    : {
        text: `New ${SITE_NAME} Lead [${payload.id}]: ${payload.name} <${payload.email}> | ${payload.service} | ${payload.budget}\n${payload.message}`,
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

export async function GET() {
  try {
    const inquiries = await getInquiries();
    return NextResponse.json({
      count: inquiries.length,
      recent: inquiries.slice(0, 10).map((item) => ({
        id: item.id,
        service: item.service,
        budget: item.budget,
        createdAt: item.createdAt,
        status: item.status,
      })),
    });
  } catch (err) {
    console.error("GET /api/inquiries error:", err);
    return NextResponse.json({ count: 0, recent: [] });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const service = typeof body.service === "string" ? body.service.trim() : "Web Design & UI/UX";
    const budget = typeof body.budget === "string" ? body.budget.trim() : "₹8k – ₹20k";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json({ error: "Please enter your name (2–100 characters)." }, { status: 400 });
    }
    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (message.length < 10 || message.length > 2500) {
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

    // Local JSON persistence (gracefully skipped on read-only serverless filesystems like Vercel)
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

    const mailtoSubject = encodeURIComponent(`[${SITE_NAME}] Project Inquiry — ${service}`);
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
        message: "Thanks — your brief landed at VIRGIS. We respond within 24 hours.",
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

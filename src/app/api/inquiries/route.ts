import { NextResponse } from "next/server";
import { createInquiry, getInquiries } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    return NextResponse.json({ error: "Failed to read inquiries" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const service = typeof body.service === "string" ? body.service.trim() : "Web Design & UI/UX";
    const budget = typeof body.budget === "string" ? body.budget.trim() : "$10k – $25k";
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

    const record = await createInquiry({
      name,
      email,
      company,
      service,
      budget,
      message,
    });

    return NextResponse.json(
      {
        ok: true,
        inquiry: {
          id: record.id,
          name: record.name,
          service: record.service,
          budget: record.budget,
          createdAt: record.createdAt,
        },
        message: "Thanks — your brief landed at VIRGIS. We respond within 24 hours.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/inquiries error:", err);
    return NextResponse.json({ error: "Could not submit your inquiry. Please try again." }, { status: 500 });
  }
}

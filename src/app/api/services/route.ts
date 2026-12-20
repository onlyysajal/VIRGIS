import { NextResponse } from "next/server";
import { getServices } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const services = await getServices();
    return NextResponse.json({
      count: services.length,
      services,
    });
  } catch (err) {
    console.error("GET /api/services error:", err);
    return NextResponse.json({ error: "Failed to load services" }, { status: 500 });
  }
}

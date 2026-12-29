import { NextResponse } from "next/server";
import { SITE_COMPANY_NAME } from "@/lib/site";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    company: SITE_COMPANY_NAME,
    timestamp: new Date().toISOString(),
  });
}

import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    studio: "VIRGIS",
    runtime: `node ${process.version}`,
    timestamp: new Date().toISOString(),
  });
}

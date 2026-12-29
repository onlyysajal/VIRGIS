import { NextResponse } from "next/server";
import { getProjects, getProjectBySlug } from "@/lib/store";
import { isValidSlug } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");

    if (slug !== null) {
      if (!isValidSlug(slug)) {
        return NextResponse.json({ error: "Invalid project identifier" }, { status: 400 });
      }
      const project = await getProjectBySlug(slug);
      if (!project) {
        return NextResponse.json({ error: "Project not found" }, { status: 404 });
      }
      return NextResponse.json({ project });
    }

    const projects = await getProjects();
    return NextResponse.json({
      count: projects.length,
      projects,
    });
  } catch (err) {
    console.error("GET /api/projects error:", err);
    return NextResponse.json({ error: "Failed to load projects" }, { status: 500 });
  }
}

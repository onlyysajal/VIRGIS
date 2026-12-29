import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProjectBySlug, getProjects } from "@/lib/store";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  const title = `${project.title} — ${project.subtitle}`;
  const description = `${project.summary} Designed and engineered by ${SITE_NAME}.`;
  const ogImage = project.image || "/images/virgis-logo.jpg";

  return {
    title,
    description,
    keywords: [SITE_NAME, project.title, project.category, ...project.stack],
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${title} | ${SITE_NAME}`,
      description,
      url: `${SITE_URL}/projects/${project.slug}`,
      images: [{ url: ogImage, alt: `${project.title} by ${SITE_NAME}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = await getProjects();
  const related = allProjects.filter((p) => p.slug !== project.slug).slice(0, 3);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/#work` },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${SITE_URL}/projects/${project.slug}`,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#070709] text-[#f6f6f3]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <header className="flex items-center justify-between border-b border-white/10 px-5 py-5 sm:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-white transition hover:opacity-75"
        >
          <img
            src="/images/virgis-mark.png"
            alt="VIRGIS Logo"
            className="h-7 w-7 rounded-md object-cover ring-1 ring-white/20"
          />
          <span>
            VIRGIS<span className="align-super text-[8px]">®</span>
          </span>
        </Link>

        <Link
          href="/#work"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85 transition hover:bg-white hover:text-black"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Studio
        </Link>
      </header>

      <article className="mx-auto max-w-5xl px-5 py-16 sm:px-10 sm:py-24">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-white/65">
          <span>CASE {project.index}</span>
          <span>/</span>
          <span>{project.client}</span>
          <span>/</span>
          <span>{project.year}</span>
        </div>

        <h1 className="mt-4 font-display text-[clamp(3rem,9vw,6.8rem)] font-black uppercase leading-[0.88] tracking-tight text-white">
          {project.title}
        </h1>
        <p className="mt-3 text-lg sm:text-xl text-white/75">{project.subtitle}</p>

        <div
          className="relative mt-10 aspect-[16/9] w-full overflow-hidden border border-white/12"
          style={{ backgroundColor: project.bgTone }}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} — ${project.subtitle} by VIRGIS`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center"
              style={{
                background: `radial-gradient(circle at 60% 40%, ${project.accent}55, ${project.bgTone} 70%)`,
              }}
            >
              <span className="font-display text-[clamp(5rem,14vw,12rem)] font-black uppercase text-white/15">
                {project.index}
              </span>
            </div>
          )}
        </div>

        <div className="mt-10 grid grid-cols-3 gap-6 border-y border-white/12 py-8">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <div className="font-display text-3xl sm:text-5xl font-black text-white">
                {m.value}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-3xl text-lg sm:text-xl leading-relaxed text-white/85">
          {project.summary}
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <section className="border border-white/12 bg-white/[0.03] p-6">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/60">
              The Challenge
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">{project.challenge}</p>
          </section>
          <section className="border border-white/12 bg-white/[0.03] p-6">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/60">
              The Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">{project.solution}</p>
          </section>
        </div>

        <div className="mt-10">
          <h2 className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white/60">
            Technology Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-white/18 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/85"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/65">
            Want a flagship build like this from VIRGIS PVT LTD?
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black transition hover:bg-[#c8ff00]"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {related.length > 0 && (
          <section className="mt-20 border-t border-white/12 pt-12">
            <h2 className="mb-6 font-mono text-[10px] uppercase tracking-[0.24em] text-white/60">
              More VIRGIS Work
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group border border-white/12 bg-white/[0.02] p-5 transition hover:border-white/40"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                    {item.index} · {item.category}
                  </div>
                  <div className="mt-2 font-display text-2xl font-bold uppercase text-white group-hover:text-[#c8ff00]">
                    {item.title}
                  </div>
                  <div className="mt-1 text-xs text-white/70">{item.subtitle}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}

import { getProjects, getServices } from "@/lib/store";
import VirgisExperience from "@/components/VirgisExperience";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [projects, services] = await Promise.all([getProjects(), getServices()]);

  return <VirgisExperience projects={projects} services={services} />;
}

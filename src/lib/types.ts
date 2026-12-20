export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  client: string;
  year: string;
  category: string;
  accent: string;
  bgTone: string;
  image?: string;
  theme: "anatomy" | "velox" | "atelier" | "monolith" | "luka" | "nexus";
  metrics: ProjectMetric[];
  stack: string[];
  summary: string;
  challenge: string;
  solution: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  accent: string;
  theme: "editorial" | "webgl" | "fullstack" | "rebrand" | "dashboard";
}

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  company?: string;
  service: string;
  budget: string;
  message: string;
  createdAt: string;
  status: "new" | "reviewed";
}

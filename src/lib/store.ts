import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import type { InquiryRecord, ProjectItem, ServiceItem } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const PROJECTS_FILE = path.join(DATA_DIR, "projects.json");
const SERVICES_FILE = path.join(DATA_DIR, "services.json");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch (err: unknown) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") {
      return fallback;
    }
    throw err;
  }
}

async function writeJsonAtomic<T>(filePath: string, data: T): Promise<void> {
  await ensureDataDir();
  const tempPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(data, null, 2) + "\n", "utf8");
  await fs.rename(tempPath, filePath);
}

export async function getProjects(): Promise<ProjectItem[]> {
  return readJsonFile<ProjectItem[]>(PROJECTS_FILE, []);
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug || p.id === slug) ?? null;
}

export async function getServices(): Promise<ServiceItem[]> {
  return readJsonFile<ServiceItem[]>(SERVICES_FILE, []);
}

export async function getInquiries(): Promise<InquiryRecord[]> {
  return readJsonFile<InquiryRecord[]>(INQUIRIES_FILE, []);
}

export interface CreateInquiryInput {
  name: string;
  email: string;
  company?: string;
  service: string;
  budget: string;
  message: string;
}

export async function createInquiry(input: CreateInquiryInput): Promise<InquiryRecord> {
  const existing = await getInquiries();
  const record: InquiryRecord = {
    id: `inq_${crypto.randomBytes(6).toString("hex")}`,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    company: input.company?.trim() || "",
    service: input.service.trim(),
    budget: input.budget.trim(),
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
    status: "new",
  };
  await writeJsonAtomic(INQUIRIES_FILE, [record, ...existing]);
  return record;
}

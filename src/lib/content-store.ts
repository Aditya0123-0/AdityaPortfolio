import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import { initialSnapshot } from "../data/site";
import {
  createEnquiry as createEnquiryService,
  deleteBlogPost as deleteBlogPostService,
  deleteProject as deleteProjectService,
  upsertBlogPost as upsertBlogPostService,
  upsertProject as upsertProjectService,
  upsertSettings as upsertSettingsService,
  upsertTestimonial as upsertTestimonialService,
  updateEnquiryStatus as updateEnquiryStatusService
} from "./firebase-architecture";
import type { BlogInput, ContentSnapshot, LeadInput, ProjectInput, TestimonialInput } from "../types/content";

const STORAGE_KEY = "aditya-wadkar-portfolio-content-v1";

function clone<T>(value: T) {
  return JSON.parse(JSON.stringify(value)) as T;
}

function readLocalSnapshot(): ContentSnapshot {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return clone(initialSnapshot);

  try {
    const parsed = JSON.parse(raw) as Partial<ContentSnapshot>;
    return {
      ...clone(initialSnapshot),
      ...parsed,
      settings: { ...clone(initialSnapshot.settings), ...(parsed.settings ?? {}) },
      services: parsed.services ?? clone(initialSnapshot.services),
      timeline: parsed.timeline ?? clone(initialSnapshot.timeline),
      projects: parsed.projects ?? clone(initialSnapshot.projects),
      blogs: parsed.blogs ?? clone(initialSnapshot.blogs),
      testimonials: parsed.testimonials ?? clone(initialSnapshot.testimonials),
      pricing: parsed.pricing ?? clone(initialSnapshot.pricing),
      faqs: parsed.faqs ?? clone(initialSnapshot.faqs),
      leads: parsed.leads ?? clone(initialSnapshot.leads)
    };
  } catch {
    return clone(initialSnapshot);
  }
}

function writeLocalSnapshot(snapshot: ContentSnapshot) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
}

async function loadFirestoreSnapshot(): Promise<ContentSnapshot> {
  if (!db) return clone(initialSnapshot);

  const loadCollection = async <T>(name: string) => {
    const snapshot = await getDocs(collection(db, name));
    return snapshot.docs.map((item: any) => ({ id: item.id, ...item.data() })) as T[];
  };

  const settingsDoc = await getDoc(doc(db, "settings", "site"));

  return {
    services: clone(initialSnapshot.services),
    timeline: clone(initialSnapshot.timeline),
    projects: await loadCollection("projects"),
    blogs: await loadCollection("blog_posts"),
    testimonials: await loadCollection("testimonials"),
    pricing: clone(initialSnapshot.pricing),
    faqs: clone(initialSnapshot.faqs),
    leads: await loadCollection("enquiries"),
    settings: settingsDoc.exists()
      ? ({ ...clone(initialSnapshot.settings), ...(settingsDoc.data() as Record<string, unknown>) } as ContentSnapshot["settings"])
      : clone(initialSnapshot.settings)
  };
}

function localUpsert<T extends { id?: string; createdAt?: string }>(
  key: keyof Pick<ContentSnapshot, "projects" | "blogs" | "testimonials" | "leads">,
  item: T
) {
  const snapshot = readLocalSnapshot();
  const now = new Date().toISOString();
  const withMeta = { ...item, id: item.id ?? crypto.randomUUID(), createdAt: item.createdAt ?? now } as T & {
    id: string;
    createdAt: string;
  };

  const mutableSnapshot = snapshot as any;
  const current = mutableSnapshot[key] as Array<T & { id: string }>;
  const index = current.findIndex((entry) => entry.id === withMeta.id);
  if (index >= 0) {
    current[index] = { ...current[index], ...withMeta } as T & { id: string };
  } else {
    current.unshift(withMeta);
  }
  mutableSnapshot[key] = current;
  writeLocalSnapshot(snapshot);
  return withMeta.id;
}

function localDelete(key: keyof Pick<ContentSnapshot, "projects" | "blogs" | "testimonials" | "leads">, id: string) {
  const snapshot = readLocalSnapshot();
  const mutableSnapshot = snapshot as any;
  mutableSnapshot[key] = (mutableSnapshot[key] as Array<{ id: string }>).filter((item) => item.id !== id);
  writeLocalSnapshot(snapshot);
}

export const contentStore = {
  async loadSnapshot(): Promise<ContentSnapshot> {
    if (!isFirebaseConfigured || !db || typeof window === "undefined") {
      const fallback = typeof window === "undefined" ? clone(initialSnapshot) : readLocalSnapshot();
      if (typeof window !== "undefined") {
        writeLocalSnapshot(fallback);
      }
      return fallback;
    }

    const snapshot = await loadFirestoreSnapshot();
    if (typeof window !== "undefined") {
      writeLocalSnapshot(snapshot);
    }
    return snapshot;
  },

  async saveLead(input: LeadInput) {
    const payload = {
      ...input,
      source: input.source ?? "website",
      status: "new" as const,
      createdAt: new Date().toISOString()
    };

    if (!isFirebaseConfigured || !db) {
      const id = localUpsert("leads", payload);
      return { id };
    }

    const result = await createEnquiryService(input);
    if (!result.ok) {
      throw new Error(result.error ?? "Unable to save enquiry");
    }
    return { id: result.data?.id ?? "" };
  },

  async upsertProject(input: ProjectInput) {
    const id = input.id ?? crypto.randomUUID();
    const payload = { ...input, id, updatedAt: new Date().toISOString() };

    if (!isFirebaseConfigured || !db) {
      localUpsert("projects", payload);
      return { id };
    }

    const result = await upsertProjectService(input);
    if (!result.ok) {
      throw new Error(result.error ?? "Unable to save project");
    }
    return { id: result.data?.id ?? id };
  },

  async deleteProject(id: string) {
    if (!isFirebaseConfigured || !db) {
      localDelete("projects", id);
      return;
    }

    const result = await deleteProjectService(id);
    if (!result.ok) {
      throw new Error(result.error ?? "Unable to delete project");
    }
  },

  async upsertBlog(input: BlogInput) {
    const id = input.id ?? crypto.randomUUID();
    const payload = { ...input, id, updatedAt: new Date().toISOString() };

    if (!isFirebaseConfigured || !db) {
      localUpsert("blogs", payload);
      return { id };
    }

    const result = await upsertBlogPostService(input);
    if (!result.ok) {
      throw new Error(result.error ?? "Unable to save blog post");
    }
    return { id: result.data?.id ?? id };
  },

  async deleteBlog(id: string) {
    if (!isFirebaseConfigured || !db) {
      localDelete("blogs", id);
      return;
    }

    const result = await deleteBlogPostService(id);
    if (!result.ok) {
      throw new Error(result.error ?? "Unable to delete blog post");
    }
  },

  async upsertTestimonial(input: TestimonialInput) {
    const id = input.id ?? crypto.randomUUID();
    const payload = { ...input, id, updatedAt: new Date().toISOString() };

    if (!isFirebaseConfigured || !db) {
      localUpsert("testimonials", payload);
      return { id };
    }

    const result = await upsertTestimonialService(input);
    if (!result.ok) {
      throw new Error(result.error ?? "Unable to save testimonial");
    }
    return { id: result.data?.id ?? id };
  },

  async deleteTestimonial(id: string) {
    if (!isFirebaseConfigured || !db) {
      localDelete("testimonials", id);
      return;
    }

    const result = await deleteTestimonialService(id);
    if (!result.ok) {
      throw new Error(result.error ?? "Unable to delete testimonial");
    }
  },

  async updateSettings(settings: ContentSnapshot["settings"]) {
    if (!isFirebaseConfigured || !db) {
      const snapshot = readLocalSnapshot();
      snapshot.settings = settings;
      writeLocalSnapshot(snapshot);
      return;
    }

    const result = await upsertSettingsService(settings);
    if (!result.ok) {
      throw new Error(result.error ?? "Unable to update settings");
    }
  },

  async updateLeadStatus(id: string, status: ContentSnapshot["leads"][number]["status"]) {
    if (!isFirebaseConfigured || !db) {
      const snapshot = readLocalSnapshot();
      snapshot.leads = snapshot.leads.map((lead) => (lead.id === id ? { ...lead, status } : lead));
      writeLocalSnapshot(snapshot);
      return;
    }

    const result = await updateEnquiryStatusService(id, status);
    if (!result.ok) {
      throw new Error(result.error ?? "Unable to update enquiry status");
    }
  }
};

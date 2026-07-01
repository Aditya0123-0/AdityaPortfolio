import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { contentStore } from "../lib/content-store";
import type {
  BlogInput,
  ContentSnapshot,
  LeadInput,
  ProjectInput,
  TestimonialInput
} from "../types/content";

interface ContentContextValue {
  content: ContentSnapshot | null;
  loading: boolean;
  refresh: () => Promise<void>;
  saveLead: (lead: LeadInput) => Promise<void>;
  saveProject: (project: ProjectInput) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  saveBlog: (blog: BlogInput) => Promise<void>;
  deleteBlog: (id: string) => Promise<void>;
  saveTestimonial: (testimonial: TestimonialInput) => Promise<void>;
  deleteTestimonial: (id: string) => Promise<void>;
  updateSettings: (settings: ContentSnapshot["settings"]) => Promise<void>;
  updateLeadStatus: (id: string, status: ContentSnapshot["leads"][number]["status"]) => Promise<void>;
}

const ContentContext = createContext<ContentContextValue | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ContentSnapshot | null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    setLoading(true);
    const snapshot = await contentStore.loadSnapshot();
    setContent(snapshot);
    setLoading(false);
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function saveLead(lead: LeadInput) {
    await contentStore.saveLead(lead);
    await refresh();
  }

  async function saveProject(project: ProjectInput) {
    await contentStore.upsertProject(project);
    await refresh();
  }

  async function deleteProject(id: string) {
    await contentStore.deleteProject(id);
    await refresh();
  }

  async function saveBlog(blog: BlogInput) {
    await contentStore.upsertBlog(blog);
    await refresh();
  }

  async function deleteBlog(id: string) {
    await contentStore.deleteBlog(id);
    await refresh();
  }

  async function saveTestimonial(testimonial: TestimonialInput) {
    await contentStore.upsertTestimonial(testimonial);
    await refresh();
  }

  async function deleteTestimonial(id: string) {
    await contentStore.deleteTestimonial(id);
    await refresh();
  }

  async function updateSettings(settings: ContentSnapshot["settings"]) {
    await contentStore.updateSettings(settings);
    await refresh();
  }

  async function updateLeadStatus(id: string, status: ContentSnapshot["leads"][number]["status"]) {
    await contentStore.updateLeadStatus(id, status);
    await refresh();
  }

  return (
    <ContentContext.Provider
      value={{
        content,
        loading,
        refresh,
        saveLead,
        saveProject,
        deleteProject,
        saveBlog,
        deleteBlog,
        saveTestimonial,
        deleteTestimonial,
        updateSettings,
        updateLeadStatus
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent must be used within ContentProvider");
  }
  return context;
}

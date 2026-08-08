import { addDoc, collection, deleteDoc, doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "./firebase";
import type { BlogInput, LeadInput, ProjectInput, SiteSettings, TestimonialInput } from "../types/content";

interface OperationResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

async function safeExecute<T>(operation: () => Promise<T>): Promise<OperationResult<T>> {
  try {
    return { ok: true, data: await operation() };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "An unexpected error occurred."
    };
  }
}

export async function createEnquiry(input: LeadInput): Promise<OperationResult<{ id: string }>> {
  if (!db) {
    return { ok: false, error: "Firestore is not configured." };
  }

  return safeExecute(async () => {
    const entry = await addDoc(collection(db, "enquiries"), {
      ...input,
      status: "new",
      createdAt: new Date().toISOString()
    });
    return { id: entry.id };
  });
}

export async function upsertProject(input: ProjectInput): Promise<OperationResult<{ id: string }>> {
  if (!db) {
    return { ok: false, error: "Firestore is not configured." };
  }

  const id = input.id ?? crypto.randomUUID();
  return safeExecute(async () => {
    await setDoc(doc(db, "projects", id), {
      ...input,
      id,
      updatedAt: new Date().toISOString()
    });
    return { id };
  });
}

export async function deleteProject(id: string): Promise<OperationResult<null>> {
  if (!db) {
    return { ok: false, error: "Firestore is not configured." };
  }

  return safeExecute(async () => {
    await deleteDoc(doc(db, "projects", id));
    return null;
  });
}

export async function upsertBlogPost(input: BlogInput): Promise<OperationResult<{ id: string }>> {
  if (!db) {
    return { ok: false, error: "Firestore is not configured." };
  }

  const id = input.id ?? crypto.randomUUID();
  return safeExecute(async () => {
    await setDoc(doc(db, "blog_posts", id), {
      ...input,
      id,
      updatedAt: new Date().toISOString()
    });
    return { id };
  });
}

export async function deleteBlogPost(id: string): Promise<OperationResult<null>> {
  if (!db) {
    return { ok: false, error: "Firestore is not configured." };
  }

  return safeExecute(async () => {
    await deleteDoc(doc(db, "blog_posts", id));
    return null;
  });
}

export async function upsertTestimonial(input: TestimonialInput): Promise<OperationResult<{ id: string }>> {
  if (!db) {
    return { ok: false, error: "Firestore is not configured." };
  }

  const id = input.id ?? crypto.randomUUID();
  return safeExecute(async () => {
    await setDoc(doc(db, "testimonials", id), {
      ...input,
      id,
      updatedAt: new Date().toISOString()
    });
    return { id };
  });
}

export async function deleteTestimonial(id: string): Promise<OperationResult<null>> {
  if (!db) {
    return { ok: false, error: "Firestore is not configured." };
  }

  return safeExecute(async () => {
    await deleteDoc(doc(db, "testimonials", id));
    return null;
  });
}

export async function upsertSettings(settings: SiteSettings): Promise<OperationResult<null>> {
  if (!db) {
    return { ok: false, error: "Firestore is not configured." };
  }

  return safeExecute(async () => {
    await setDoc(doc(db, "settings", "site"), settings, { merge: true });
    return null;
  });
}

export async function updateEnquiryStatus(id: string, status: string): Promise<OperationResult<null>> {
  if (!db) {
    return { ok: false, error: "Firestore is not configured." };
  }

  return safeExecute(async () => {
    await updateDoc(doc(db, "enquiries", id), { status });
    return null;
  });
}

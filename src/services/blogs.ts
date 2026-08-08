import { collection, getDocs, orderBy, query as queryBuilder, type QueryDocumentSnapshot, type DocumentData } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../lib/firebase";
import { initialSnapshot } from "../data/site";
import type { BlogPost } from "../types/content";

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!isFirebaseConfigured || !db) {
    return [...initialSnapshot.blogs];
  }

  const snapshot = await getDocs(queryBuilder(collection(db, "blog_posts"), orderBy("publishedAt", "desc")));
  return snapshot.docs.map((doc: QueryDocumentSnapshot<DocumentData>) => ({ id: doc.id, ...doc.data() } as BlogPost));
}

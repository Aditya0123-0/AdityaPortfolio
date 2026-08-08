import { useCallback, useEffect, useMemo, useState } from "react";
import { collection, getDocs, orderBy, query as queryBuilder, type QueryDocumentSnapshot, type DocumentData } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../lib/firebase";
import { initialSnapshot } from "../data/site";
import type { Project } from "../types/content";
import { useContent } from "../context/ContentContext";

function sortProjects(projects: Project[]) {
  return [...projects].sort((a, b) => (a.year < b.year ? 1 : -1));
}

async function fetchPortfolioProjectsFromFirestore(): Promise<Project[]> {
  if (!isFirebaseConfigured || !db) {
    return sortProjects(initialSnapshot.projects);
  }

  const snapshot = await getDocs(queryBuilder(collection(db, "projects"), orderBy("year", "desc")));
  return snapshot.docs.map((post: QueryDocumentSnapshot<DocumentData>) => ({ id: post.id, ...post.data() } as Project));
}

export function usePortfolio() {
  const { content } = useContent();
  const [projects, setProjects] = useState<Project[]>(content?.projects ?? initialSnapshot.projects);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  useEffect(() => {
    if (content?.projects?.length) {
      setProjects(sortProjects(content.projects));
      setLoading(false);
    }
  }, [content?.projects]);

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      try {
        const fetched = await fetchPortfolioProjectsFromFirestore();
        if (mounted) {
          setProjects(sortProjects(fetched));
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void load();
    return () => {
      mounted = false;
    };
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(projects.map((project) => project.category))).sort(),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = activeCategory === "all" || project.category === activeCategory;
      const matchesFeatured = !featuredOnly || project.featured;
      const matchesQuery =
        !normalizedQuery ||
        [project.title, project.summary, project.category, project.client]
          .some((value) => value.toLowerCase().includes(normalizedQuery));
      return matchesCategory && matchesFeatured && matchesQuery;
    });
  }, [projects, activeCategory, featuredOnly, query]);

  const featuredProjects = useMemo(
    () => projects.filter((project) => project.featured).slice(0, 3),
    [projects]
  );

  const getProjectBySlug = useCallback(
    (slug: string) => projects.find((project) => project.slug === slug) ?? null,
    [projects]
  );

  return {
    projects,
    filteredProjects,
    featuredProjects,
    categories,
    activeCategory,
    query,
    featuredOnly,
    loading,
    setActiveCategory,
    setQuery,
    setFeaturedOnly,
    getProjectBySlug
  };
}

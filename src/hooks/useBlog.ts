import { useCallback, useEffect, useMemo, useState } from "react";
import { collection, getDocs, orderBy, query as queryBuilder, type QueryDocumentSnapshot, type DocumentData } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../lib/firebase";
import { initialSnapshot } from "../data/site";
import type { BlogPost } from "../types/content";
import { useContent } from "../context/ContentContext";

function sortPosts(posts: BlogPost[]) {
  return [...posts].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

async function fetchBlogPostsFromFirestore(): Promise<BlogPost[]> {
  if (!isFirebaseConfigured || !db) {
    return sortPosts(initialSnapshot.blogs as BlogPost[]);
  }

  const snapshot = await getDocs(queryBuilder(collection(db, "blog_posts"), orderBy("publishedAt", "desc")));
  return snapshot.docs.map((item: QueryDocumentSnapshot<DocumentData>) => ({ id: item.id, ...item.data() } as BlogPost));
}

export function useBlog() {
  const { content } = useContent();
  const [posts, setPosts] = useState<BlogPost[]>(content?.blogs ?? initialSnapshot.blogs);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeTag, setActiveTag] = useState("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (content?.blogs?.length) {
      setPosts(sortPosts(content.blogs));
      setLoading(false);
    }
  }, [content?.blogs]);

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      try {
        const fetchedPosts = await fetchBlogPostsFromFirestore();
        if (mounted) {
          setPosts(sortPosts(fetchedPosts));
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setError("Unable to load blog posts.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      mounted = false;
    };
  }, []);

  const publishedPosts = useMemo(
    () => posts.filter((post) => post.status === "published"),
    [posts]
  );

  const categories = useMemo(
    () => Array.from(new Set(publishedPosts.map((post) => post.category))).sort(),
    [publishedPosts]
  );

  const tags = useMemo(
    () => Array.from(new Set(publishedPosts.flatMap((post) => post.tags))).sort(),
    [publishedPosts]
  );

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return publishedPosts.filter((post) => {
      const matchesCategory = activeCategory === "all" || post.category === activeCategory;
      const matchesTag = activeTag === "all" || post.tags.includes(activeTag);
      const matchesQuery =
        !normalizedQuery ||
        [post.title, post.excerpt, post.category, post.author, post.content]
          .some((value) => value.toLowerCase().includes(normalizedQuery));

      return matchesCategory && matchesTag && matchesQuery;
    });
  }, [publishedPosts, activeCategory, activeTag, query]);

  const featuredPosts = useMemo(
    () => publishedPosts.filter((post) => post.featured).slice(0, 3),
    [publishedPosts]
  );

  const getPostBySlug = useCallback(
    (slug: string) => publishedPosts.find((post) => post.slug === slug) ?? null,
    [publishedPosts]
  );

  const getRelatedPosts = useCallback(
    (current: BlogPost) => {
      const candidates = publishedPosts.filter((post) => post.id !== current.id);
      const byTag = candidates.filter((post) => post.tags.some((tag) => current.tags.includes(tag)));
      const ordered = [...new Set(byTag.concat(candidates.filter((post) => post.category === current.category)))]
        .slice(0, 3);
      return ordered;
    },
    [publishedPosts]
  );

  return {
    posts: publishedPosts,
    filteredPosts,
    featuredPosts,
    categories,
    tags,
    activeCategory,
    activeTag,
    query,
    loading,
    error,
    setActiveCategory,
    setActiveTag,
    setQuery,
    getPostBySlug,
    getRelatedPosts
  };
}

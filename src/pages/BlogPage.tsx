import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import { Badge, Container, Input, Reveal, SectionTitle } from "../components/ui";
import { BlogCard } from "../components/cards";
import { Seo } from "../components/seo/Seo";

export function BlogPage() {
  const { content } = useContent();
  const data = content ?? initialSnapshot;
  const categories = ["All", ...new Set(data.blogs.map((post) => post.category))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const posts = useMemo(() => {
    return data.blogs.filter((post) => {
      const matchesCategory = activeCategory === "All" || post.category === activeCategory;
      const haystack = [post.title, post.excerpt, post.tags.join(" ")].join(" ").toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [activeCategory, data.blogs, query]);

  return (
    <>
      <Seo title="Blog" description="Articles about React, Firebase, freelancing, SEO, and business websites." />
      <section>
        <Container className="py-16 lg:py-24">
          <div className="max-w-4xl space-y-6">
            <Badge>Blog</Badge>
            <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">Ideas, implementation notes, and client-ready technical thinking.</h1>
            <p className="max-w-3xl text-lg leading-8 text-text-secondary">
              The blog helps the site rank, proves technical depth, and gives prospects a reason to trust the way the work is approached.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    activeCategory === category
                      ? "border-brand-400/40 bg-brand-500/15 text-white"
                      : "border-white/10 bg-white/5 text-text-secondary hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="relative max-w-sm">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
              <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles" className="pl-10" />
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {posts.map((post) => (
              <Reveal key={post.id}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

import { Badge, Container, SectionTitle } from "../components/ui";
import { Seo } from "../components/seo/Seo";
import { useBlog } from "../hooks/useBlog";
import { BlogFilters } from "../components/blog/BlogFilters";
import { BlogGrid } from "../components/blog/BlogGrid";
import { BlogCard } from "../components/cards";
import { Reveal } from "../components/ui";

export function BlogPage() {
  const { filteredPosts, featuredPosts, categories, tags, activeCategory, query, activeTag, loading, setActiveCategory, setQuery, setActiveTag } = useBlog();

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

          <BlogFilters
            categories={categories}
            tags={tags}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            activeTag={activeTag}
            onTagChange={setActiveTag}
            query={query}
            onQueryChange={setQuery}
          />

          {loading ? (
            <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center text-text-secondary">
              Loading blog posts...
            </div>
          ) : (
            <BlogGrid posts={filteredPosts} />
          )}
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <SectionTitle eyebrow="Featured articles" title="A curated starting point for readers who want the clearest signal first." description="These articles represent the most practical and useful pieces of thinking in the library." />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredPosts.map((post, index) => (
              <Reveal key={post.id} delay={index * 0.04}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

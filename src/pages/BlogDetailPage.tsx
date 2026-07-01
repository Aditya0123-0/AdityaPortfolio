import { useParams, Link } from "react-router-dom";
import { CalendarDays, Clock3, ArrowLeft, Tag } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import { Badge, Button, Card, Container, SectionTitle } from "../components/ui";
import { BlogCard, ContentBody } from "../components/cards";
import { formatDate } from "../lib/utils";
import { Seo } from "../components/seo/Seo";

export function BlogDetailPage() {
  const { slug } = useParams();
  const { content } = useContent();
  const data = content ?? initialSnapshot;
  const post = data.blogs.find((item) => item.slug === slug) ?? data.blogs[0];
  const related = data.blogs.filter((item) => item.id !== post.id).slice(0, 3);

  if (!post) return null;

  return (
    <>
      <Seo title={post.title} description={post.seoDescription} image={post.coverImage} type="article" />
      <section>
        <Container className="py-10 lg:py-14">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-text-secondary transition hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to blog
          </Link>
        </Container>
        <Container className="grid gap-10 pb-16 lg:grid-cols-[1fr,0.38fr] lg:pb-24">
          <div className="space-y-6">
            <Badge>{post.category}</Badge>
            <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">{post.title}</h1>
            <p className="max-w-3xl text-lg leading-8 text-text-secondary">{post.excerpt}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-brand-400" />
                {formatDate(post.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 className="h-4 w-4 text-brand-400" />
                {post.readingTime}
              </span>
              <span className="inline-flex items-center gap-2">
                <Tag className="h-4 w-4 text-brand-400" />
                {post.author}
              </span>
            </div>
          </div>

          <Card className="overflow-hidden p-0">
            <img src={post.coverImage} alt={post.title} className="h-full w-full object-cover" />
          </Card>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="grid gap-10 py-16 lg:grid-cols-[1fr,0.4fr] lg:py-20">
          <article className="max-w-3xl">
            <ContentBody content={post.content} />
          </article>

          <aside className="space-y-5">
            <Card>
              <SectionTitle eyebrow="Tags" title="Topics covered" />
              <div className="mt-5 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </Card>
            <Card>
              <SectionTitle eyebrow="Next step" title="Need this kind of build?" />
              <p className="mt-4 text-sm leading-7 text-text-secondary">
                The site architecture is ready for content-led growth, lead generation, and future product features.
              </p>
              <Button as="link" href="/contact" className="mt-5">
                Start a project
              </Button>
            </Card>
          </aside>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <SectionTitle eyebrow="Related posts" title="Keep reading." />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {related.map((item) => (
              <BlogCard key={item.id} post={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

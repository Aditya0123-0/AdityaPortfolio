import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Github } from "lucide-react";
import { usePortfolio } from "../hooks/usePortfolio";
import { Badge, Button, Card, Container, SectionTitle } from "../components/ui";
import { ProjectCard, StatCard } from "../components/cards";
import { Seo } from "../components/seo/Seo";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { projects, getProjectBySlug } = usePortfolio();
  const project = getProjectBySlug(slug ?? "") ?? projects[0] ?? null;

  const related = useMemo(() => {
    if (!project) return [];
    return projects.filter((item) => item.id !== project.id).slice(0, 3);
  }, [project, projects]);

  if (!project) return null;

  return (
    <>
      <Seo title={project.title} description={project.summary} image={project.imageUrl} type="article" />

      <section>
        <Container className="py-10 lg:py-14">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm text-text-secondary transition hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
        </Container>
        <Container className="grid gap-10 pb-16 lg:grid-cols-[1fr,0.42fr] lg:pb-24">
          <div className="space-y-6">
            <Badge>{project.category}</Badge>
            <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">{project.title}</h1>
            <p className="max-w-3xl text-lg leading-8 text-text-secondary">{project.description}</p>
            <div className="flex flex-wrap gap-3">
              <Button as="link" href={project.liveUrl} variant="primary">
                Live demo <ExternalLink className="h-4 w-4" />
              </Button>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-text-secondary transition hover:border-brand-400/40 hover:text-white"
              >
                <Github className="h-4 w-4" />
                Source code
              </a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.metrics.map((metric) => (
                <StatCard key={metric.label} label={metric.label} value={metric.value} />
              ))}
            </div>
          </div>

          <Card className="overflow-hidden p-0">
            <img src={project.imageUrl} alt={project.title} className="h-full w-full object-cover" />
          </Card>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="grid gap-8 py-16 lg:grid-cols-2 lg:py-20">
          <div className="space-y-4">
            <SectionTitle eyebrow="Challenge" title="What needed to change." />
            <p className="text-sm leading-7 text-text-secondary">{project.challenge}</p>
          </div>
          <div className="space-y-4">
            <SectionTitle eyebrow="Solution" title="How the build was structured." />
            <p className="text-sm leading-7 text-text-secondary">{project.solution}</p>
          </div>
        </Container>
      </section>

      <section>
        <Container className="grid gap-8 py-16 lg:grid-cols-[0.9fr,1.1fr] lg:py-20">
          <div className="space-y-5">
            <SectionTitle eyebrow="Results" title="Outcome signals." />
            <div className="space-y-3">
              {project.results.map((result) => (
                <div key={result} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
                  <p className="text-sm leading-7 text-text-secondary">{result}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <SectionTitle eyebrow="Case study" title="What made the build work." />
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
            <div className="rounded-2xl border border-brand-400/30 bg-brand-500/10 p-6">
              <p className="text-sm text-text-secondary">Need a similar build for your business?</p>
              <Button as="link" href="/contact" className="mt-5">
                Start a conversation
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle eyebrow="Related work" title="Other projects worth a look." />
            <Button as="link" href="/portfolio" variant="secondary">
              View all projects <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {related.map((item) => (
              <ProjectCard key={item.id} project={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

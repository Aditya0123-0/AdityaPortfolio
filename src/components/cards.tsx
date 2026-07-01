import { ArrowUpRight, Check, Star, ExternalLink, Github, Globe2, LayoutDashboard, LifeBuoy, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, Card, Button } from "./ui";
import { formatDate, splitIntoSections } from "../lib/utils";
import type { BlogPost, PricingTier, Project, ServiceItem, Testimonial, TimelineEntry } from "../types/content";

function getServiceIcon(iconName: string) {
  switch (iconName.toLowerCase()) {
    case "globe-2":
    case "globe":
      return <Globe2 className="h-4 w-4 text-brand-400" />;
    case "layout-dashboard":
      return <LayoutDashboard className="h-4 w-4 text-brand-400" />;
    case "life-buoy":
      return <LifeBuoy className="h-4 w-4 text-brand-400" />;
    default:
      return <HelpCircle className="h-4 w-4 text-brand-400" />;
  }
}

export function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <Card className="group h-full transition duration-300 hover:-translate-y-1 hover:border-brand-400/30 hover:bg-white/[0.08]">
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center justify-between">
          <Badge className="p-2 border-brand-400/20 bg-brand-500/10">
            {getServiceIcon(service.icon)}
          </Badge>
          <span className="text-xs uppercase tracking-[0.22em] text-text-secondary">Service</span>
        </div>
        <div className="space-y-3">
          <h3 className="font-display text-xl font-semibold">{service.title}</h3>
          <p className="text-sm leading-7 text-text-secondary">{service.description}</p>
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          {service.deliverables.map((item) => (
            <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-text-secondary">
              {item}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card className="h-full p-5">
      <p className="text-xs uppercase tracking-[0.22em] text-text-secondary">{label}</p>
      <p className="mt-3 font-display text-2xl font-semibold text-white">{value}</p>
    </Card>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="group overflow-hidden p-0 transition duration-300 hover:-translate-y-1 hover:border-brand-400/30">
      <div className="grid h-full grid-rows-[220px,1fr]">
        <div className="relative overflow-hidden">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
          <div className="absolute left-4 top-4 flex gap-2">
            <Badge>{project.category}</Badge>
            {project.featured ? <Badge>Featured</Badge> : null}
          </div>
        </div>
        <div className="flex flex-col gap-4 p-6">
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">{project.title}</h3>
                <p className="text-sm text-text-secondary">{project.client}</p>
              </div>
              <span className="text-xs text-text-secondary">{project.year}</span>
            </div>
            <p className="text-sm leading-7 text-text-secondary">{project.summary}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="rounded-full border border-white/10 px-3 py-1 text-xs text-text-secondary">
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-auto flex flex-wrap gap-3">
            <Button as="link" href={`/projects/${project.slug}`} variant="secondary">
              Case Study <ArrowUpRight className="h-4 w-4" />
            </Button>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm text-text-secondary transition hover:border-brand-400/40 hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Card className="group h-full overflow-hidden p-0 transition duration-300 hover:-translate-y-1 hover:border-brand-400/30">
      <Link to={`/blog/${post.slug}`} className="block h-full">
        <div className="grid h-full grid-rows-[200px,1fr]">
          <div className="overflow-hidden">
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col gap-4 p-6">
            <div className="flex items-center justify-between gap-3">
              <Badge>{post.category}</Badge>
              <span className="text-xs text-text-secondary">{post.readingTime}</span>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-xl font-semibold">{post.title}</h3>
              <p className="text-sm leading-7 text-text-secondary">{post.excerpt}</p>
            </div>
            <p className="mt-auto text-xs text-text-secondary">{formatDate(post.publishedAt)}</p>
          </div>
        </div>
      </Link>
    </Card>
  );
}

export function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <Card className={tier.popular ? "border-brand-400/40 bg-white/[0.08] shadow-glow" : ""}>
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-text-secondary">{tier.name}</p>
            <h3 className="mt-1 font-display text-3xl font-semibold">{tier.price}</h3>
          </div>
          {tier.popular ? <Badge>Popular</Badge> : null}
        </div>
        <p className="text-sm leading-7 text-text-secondary">{tier.description}</p>
        <ul className="space-y-3">
          {tier.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-sm text-text-secondary">
              <Check className="h-4 w-4 text-brand-400" />
              {feature}
            </li>
          ))}
        </ul>
        <Button as="link" href="/contact" className="w-full" variant={tier.popular ? "primary" : "secondary"}>
          {tier.ctaLabel}
        </Button>
      </div>
    </Card>
  );
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="h-full">
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center gap-4">
          <img
            src={testimonial.avatarUrl}
            alt={testimonial.name}
            className="h-14 w-14 rounded-2xl object-cover"
            loading="lazy"
          />
          <div>
            <h3 className="font-semibold text-white">{testimonial.name}</h3>
            <p className="text-sm text-text-secondary">
              {testimonial.role} · {testimonial.company}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-amber-400">
          {Array.from({ length: testimonial.rating }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <p className="text-sm leading-7 text-text-secondary">"{testimonial.message}"</p>
      </div>
    </Card>
  );
}

export function TimelineCard({ entry }: { entry: TimelineEntry }) {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-brand-400/70 to-transparent" />
      <div className="space-y-4 pl-6">
        <Badge>{entry.year}</Badge>
        <div>
          <h3 className="font-display text-xl font-semibold">{entry.title}</h3>
          <p className="text-sm text-brand-400">{entry.company}</p>
        </div>
        <p className="text-sm leading-7 text-text-secondary">{entry.summary}</p>
        <div className="flex flex-wrap gap-2">
          {entry.stack.map((stack) => (
            <span key={stack} className="rounded-full border border-white/10 px-3 py-1 text-xs text-text-secondary">
              {stack}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function FAQCard({ item }: { item: { question: string; answer: string } }) {
  return (
    <Card>
      <details>
        <summary className="cursor-pointer list-none font-medium text-white">
          <span>{item.question}</span>
        </summary>
        <p className="mt-4 text-sm leading-7 text-text-secondary">{item.answer}</p>
      </details>
    </Card>
  );
}

export function ContentBody({ content }: { content: string }) {
  const sections = splitIntoSections(content);
  return (
    <div className="space-y-8 text-text-secondary">
      {sections.map((section, index) => (
        <div key={`${section.heading ?? "section"}-${index}`} className="space-y-3">
          {section.heading ? <h3 className="font-display text-2xl font-semibold text-white">{section.heading}</h3> : null}
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8">
              {paragraph}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

import { ArrowRight, BriefcaseBusiness, Code2, Handshake, MessageCircleMore, Rocket, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import { Badge, Button, Container, Reveal, SectionTitle } from "../components/ui";
import {
  BlogCard,
  PricingCard,
  ProjectCard,
  ServiceCard,
  StatCard,
  TestimonialCard,
  TimelineCard
} from "../components/cards";
import { LeadForm } from "../components/forms";
import { Seo } from "../components/seo/Seo";
import { whatsappUrl } from "../lib/utils";

export function HomePage() {
  const { content } = useContent();
  const data = content ?? initialSnapshot;
  const settings = data.settings;
  const featuredProjects = data.projects.filter((project) => project.featured).slice(0, 3);
  const featuredPosts = data.blogs.filter((post) => post.featured).slice(0, 3);
  const featuredTestimonials = data.testimonials.filter((item) => item.approved).slice(0, 3);

  return (
    <>
      <Seo
        title="Portfolio & Freelance Agency"
        description={settings.siteDescription}
        image={settings.ogImageUrl}
      />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-backdrop opacity-40" />
        <Container className="relative grid gap-14 py-16 lg:grid-cols-[1.12fr,0.88fr] lg:py-24">
          <Reveal>
            <div className="space-y-8">
              <Badge>{settings.introBadge}</Badge>
              <div className="space-y-5">
                <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                  {settings.headline}
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-text-secondary">{settings.subheadline}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button as="link" href="/contact" variant="primary">
                  Get Free Consultation <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as="link" href="/portfolio" variant="secondary">
                  View Portfolio
                </Button>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <StatCard label="Enterprise background" value="Volvo Group" />
                <StatCard label="Core stack" value="React + Firebase" />
                <StatCard label="Conversion path" value="Form + WhatsApp" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-brand-500/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-900/80 shadow-glow">
                <img
                  src={settings.heroPortraitUrl}
                  alt="Aditya Wadkar professional portrait"
                  className="h-[520px] w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent" />
                <div className="absolute left-5 top-5 flex gap-2">
                  <Badge>Available now</Badge>
                  <Badge>Premium delivery</Badge>
                </div>
                <div className="absolute bottom-5 left-5 right-5 grid gap-3 sm:grid-cols-2">
                  <CardOverlay
                    icon={<Sparkles className="h-4 w-4" />}
                    title="Strategic build"
                    copy="Design, engineering, and SEO aligned from the start."
                  />
                  <CardOverlay
                    icon={<Handshake className="h-4 w-4" />}
                    title="Direct collaboration"
                    copy="Work directly with Aditya from discovery to launch."
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-14 lg:py-20">
          <div className="grid gap-3 md:grid-cols-4">
            {[
              { label: "Enterprise systems", value: "Build with confidence" },
              { label: "Freelance-ready", value: "Lead-focused design" },
              { label: "SEO-safe", value: "Metadata, schema, speed" },
              { label: "Content managed", value: "Firebase admin dashboard" }
            ].map((item) => (
              <CardOverlay key={item.label} icon={<Code2 className="h-4 w-4" />} title={item.label} copy={item.value} />
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="Why work with me"
            title="An engineering-first partner for businesses that need more than a landing page."
            description="The site is shaped to recruit both freelance clients and teams who want someone who understands performance, structure, and trust."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {data.services.map((service) => (
              <Reveal key={service.id}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="Enterprise experience"
            title="The Volvo chapter built the habits that matter when production work gets serious."
            description="This section is intentionally trust-heavy: it signals operational discipline, collaboration, and the ability to work in structured environments."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {data.timeline.map((entry) => (
              <Reveal key={entry.id}>
                <TimelineCard entry={entry} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              eyebrow="Featured projects"
              title="A portfolio that shows range without losing the premium feel."
              description="Each case study is built to support trust, motion, live links, and dynamic content from the dashboard."
            />
            <Button as="link" href="/portfolio" variant="secondary">
              All projects <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <Reveal key={project.id}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="Pricing"
            title="Simple packages that make the next step easy."
            description="The pricing model is designed to feel consultative and transparent, with room for custom work when the brief needs it."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {data.pricing.map((tier) => (
              <Reveal key={tier.id}>
                <PricingCard tier={tier} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              eyebrow="Testimonials"
              title="Trust signals that sound like a real handoff, not marketing copy."
              description="The testimonial lane is intentionally short and strong, which works better than burying the visitor in noise."
            />
            <Button
              as="link"
              href={whatsappUrl(settings.whatsappNumber, settings.whatsappMessage)}
              variant="glass"
            >
              <MessageCircleMore className="h-4 w-4" />
              WhatsApp
            </Button>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredTestimonials.map((testimonial) => (
              <Reveal key={testimonial.id}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              eyebrow="Blog"
              title="Articles that show technical depth and business judgment."
              description="Publishing is part of the lead engine. Every article helps the site earn trust and a little more search surface."
            />
            <Button as="link" href="/blog" variant="secondary">
              Read more <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredPosts.map((post) => (
              <Reveal key={post.id}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.95fr,1.05fr]">
            <Reveal>
              <div className="space-y-6">
                <SectionTitle
                  eyebrow="Lead capture"
                  title="A contact section that makes the business conversation easy."
                  description="The contact form saves to Firestore, the WhatsApp route gives people a faster path, and the copy keeps the ask simple."
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <CardOverlay icon={<Rocket className="h-4 w-4" />} title="Fast response" copy="Direct communication and clear next steps." />
                  <CardOverlay icon={<BriefcaseBusiness className="h-4 w-4" />} title="Business focus" copy="Built for consultants, founders, and teams." />
                </div>
                <Button as="link" href="/contact" variant="primary">
                  Start a project <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <LeadForm source="home" />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

function CardOverlay({
  icon,
  title,
  copy
}: {
  icon: ReactNode;
  title: string;
  copy: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-900/85 p-4 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500/15 text-brand-400">{icon}</div>
        <div>
          <p className="font-medium text-white">{title}</p>
          <p className="text-sm text-text-secondary">{copy}</p>
        </div>
      </div>
    </div>
  );
}

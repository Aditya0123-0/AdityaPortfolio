import { ArrowRight, BriefcaseBusiness, Code2, Handshake, MessageCircleMore, Rocket, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import { Badge, Button, Container, Reveal, SectionTitle } from "../components/ui";
import { PricingCard, ProjectCard, ServiceCard, StatCard, TestimonialCard, TimelineCard } from "../components/cards";
import { LeadForm } from "../components/forms";
import { Seo } from "../components/seo/Seo";
import { whatsappUrl } from "../lib/utils";

export function HomePage() {
  const { content } = useContent();
  const data = content ?? initialSnapshot;
  const settings = data.settings;
  const featuredProjects = data.projects.filter((project) => project.featured).slice(0, 3);
  const featuredTestimonials = data.testimonials.filter((item) => item.approved).slice(0, 3);

  const whyWorkHighlights = [
    {
      icon: <ShieldCheck className="h-5 w-5" />,
      title: "Engineering-first delivery",
      copy: "Reliable architecture, clean handoffs, and thoughtful implementation from discovery to launch."
    },
    {
      icon: <Zap className="h-5 w-5" />,
      title: "Premium on every screen",
      copy: "Modern design systems with motion, clarity, and conversion-focused structure built in."
    },
    {
      icon: <Handshake className="h-5 w-5" />,
      title: "Direct collaboration",
      copy: "Work with a single point of contact who understands both product and business goals."
    }
  ];

  return (
    <>
      <Seo
        title="Portfolio & Freelance Agency"
        description={settings.siteDescription}
        image={settings.ogImageUrl}
      />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-backdrop opacity-45" />
        <Container className="relative grid gap-14 py-16 lg:grid-cols-[1.08fr,0.92fr] lg:py-24">
          <Reveal>
            <div className="space-y-8">
              <Badge variant="accent">{settings.introBadge}</Badge>
              <div className="space-y-5">
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl"
                >
                  {settings.headline}
                </motion.h1>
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
                <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                  <Badge variant="success">Available now</Badge>
                  <Badge variant="accent">Premium delivery</Badge>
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
            description="The work is shaped to feel strategic, refined, and highly practical for founders, agencies, and teams that care about outcomes."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {whyWorkHighlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="rounded-3xl border border-white/10 bg-ink-900/70 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-brand-400/30">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/15 text-brand-400">
                    {item.icon}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-text-secondary">{item.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              eyebrow="Services overview"
              title="Premium websites and web applications for modern brands."
              description="Every engagement is structured around trust, clarity, and a launch-ready experience that feels polished from the first scroll."
            />
            <Button as="link" href="/services" variant="secondary">
              Explore services <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {data.services.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="Volvo experience"
            title="The Volvo chapter built the habits that matter when production work gets serious."
            description="That background shapes a calm, structured way of building that works well for ambitious clients and demanding teams."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {data.timeline.map((entry, index) => (
              <Reveal key={entry.id} delay={index * 0.05}>
                <TimelineCard entry={entry} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              eyebrow="Featured projects"
              title="A portfolio that shows range without losing the premium feel."
              description="Each case study supports trust, motion, live links, and content-driven delivery without sacrificing elegance."
            />
            <Button as="link" href="/portfolio" variant="secondary">
              All projects <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.04}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="Pricing preview"
            title="Simple packages that make the next step feel clear and confident."
            description="The pricing structure is intentionally consultative, with room for custom scope when the brief needs more depth."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {data.pricing.map((tier, index) => (
              <Reveal key={tier.id} delay={index * 0.05}>
                <PricingCard tier={tier} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              eyebrow="Testimonials"
              title="Trust signals that sound like a real handoff, not marketing noise."
              description="A short, strong set of testimonials helps visitors feel the calm, clarity, and delivery standards behind the work."
            />
            <Button as="link" href={whatsappUrl(settings.whatsappNumber, settings.whatsappMessage)} variant="glass">
              <MessageCircleMore className="h-4 w-4" />
              WhatsApp
            </Button>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredTestimonials.map((testimonial, index) => (
              <Reveal key={testimonial.id} delay={index * 0.04}>
                <TestimonialCard testimonial={testimonial} />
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
                  eyebrow="Consultation CTA"
                  title="Start a conversation that leads to something polished, measurable, and worth shipping."
                  description="Use the form for a structured enquiry or jump straight into WhatsApp for a faster reply."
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

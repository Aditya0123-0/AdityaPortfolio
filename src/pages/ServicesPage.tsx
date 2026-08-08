import { ArrowRight, CheckCircle2, Compass, Layers3, MessageCircleMore, Rocket, Sparkles, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import { Badge, Button, Container, Reveal, SectionTitle } from "../components/ui";
import { FAQCard, ServiceCard } from "../components/cards";
import { Seo } from "../components/seo/Seo";

export function ServicesPage() {
  const { content } = useContent();
  const data = content ?? initialSnapshot;

  const processSteps = [
    {
      title: "Discovery",
      copy: "We define the business goal, audience, conversion path, and success metrics before any design decisions are made.",
      icon: <Compass className="h-5 w-5" />
    },
    {
      title: "Design",
      copy: "Information architecture, visual direction, and content structure are shaped into a premium experience that feels effortless.",
      icon: <Layers3 className="h-5 w-5" />
    },
    {
      title: "Build",
      copy: "The product is engineered with React, Firebase, SEO, and motion patterns that keep the experience fast and maintainable.",
      icon: <Workflow className="h-5 w-5" />
    },
    {
      title: "Launch",
      copy: "We polish performance, verify conversions, and hand over a site that is ready to grow with the business.",
      icon: <Rocket className="h-5 w-5" />
    }
  ];

  const outcomes = [
    "A stronger first impression for prospects and recruiters",
    "More qualified leads through forms and WhatsApp",
    "A content system that can grow with the business",
    "A codebase built for SEO, speed, and iteration"
  ];

  return (
    <>
      <Seo
        title="Services | Premium Websites and Web Applications"
        description="Explore premium website development, custom web applications, and support services built with React, Firebase, and a modern SaaS-inspired experience."
      />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-backdrop opacity-40" />
        <Container className="relative grid gap-12 py-16 lg:grid-cols-[1.05fr,0.95fr] lg:py-24">
          <Reveal>
            <div className="max-w-4xl space-y-7">
              <Badge variant="accent">Services</Badge>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="font-display text-4xl font-semibold text-white sm:text-5xl lg:text-6xl"
              >
                Premium digital services for founders, teams, and ambitious businesses.
              </motion.h1>
              <p className="max-w-3xl text-lg leading-8 text-text-secondary">
                Every engagement starts with the business outcome, then moves into information architecture, premium UI, and production engineering that feels calm, clear, and reliable.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button as="link" href="/contact" variant="primary">
                  Get consultation <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as="link" href="/pricing" variant="secondary">
                  View pricing
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="rounded-[2rem] border border-white/10 bg-ink-900/80 p-6 shadow-glow backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-500/15 text-brand-400">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-xl font-semibold text-white">What this includes</p>
                  <p className="text-sm text-text-secondary">A structured path from idea to launch.</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                {[
                  "Strategy-led design and messaging",
                  "Responsive UI with premium motion",
                  "SEO, analytics, and conversion routes",
                  "Admin workflows and content control"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text-secondary">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="Services grid"
            title="Focused services designed for modern brand and product experiences."
            description="Each service is positioned to support trust, performance, and a more confident next step for your audience."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {data.services.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="Development process"
            title="A structured workflow that keeps the work clear and calm."
            description="The process is intentionally simple so clients know what to expect and how decisions get made at each stage."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.04}>
                <div className="rounded-3xl border border-white/10 bg-ink-900/70 p-6 backdrop-blur-xl">
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-brand-500/15 text-brand-400">
                    {step.icon}
                  </div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-400">0{index + 1}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-text-secondary">{step.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[1fr,0.95fr]">
            <div className="space-y-5">
              <SectionTitle
                eyebrow="What clients get"
                title="Outcomes that make the investment feel tangible."
                description="The value of the engagement is measured in conversion confidence, clarity, and a product that is easy to maintain."
              />
              <div className="space-y-4">
                {outcomes.map((item) => (
                  <div key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
                    <p className="text-sm leading-7 text-text-secondary">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-brand-400/25 bg-brand-500/10 p-8 shadow-glow">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-400">Custom scope</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">Need something more tailored?</h3>
              <p className="mt-4 text-sm leading-7 text-text-secondary">
                Custom integrations, client portals, and special workflows can be scoped from the same foundation without losing speed or polish.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button as="link" href="/contact" variant="primary">
                  Talk about your project <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as="link" href="/pricing" variant="secondary">
                  See packages
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="FAQ"
            title="Clear answers before the first call."
            description="Common questions are answered in a way that keeps the conversation focused on the work that matters."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {data.faqs.map((item) => (
              <FAQCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <div className="rounded-[2rem] border border-white/10 bg-ink-900/80 p-8 shadow-glow lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-4">
                <Badge variant="accent">CTA</Badge>
                <SectionTitle
                  eyebrow="Ready to build"
                  title="Let’s create the kind of experience that makes the next conversation easier."
                  description="Whether you need a premium website, a full product experience, or a faster path to lead generation, the next step is simple."
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <Button as="link" href="/contact" variant="primary">
                  Start a project <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as="link" href={"https://wa.me/" + data.settings.whatsappNumber} variant="glass">
                  <MessageCircleMore className="h-4 w-4" />
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

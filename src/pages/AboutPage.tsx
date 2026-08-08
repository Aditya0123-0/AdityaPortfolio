import { ArrowRight, Award, BadgeCheck, Briefcase, Code2, Download, GraduationCap, MapPinned, Rocket, ShieldCheck, Sparkles } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import { Badge, Button, Card, Container, Reveal, SectionTitle } from "../components/ui";
import { Seo } from "../components/seo/Seo";

const journeyMilestones = [
  {
    year: "2024 - 2026",
    title: "Software Engineer",
    company: "Volvo Group",
    description: "Delivered production-grade systems with clear architecture, strong collaboration, and a disciplined engineering mindset."
  },
  {
    year: "2023 - Present",
    title: "Freelance Web Engineer",
    company: "Independent",
    description: "Built premium marketing sites and product experiences that balance design, speed, and client conversion goals."
  },
  {
    year: "2021 - 2023",
    title: "Product-focused Developer",
    company: "Cross-functional teams",
    description: "Bridged product thinking and implementation to ship polished digital products with measurable outcomes."
  }
];

const skillGroups = [
  {
    title: "Frontend craft",
    details: ["React", "TypeScript", "Vite", "Tailwind", "Framer Motion"],
    icon: Code2
  },
  {
    title: "Product delivery",
    details: ["SEO", "Analytics", "Performance", "Accessibility", "Conversion flows"],
    icon: Rocket
  },
  {
    title: "Content systems",
    details: ["Firebase", "Firestore", "Auth", "Storage", "Admin dashboards"],
    icon: Sparkles
  },
  {
    title: "Execution mindset",
    details: ["Wireframes", "Testing", "Iteration", "Documentation", "Stakeholder alignment"],
    icon: ShieldCheck
  }
];

const certifications = [
  {
    title: "Modern Web Development",
    issuer: "Practical engineering training",
    summary: "Focused on React, UI architecture, and shipping clean digital experiences."
  },
  {
    title: "Product & Delivery Excellence",
    issuer: "Cross-functional delivery practice",
    summary: "Built around quality, communication, and dependable execution under pressure."
  },
  {
    title: "Enterprise Engineering Habits",
    issuer: "Corporate software environment",
    summary: "Learned to design for maintainability, observability, and long-term reliability."
  }
];

export function AboutPage() {
  const { content } = useContent();
  const data = content ?? initialSnapshot;

  return (
    <>
      <Seo title="About" description="The story, experience, and engineering background behind Aditya Wadkar." />

      <section>
        <Container className="py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.05fr,0.95fr]">
            <div className="space-y-6">
              <Badge variant="accent">About</Badge>
              <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">I design digital experiences with enterprise discipline and freelance clarity.</h1>
              <p className="max-w-3xl text-lg leading-8 text-text-secondary">
                I combine the structure of large-scale engineering with the speed and empathy required to help growing businesses present themselves clearly online.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button as="link" href={data.settings.resumeUrl}>
                  Download resume <Download className="h-4 w-4" />
                </Button>
                <Button as="link" href="/contact" variant="secondary">
                  Contact me
                </Button>
              </div>
            </div>

            <Card className="space-y-5">
              <SectionTitle eyebrow="Profile" title="A few signals that matter." />
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["Location", data.settings.location, MapPinned],
                  ["Experience", "Enterprise + freelance", ShieldCheck],
                  ["Focus", "Modern web apps", Code2],
                  ["Recognition", "Former Volvo Group SWE", Award]
                ].map(([label, value, Icon]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-brand-400" />
                      <p className="text-xs uppercase tracking-[0.22em] text-text-secondary">{label}</p>
                    </div>
                    <p className="mt-3 text-sm text-white">{value as string}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="Career journey"
            title="A timeline of how the work evolved."
            description="The path has been shaped by product thinking, engineering reliability, and a strong bias toward clarity."
          />
          <div className="mt-10 space-y-6">
            {journeyMilestones.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="relative rounded-3xl border border-white/10 bg-ink-900/80 p-6 pl-14 shadow-lg backdrop-blur-xl">
                  <div className="absolute left-5 top-6 h-4 w-4 rounded-full border-2 border-brand-400 bg-brand-500/20" />
                  <div className="absolute left-6 top-10 h-full w-px bg-gradient-to-b from-brand-400/70 to-transparent" />
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <p className="text-sm font-medium text-brand-300">{item.year}</p>
                      <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm font-medium text-text-secondary">{item.company}</p>
                    </div>
                    <p className="max-w-2xl text-sm leading-7 text-text-secondary">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.95fr,1.05fr]">
            <Card variant="glass" className="space-y-5">
              <Badge variant="success" className="mb-2">
                Volvo experience
              </Badge>
              <SectionTitle
                eyebrow="Volvo Group"
                title="A strong foundation in enterprise software."
                description="The experience there sharpened how I think about reliability, maintainability, and team-based delivery."
              />
              <div className="space-y-4 text-sm leading-7 text-text-secondary">
                <div className="flex gap-3">
                  <Briefcase className="mt-1 h-4 w-4 shrink-0 text-brand-400" />
                  <p>Worked in a high-accountability environment where engineering quality and collaboration mattered as much as velocity.</p>
                </div>
                <div className="flex gap-3">
                  <Briefcase className="mt-1 h-4 w-4 shrink-0 text-brand-400" />
                  <p>Learned to build for long-term maintainability rather than short-term novelty, which now shapes how I approach client work.</p>
                </div>
                <div className="flex gap-3">
                  <Briefcase className="mt-1 h-4 w-4 shrink-0 text-brand-400" />
                  <p>Applied structured problem solving to systems that needed both resilience and clear communication across teams.</p>
                </div>
              </div>
            </Card>

            <Card className="space-y-6">
              <SectionTitle eyebrow="Technical skills" title="The toolkit behind the work." />
              <div className="space-y-5">
                {skillGroups.map((group, index) => {
                  const Icon = group.icon;
                  return (
                    <Reveal key={group.title} delay={index * 0.06}>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <div className="flex items-center gap-3">
                          <div className="rounded-full border border-brand-400/30 bg-brand-500/10 p-2 text-brand-300">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-white">{group.title}</h3>
                            <p className="mt-1 text-sm text-text-secondary">{group.details.join(" • ")}</p>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="Certifications"
            title="Proof of continued growth."
            description="The learning curve stays active because good product work is always refined by practice and feedback."
          />
          <div className="mt-10 space-y-5">
            {certifications.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="flex items-start gap-4 rounded-3xl border border-white/10 bg-ink-900/80 p-6 shadow-lg backdrop-blur-xl">
                  <div className="rounded-full border border-brand-400/30 bg-brand-500/10 p-2 text-brand-300">
                    <BadgeCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm font-medium text-brand-300">{item.issuer}</p>
                    <p className="mt-3 text-sm leading-7 text-text-secondary">{item.summary}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <Card variant="glass" className="border-brand-400/20 bg-gradient-to-br from-brand-500/10 via-ink-900/80 to-white/5">
            <div className="grid gap-8 lg:grid-cols-[1.05fr,0.95fr] lg:items-center">
              <div className="space-y-4">
                <Badge variant="warning">Mission statement</Badge>
                <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">Build products that feel premium, communicate clearly, and create momentum for the people behind them.</h2>
                <p className="max-w-2xl text-lg leading-8 text-text-secondary">
                  Every engagement is approached with careful thinking, modern tooling, and a focus on outcomes that matter to real users.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-ink-950/70 p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-full border border-brand-400/30 bg-brand-500/10 p-2 text-brand-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-medium uppercase tracking-[0.24em] text-text-secondary">Why this matters</p>
                </div>
                <ul className="mt-6 space-y-3 text-sm leading-7 text-text-secondary">
                  <li className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-400" />Design choices should support business goals, not just aesthetics.</li>
                  <li className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-400" />Technology should feel calm, credible, and effortless for the people using it.</li>
                  <li className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-brand-400" />The best websites and apps are the ones that make the next step obvious.</li>
                </ul>
              </div>
            </div>
          </Card>

          <div className="mt-10 flex flex-col gap-4 rounded-3xl border border-white/10 bg-ink-900/70 p-8 text-center shadow-lg backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-brand-300">Ready to build something meaningful?</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">Let’s turn your next idea into a polished digital experience.</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-3 sm:justify-end">
              <Button as="link" href="/contact">
                Start a conversation <ArrowRight className="h-4 w-4" />
              </Button>
              <Button as="link" href={data.settings.resumeUrl} variant="secondary">
                View resume
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

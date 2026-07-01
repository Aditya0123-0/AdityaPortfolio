import { Award, Code2, Download, GraduationCap, MapPinned, ShieldCheck } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import { Badge, Button, Card, Container, Reveal, SectionTitle } from "../components/ui";
import { TimelineCard } from "../components/cards";
import { Seo } from "../components/seo/Seo";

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
              <Badge>About</Badge>
              <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">A portfolio built from enterprise habits and freelance clarity.</h1>
              <p className="max-w-3xl text-lg leading-8 text-text-secondary">
                Aditya Wadkar combines corporate software discipline with the practical pressure of freelance delivery. The site is designed to show both sides at once.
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
            eyebrow="Career timeline"
            title="A short history of the work."
            description="This keeps the story compact and credible, which is usually more effective than over-explaining."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {data.timeline.map((entry) => (
              <TimelineCard key={entry.id} entry={entry} />
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="Skills"
            title="What the toolkit looks like."
            description="The combination here is what supports the agency positioning: frontend craft, Firebase-backed content, and a strong conversion mindset."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["Frontend", "React, Vite, Router, Framer Motion"],
              ["Backend", "Firestore, Auth, Storage"],
              ["Delivery", "Forms, SEO, CI/CD"],
              ["Quality", "Responsiveness, accessibility, performance"]
            ].map(([title, value]) => (
              <Reveal key={title}>
                <Card>
                  <p className="text-xs uppercase tracking-[0.22em] text-text-secondary">{title}</p>
                  <p className="mt-4 text-sm leading-7 text-text-secondary">{value}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

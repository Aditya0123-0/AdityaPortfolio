import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import { Badge, Button, Container, Reveal, SectionTitle } from "../components/ui";
import { FAQCard, ServiceCard, TimelineCard } from "../components/cards";
import { Seo } from "../components/seo/Seo";
import { Link } from "react-router-dom";

export function ServicesPage() {
  const { content } = useContent();
  const data = content ?? initialSnapshot;

  return (
    <>
      <Seo
        title="Services"
        description="Website development, custom web applications, and support services for premium business growth."
      />

      <section>
        <Container className="py-16 lg:py-24">
          <div className="max-w-4xl space-y-6">
            <Badge>Services</Badge>
            <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">Modern builds for businesses that care about trust and growth.</h1>
            <p className="max-w-3xl text-lg leading-8 text-text-secondary">
              Every engagement starts with the business outcome, then moves into information architecture, design systems, and production engineering.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button as="link" href="/contact">
                Get consultation <ArrowRight className="h-4 w-4" />
              </Button>
              <Button as="link" href="/pricing" variant="secondary">
                View pricing
              </Button>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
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
            eyebrow="Delivery process"
            title="A structure that keeps the work clear at every step."
            description="The process section makes the working style tangible so clients know what happens between the first call and launch."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-4">
            {[
              ["Discovery", "Problem framing, user intent, and business goals."],
              ["Design", "Information structure, UI direction, and content planning."],
              ["Build", "React, Firebase, forms, admin workflows, and SEO."],
              ["Launch", "Polish, performance checks, handoff, and support."]
            ].map(([title, copy]) => (
              <Reveal key={title}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <Badge>{title}</Badge>
                  <p className="mt-4 text-sm leading-7 text-text-secondary">{copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[1fr,0.9fr]">
            <div className="space-y-5">
              <SectionTitle
                eyebrow="Enterprise experience"
                title="The operating habits behind the work."
                description="This timeline is concise but important because it anchors the site in real engineering context."
              />
              <div className="grid gap-5">
                {data.timeline.map((entry) => (
                  <TimelineCard key={entry.id} entry={entry} />
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <SectionTitle
                eyebrow="What clients get"
                title="Outcomes that justify the investment."
                description="This list is written for business decision makers who want to know what changes after the site ships."
              />
              <div className="space-y-4">
                {[
                  "A stronger first impression for prospects and recruiters",
                  "More qualified leads through forms and WhatsApp",
                  "A content system that can grow with the business",
                  "A codebase built for SEO, speed, and iteration"
                ].map((item) => (
                  <div key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
                    <p className="text-sm leading-7 text-text-secondary">{item}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-brand-400/30 bg-brand-500/10 p-6">
                <p className="text-sm uppercase tracking-[0.22em] text-brand-400">Need a custom scope?</p>
                <p className="mt-3 text-sm leading-7 text-text-secondary">
                  Custom integrations, client portals, and special workflows can be scoped from the same foundation.
                </p>
                <Link className="mt-4 inline-block text-sm font-semibold text-white" to="/contact">
                  Talk about your project
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="FAQs"
            title="Clear answers before the first call."
            description="Answering the common objections early keeps the site helpful and reduces back-and-forth."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {data.faqs.map((item) => (
              <FAQCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

import { useMemo, useState } from "react";
import { ArrowRight, Check, CircleDollarSign, Sparkles } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import { Badge, Button, Card, Container, Reveal, SectionTitle } from "../components/ui";
import { PricingCard } from "../components/cards";
import { QuoteCalculator } from "../components/forms";
import { Seo } from "../components/seo/Seo";
import { formatCurrency } from "../lib/utils";

export function PricingPage() {
  const { content } = useContent();
  const data = content ?? initialSnapshot;
  const [showMonthlySupport, setShowMonthlySupport] = useState(false);

  const comparisonRows = useMemo(
    () => [
      ["Pages", "Up to 5", "Up to 10", "Custom"],
      ["CMS", "Basic", "Included", "Advanced"],
      ["SEO", "Setup", "Full", "Growth + analytics"],
      ["Support", "Email", "Priority", "Retainer"],
      ["Delivery speed", "2-3 weeks", "3-5 weeks", "Custom timeline"]
    ],
    []
  );

  return (
    <>
      <Seo title="Pricing" description="Transparent package options for websites, web applications, and ongoing support." />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-backdrop opacity-40" />
        <Container className="relative py-16 lg:py-24">
          <div className="max-w-4xl space-y-6">
            <Badge variant="accent">Pricing</Badge>
            <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">Simple packages, clear outcomes, and room for custom work.</h1>
            <p className="max-w-3xl text-lg leading-8 text-text-secondary">
              The tiers are intentionally easy to scan so the right conversation starts quickly instead of getting lost in complexity.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {data.pricing.map((tier, index) => (
              <Reveal key={tier.id} delay={index * 0.04}>
                <PricingCard tier={tier} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <SectionTitle
            eyebrow="Comparison table"
            title="A quick read on what changes between plans."
            description="The comparison helps prospects decide quickly without being overwhelmed by too much detail."
          />
          <div className="mt-10 overflow-hidden rounded-[2rem] border border-white/10 bg-ink-900/70">
            <div className="grid grid-cols-[1.2fr,1fr,1fr,1fr] border-b border-white/10 bg-white/5 text-sm text-text-secondary">
              <div className="px-4 py-4 font-semibold text-white">Feature</div>
              <div className="px-4 py-4">Basic</div>
              <div className="px-4 py-4">Standard</div>
              <div className="px-4 py-4">Premium</div>
            </div>
            {comparisonRows.map(([feature, basic, standard, premium]) => (
              <div key={feature} className="grid grid-cols-[1.2fr,1fr,1fr,1fr] border-b border-white/10 last:border-b-0">
                <div className="px-4 py-4 text-sm font-medium text-white">{feature}</div>
                <div className="px-4 py-4 text-sm text-text-secondary">{basic}</div>
                <div className="px-4 py-4 text-sm text-text-secondary">{standard}</div>
                <div className="px-4 py-4 text-sm text-text-secondary">{premium}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="grid gap-8 py-16 lg:grid-cols-[0.95fr,1.05fr] lg:py-24">
          <div className="space-y-5">
            <SectionTitle
              eyebrow="Quote calculator"
              title="A fast way to estimate the scope."
              description="This gives prospects a useful starting point without forcing a sales call too early."
            />
            <QuoteCalculator />
          </div>

          <div className="space-y-6">
            <SectionTitle eyebrow="Add-ons" title="Common extras that can be added to any scope." />
            <div className="grid gap-4">
              {[
                "Extra landing pages and campaigns",
                "Monthly maintenance and support",
                "Lead magnet or newsletter setup",
                "Analytics, tracking, and dashboards",
                "Custom integrations and automations"
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  <p className="text-sm leading-7 text-text-secondary">{item}</p>
                </div>
              ))}
            </div>

            <label className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-text-secondary">
              <span>Show monthly support options</span>
              <input type="checkbox" checked={showMonthlySupport} onChange={(event) => setShowMonthlySupport(event.target.checked)} />
            </label>

            {showMonthlySupport ? (
              <div className="rounded-2xl border border-brand-400/30 bg-brand-500/10 p-5">
                <p className="text-sm text-text-secondary">Ongoing support can cover copy updates, bug fixes, feature tweaks, and performance monitoring.</p>
                <Button as="link" href="/contact" className="mt-4">
                  Ask about support
                </Button>
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-16 lg:py-24">
          <SectionTitle eyebrow="FAQ" title="Clear answers before the first call." description="The most common questions are answered directly so the decision path stays simple." />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {data.faqs.map((item) => (
              <Card key={item.id} className="h-full">
                <h3 className="font-semibold text-white">{item.question}</h3>
                <p className="mt-3 text-sm leading-7 text-text-secondary">{item.answer}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="py-16 lg:py-24">
          <Card className="rounded-[2rem] border-brand-400/30 bg-brand-500/10 p-8 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-white/10 px-3 py-1 text-sm text-brand-300">
                  <CircleDollarSign className="h-4 w-4" />
                  Custom quote
                </div>
                <SectionTitle
                  eyebrow="CTA"
                  title="Ready to move from idea to a polished, revenue-ready experience?"
                  description="Share the scope and I’ll turn it into a tailored proposal with the right package, timeline, and next steps."
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <Button as="link" href="/contact" variant="primary">
                  Request a quote <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as="link" href="/portfolio" variant="secondary">
                  View examples
                </Button>
              </div>
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}

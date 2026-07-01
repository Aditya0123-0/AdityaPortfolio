import { useState } from "react";
import { Check } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import { Badge, Button, Container, Reveal, SectionTitle } from "../components/ui";
import { PricingCard } from "../components/cards";
import { QuoteCalculator } from "../components/forms";
import { Seo } from "../components/seo/Seo";

export function PricingPage() {
  const { content } = useContent();
  const data = content ?? initialSnapshot;
  const [showMonthlySupport, setShowMonthlySupport] = useState(false);

  return (
    <>
      <Seo
        title="Pricing"
        description="Transparent package options for websites, web applications, and ongoing support."
      />

      <section>
        <Container className="py-16 lg:py-24">
          <div className="max-w-4xl space-y-6">
            <Badge>Pricing</Badge>
            <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">Simple packages, clear outcomes, and room for custom work.</h1>
            <p className="max-w-3xl text-lg leading-8 text-text-secondary">
              The tiers are intentionally easy to scan so the right conversation starts quickly instead of getting lost in complexity.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {data.pricing.map((tier) => (
              <Reveal key={tier.id}>
                <PricingCard tier={tier} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-surface">
        <Container className="grid gap-8 py-16 lg:grid-cols-[0.9fr,1.1fr] lg:py-24">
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
              <input
                type="checkbox"
                checked={showMonthlySupport}
                onChange={(event) => setShowMonthlySupport(event.target.checked)}
              />
            </label>

            {showMonthlySupport ? (
              <div className="rounded-2xl border border-brand-400/30 bg-brand-500/10 p-5">
                <p className="text-sm text-text-secondary">
                  Ongoing support can cover copy updates, bug fixes, feature tweaks, and performance monitoring.
                </p>
                <Button as="link" href="/contact" className="mt-4">
                  Ask about support
                </Button>
              </div>
            ) : null}
          </div>
        </Container>
      </section>
    </>
  );
}

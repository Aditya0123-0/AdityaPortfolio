import { Mail, MapPinned, Phone, MessageCircleMore, Clock3 } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import { Badge, Button, Card, Container, Reveal, SectionTitle } from "../components/ui";
import { LeadForm } from "../components/forms";
import { Seo } from "../components/seo/Seo";
import { whatsappUrl } from "../lib/utils";

const businessHours = [
  { day: "Monday - Friday", hours: "09:00 - 18:00" },
  { day: "Saturday", hours: "10:00 - 14:00" },
  { day: "Sunday", hours: "Closed" }
];

export function ContactPage() {
  const { content } = useContent();
  const data = content ?? initialSnapshot;
  const settings = data.settings;
  const wa = whatsappUrl(settings.whatsappNumber, settings.whatsappMessage);

  return (
    <>
      <Seo title="Contact" description="Start a project, request a consultation, or message Aditya directly on WhatsApp." />

      <section>
        <Container className="py-16 lg:py-24">
          <div className="max-w-4xl space-y-6">
            <Badge>Contact</Badge>
            <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">Let’s turn your next site or app into a stronger business asset.</h1>
            <p className="max-w-3xl text-lg leading-8 text-text-secondary">
              Use the form, send a WhatsApp message, or reach out directly. The site is designed to make first contact feel easy and professional.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button as="link" href={wa}>
                <MessageCircleMore className="h-4 w-4" />
                WhatsApp
              </Button>
              <Button as="link" href={`mailto:${settings.email}`} variant="secondary">
                <Mail className="h-4 w-4" />
                Email
              </Button>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr,0.9fr]">
            <Reveal>
              <LeadForm source="contact" />
            </Reveal>
            <Reveal delay={0.06}>
              <div className="space-y-5">
                <Card className="space-y-4">
                  <SectionTitle eyebrow="Contact details" title="Reach out directly." />
                  <div className="space-y-4 text-sm text-text-secondary">
                    <p className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-brand-400" />
                      {settings.email}
                    </p>
                    <p className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-brand-400" />
                      +{settings.whatsappNumber}
                    </p>
                    <p className="flex items-center gap-3">
                      <MapPinned className="h-4 w-4 text-brand-400" />
                      {settings.location}
                    </p>
                    <p className="flex items-center gap-3">
                      <Clock3 className="h-4 w-4 text-brand-400" />
                      {settings.availability}
                    </p>
                  </div>
                </Card>

                <Card className="space-y-4">
                  <SectionTitle eyebrow="Business hours" title="When I’m available." />
                  <div className="space-y-3 text-sm text-text-secondary">
                    {businessHours.map((item) => (
                      <div key={item.day} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                        <span>{item.day}</span>
                        <span className="font-medium text-white">{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="overflow-hidden p-0">
                  <iframe
                    title="Location map"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(settings.location)}&output=embed`}
                    className="h-[360px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </Card>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

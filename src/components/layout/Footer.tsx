import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { navItems } from "../../data/site";
import { useContent } from "../../context/ContentContext";
import { Container, Badge } from "../ui";

export function Footer() {
  const { content } = useContent();
  const settings = content?.settings;

  return (
    <footer className="border-t border-white/5 bg-black/20">
      <Container className="grid gap-8 py-14 lg:grid-cols-[1.4fr,0.8fr,0.8fr]">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5">
              <span className="font-display text-lg font-semibold text-brand-400">AW</span>
            </div>
            <div>
              <p className="font-display text-xl font-semibold">Aditya Wadkar</p>
              <p className="text-sm text-text-secondary">Former Volvo Group Software Engineer</p>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-7 text-text-secondary">
            Helping businesses build modern websites and web applications with a premium SaaS-style experience and an engineering-first delivery process.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge>React 19</Badge>
            <Badge>Firebase</Badge>
            <Badge>SEO</Badge>
            <Badge>WhatsApp Leads</Badge>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg font-semibold">Navigate</h3>
          <div className="grid gap-3 text-sm text-text-secondary">
            {navItems.map((item) => (
              <Link key={item.href} to={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-lg font-semibold">Contact</h3>
          <div className="space-y-3 text-sm text-text-secondary">
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand-400" />
              {settings?.email}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-400" />
              {settings?.location}
            </p>
            <p className="flex items-center gap-2">
              <Github className="h-4 w-4 text-brand-400" />
              <a href={settings?.githubUrl} target="_blank" rel="noreferrer" className="transition hover:text-white">
                GitHub
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Linkedin className="h-4 w-4 text-brand-400" />
              <a href={settings?.linkedinUrl} target="_blank" rel="noreferrer" className="transition hover:text-white">
                LinkedIn
              </a>
            </p>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/5">
        <Container className="flex flex-col gap-3 py-5 text-xs text-text-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} Aditya Wadkar. All rights reserved.</p>
          <p>Built for client acquisition, enterprise credibility, and content-led growth.</p>
        </Container>
      </div>
    </footer>
  );
}

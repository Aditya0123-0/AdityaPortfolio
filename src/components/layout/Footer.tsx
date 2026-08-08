import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, MapPin, Sparkles } from "lucide-react";
import { navItems } from "../../data/site";
import { useContent } from "../../context/ContentContext";
import { Container, Badge } from "../ui";

export function Footer() {
  const { content } = useContent();
  const settings = content?.settings;

  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.35 }}
      className="border-t border-white/10 bg-black/20 backdrop-blur-xl"
    >
      <Container className="grid gap-8 py-14 lg:grid-cols-[1.2fr,0.7fr,0.8fr]">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 shadow-glow">
              <Sparkles className="h-5 w-5 text-brand-400" />
            </div>
            <div>
              <p className="font-display text-xl font-semibold text-white">Aditya Wadkar</p>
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
          <h3 className="mb-4 font-display text-lg font-semibold text-white">Services</h3>
          <div className="grid gap-3 text-sm text-text-secondary">
            <Link to="/services" className="transition hover:text-white">Website Development</Link>
            <Link to="/services" className="transition hover:text-white">Web Applications</Link>
            <Link to="/pricing" className="transition hover:text-white">Pricing</Link>
            <Link to="/contact" className="transition hover:text-white">Get in touch</Link>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-lg font-semibold text-white">Quick links</h3>
          <div className="space-y-3 text-sm text-text-secondary">
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand-400" />
              {settings?.email}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-400" />
              {settings?.location}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={settings?.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 transition hover:border-brand-400/40 hover:text-white">
                <Github className="h-4 w-4 text-brand-400" />
                GitHub
              </a>
              <a href={settings?.linkedinUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 transition hover:border-brand-400/40 hover:text-white">
                <Linkedin className="h-4 w-4 text-brand-400" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/5">
        <Container className="flex flex-col gap-3 py-5 text-xs text-text-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} Aditya Wadkar. All rights reserved.</p>
          <p>Built for client acquisition, enterprise credibility, and content-led growth.</p>
        </Container>
      </div>
    </motion.footer>
  );
}

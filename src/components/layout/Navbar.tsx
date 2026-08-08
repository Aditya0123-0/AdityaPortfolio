import { useEffect, useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink } from "react-router-dom";
import { navItems } from "../../data/site";
import { useContent } from "../../context/ContentContext";
import { useAuth } from "../../context/AuthContext";
import { whatsappUrl } from "../../lib/utils";
import { Badge, Button, Container } from "../ui";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { content } = useContent();
  const { user, mode } = useAuth();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const settings = content?.settings;
  const whatsapp = settings ? whatsappUrl(settings.whatsappNumber, settings.whatsappMessage) : "#contact";

  return (
    <header className="sticky top-0 z-50">
      <motion.div
        initial={false}
        animate={{
          backgroundColor: isScrolled ? "rgba(2, 6, 23, 0.84)" : "rgba(2, 6, 23, 0)"
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={isScrolled ? "border-b border-white/10 backdrop-blur-xl" : "bg-transparent"}
      >
        <Container className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 shadow-glow">
              <Sparkles className="h-5 w-5 text-brand-400" />
            </div>
            <div>
              <p className="font-display text-base font-semibold text-text-primary">Aditya Wadkar</p>
              <p className="text-xs text-text-secondary">Former Volvo Group Software Engineer</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm transition ${
                    isActive ? "bg-white/10 text-white" : "text-text-secondary hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {mode === "preview" ? <Badge>Preview mode</Badge> : null}
            {user ? <Badge>{user.email ?? "Admin"}</Badge> : null}
            <Button as="link" href={whatsapp} variant="glass">
              Get Consultation
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white shadow-sm lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </Container>
      </motion.div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <Container className="flex h-full flex-col py-6">
              <div className="mb-8 flex items-center justify-between">
                <Badge>Navigation</Badge>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="grid gap-3">
                {navItems.map((item) => (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `rounded-2xl border px-4 py-4 text-base ${
                        isActive
                          ? "border-brand-400/40 bg-brand-500/15 text-white"
                          : "border-white/10 bg-white/5 text-text-secondary"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <div className="mt-auto space-y-4">
                <p className="text-sm text-text-secondary">{settings?.availability ?? "Available for freelance projects"}</p>
                <Button as="link" href={whatsapp} className="w-full" variant="primary">
                  Get Consultation
                </Button>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

import { MessageCircleMore } from "lucide-react";
import { motion } from "framer-motion";
import { useContent } from "../../context/ContentContext";
import { whatsappUrl } from "../../lib/utils";

export function WhatsAppButton() {
  const { content } = useContent();
  if (!content) return null;

  const href = whatsappUrl(content.settings.whatsappNumber, content.settings.whatsappMessage);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-brand-400/40 bg-brand-500 px-4 py-3 text-sm font-semibold text-white shadow-glow"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircleMore className="h-4 w-4" />
      WhatsApp
    </motion.a>
  );
}

import { ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 220);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.18 }}
          onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-1.5 px-3.5 py-2.5 rounded-full gradient-warm text-primary-foreground text-xs font-semibold warm-glow shadow-lg border border-primary/30 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          aria-label="Voltar ao início da página"
          title="Voltar ao início da página"
        >
          <ArrowUp className="w-4 h-4" />
          <span>Início</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

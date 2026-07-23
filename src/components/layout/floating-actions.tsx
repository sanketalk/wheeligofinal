"use client";

import { useState, useEffect } from "react";
import { MessageCircle, ArrowUp, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { motion, AnimatePresence } from "motion/react";

export function FloatingActions() {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {showTopButton && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full glass-dark flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all shadow-lg"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        href={`tel:${SITE_CONFIG.phone}`}
        className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors"
        style={{ animation: 'pulse-glow 3s infinite' }}
        aria-label="Call Us"
      >
        <Phone size={20} />
      </motion.a>

      <motion.a
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=Hi Wheeligo, I need some assistance.`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:bg-green-600 transition-colors"
        style={{ animation: 'pulse-glow 2s infinite' }}
        aria-label="WhatsApp Us"
      >
        <MessageCircle size={28} />
      </motion.a>
    </div>
  );
}

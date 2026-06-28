"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, MessageCircle, Settings } from "lucide-react";

export default function PageUtilities() {
  const [loading, setLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* 1. ANIMATED INTRO LOADING SCREEN */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FAF9F5]"
          >
            <div className="flex flex-col items-center gap-6 relative">
              {/* Outer spinning gear */}
              <div className="relative flex items-center justify-center w-24 h-24 text-brand-blue animate-spin-slow">
                <Settings size={60} strokeWidth={1} />
              </div>
              
              {/* Inner glowing pulse */}
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-brand-orange blur-[8px] animate-ping" />

              <div className="flex flex-col items-center gap-1.5 mt-4 text-center">
                <h2 className="font-sans font-bold text-xl tracking-widest text-foreground uppercase">
                  G & J.S.
                </h2>
                <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-brand-orange">
                  Mechanical Works
                </p>
                <div className="w-16 h-[1.5px] bg-stone-200 rounded-full mt-2 overflow-hidden relative">
                  <motion.div
                    initial={{ left: "-100%" }}
                    animate={{ left: "100%" }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "linear" as const }}
                    className="absolute top-0 bottom-0 w-8 bg-gradient-to-r from-transparent via-brand-blue to-transparent"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. FLOATING ACTIONS (WHATSAPP & SCROLL TOP) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Back To Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full flex items-center justify-center glassmorphism hover:border-brand-blue text-foreground hover:text-brand-blue transition-all duration-300 shadow-lg group"
              aria-label="Scroll to top"
            >
              <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* WhatsApp Float Widget */}
        <motion.a
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2 }}
          href="https://wa.me/919988023982"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full flex items-center justify-center bg-[#25D366] text-white shadow-lg hover:shadow-[#25D366]/20 transition-all duration-300 hover:scale-105 relative group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={20} />
          <span className="absolute right-14 top-1/2 -translate-y-1/2 glassmorphism border border-[#D4AF37]/25 px-3 py-1.5 rounded-lg text-[9px] uppercase tracking-wider text-foreground font-bold opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            WhatsApp Inquiry
          </span>
        </motion.a>
      </div>
    </>
  );
}

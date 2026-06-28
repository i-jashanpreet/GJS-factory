"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Brands", href: "#brands" },
    { name: "Products", href: "#products" },
    { name: "Process", href: "#process" },
    { name: "Why Us", href: "#why-us" },
  ];

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-4 glassmorphism shadow-md border-b border-[#D4AF37]/15"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <img 
              src="/logo.png" 
              alt="G & J.S. Mechanical Works" 
              className="h-10 md:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-102"
            />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-soft-silver hover:text-foreground transition-colors relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-blue transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              id="nav-cta-whatsapp"
              href="https://wa.me/919988023982"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-foreground border border-[#D4AF37]/35 hover:border-brand-blue transition-all duration-300 bg-brand-blue/5 hover:bg-brand-blue/15"
            >
              Consult Expert
            </a>
            <a
              id="nav-cta-contact"
              href="#contact"
              className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-foreground hover:bg-brand-blue transition-all duration-300 shadow-sm hover:shadow-brand-blue/30 hover:scale-105"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden text-soft-silver hover:text-foreground focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden pt-24 px-6 bg-[#FFFFFF]/98 backdrop-blur-xl flex flex-col justify-between pb-12 shadow-2xl border-b border-[#D4AF37]/10"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-bold text-soft-silver hover:text-foreground border-b border-stone-100 pb-2"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-4"
            >
              <a
                href="https://wa.me/919988023982"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-4 rounded-xl text-sm font-semibold uppercase tracking-wider text-foreground border border-[#D4AF37]/30 bg-brand-blue/5"
                onClick={() => setMobileMenuOpen(false)}
              >
                WhatsApp Inquiry
              </a>
              <a
                href="#contact"
                className="w-full text-center py-4 rounded-xl text-sm font-semibold uppercase tracking-wider text-white bg-foreground hover:bg-brand-blue"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get In Touch
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

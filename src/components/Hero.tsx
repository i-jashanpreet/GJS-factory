"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  // Track scroll position
  const { scrollY } = useScroll();

  // Parallax transformations
  const yText = useTransform(scrollY, [0, 600], [0, 80]);
  const yBg = useTransform(scrollY, [0, 1000], [0, 120]);
  const opacityText = useTransform(scrollY, [0, 500], [1, 0.2]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring" as const,
        stiffness: 70,
        damping: 15,
      },
    },
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-24 lg:pt-28 pb-16"
    >
      {/* Parallax Photographic Background */}
      <motion.div
        style={{ y: yBg }}
        className="absolute -left-16 -right-16 inset-y-0 bg-[url('/hero-bg.jpg')] bg-cover bg-no-repeat bg-[position:right_-30px_center] z-0 pointer-events-none"
      />

      {/* Responsive Luxury White Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/10 lg:from-white/95 lg:via-white/70 lg:to-transparent z-1 pointer-events-none" />

      {/* Grid Pattern overlay for depth */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] z-2 pointer-events-none" />

      {/* Hero Layout Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Parallax text content */}
          <motion.div
            style={{ y: yText, opacity: opacityText }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left gap-6"
          >
            {/* Small Top Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glassmorphism text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange border border-brand-blue/20 shadow-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-ping" />
              Engineering Excellence Since 2014
            </motion.div>

            {/* Proud Slogan Highlight */}
            <motion.div
              variants={itemVariants}
              className="text-gradient-orange text-lg sm:text-2xl font-black uppercase tracking-[0.3em] font-mono mt-2"
            >
              Stitch Your Dreams
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.1] font-sans"
            >
              <span className="text-gradient-silver">Precision Sewing</span>
              <br />
              <span className="text-gradient-blue font-light">Machine Manufacturing</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl text-base sm:text-lg text-soft-silver font-light leading-relaxed mt-2"
            >
              Trusted manufacturers of high-quality Sewing Machines, Overlock Machines, and Industrial Spare Parts under the premium brands <span className="text-foreground font-semibold">Sellopal</span> and <span className="text-foreground font-semibold">Arjan</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center gap-4 mt-6 w-full sm:w-auto"
            >
              <a
                id="hero-cta-products"
                href="#products"
                className="group relative flex items-center justify-center gap-2 px-8 py-4 w-full sm:w-auto rounded-full font-semibold uppercase tracking-wider text-sm text-white overflow-hidden shadow-md"
              >
                {/* Button bg gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-orange transition-all duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-orange to-[#684f1d] opacity-0 group-hover:opacity-100 transition-all duration-500" />

                <span className="relative z-10">Explore Products</span>
                <ArrowRight size={16} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                id="hero-cta-contact"
                href="#contact"
                className="flex items-center justify-center gap-2 px-8 py-4 w-full sm:w-auto rounded-full font-semibold uppercase tracking-wider text-sm text-foreground glassmorphism hover:bg-stone-50 border border-[#D4AF37]/35 hover:border-brand-blue transition-all duration-300"
              >
                <span>Contact Us</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Spacer to leave right background photograph fully visible */}
          <div className="hidden lg:block lg:col-span-5" />

        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-soft-silver pointer-events-none">
        <span className="text-[10px] uppercase tracking-[0.25em] font-medium opacity-60">Scroll Down</span>
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex items-center justify-center w-8 h-8 rounded-full border border-[#D4AF37]/20 glassmorphism shadow-sm"
        >
          <ArrowDown size={14} className="text-brand-blue" />
        </motion.div>
      </div>
    </section>
  );
}

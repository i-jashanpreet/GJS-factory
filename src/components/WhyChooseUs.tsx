"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Zap,
  Hammer,
  Factory,
  CheckSquare,
  Wrench,
  HeartHandshake,
} from "lucide-react";

interface Benefit {
  icon: React.ReactNode;
  title: string;
  desc: string;
  glow: string;
}

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 60, damping: 14 },
    },
  };

  const benefits: Benefit[] = [
    {
      icon: <Compass className="text-brand-blue" size={24} />,
      title: "Precision Engineering",
      desc: "Every component is ground and finished with sub-micron tolerances for smooth stitch control.",
      glow: "group-hover:bg-brand-blue/8",
    },
    {
      icon: <Zap className="text-brand-orange" size={24} />,
      title: "High Durability",
      desc: "Our machines are calibrated to run at peak capacity through heavy duty multi-shift operations.",
      glow: "group-hover:bg-brand-orange/8",
    },
    {
      icon: <Hammer className="text-brand-blue" size={24} />,
      title: "Quality Materials",
      desc: "Constructed with carbon-tempered hardened steel and high-tensile casting bodies.",
      glow: "group-hover:bg-brand-blue/8",
    },
    {
      icon: <Factory className="text-brand-orange" size={24} />,
      title: "Industrial Expertise",
      desc: "Over 35 years of engineering heritage crafting sewing solutions for the global trade.",
      glow: "group-hover:bg-brand-orange/8",
    },
    {
      icon: <CheckSquare className="text-brand-blue" size={24} />,
      title: "Trusted Manufacturing",
      desc: "Calibrated physically in our factories and certified for rigorous output operations.",
      glow: "group-hover:bg-brand-blue/8",
    },
    {
      icon: <Wrench className="text-brand-orange" size={24} />,
      title: "Reliable Spare Parts",
      desc: "Complete interchangeability across all critical parts to guarantee minimal maintenance downtime.",
      glow: "group-hover:bg-brand-orange/8",
    },
    {
      icon: <HeartHandshake className="text-brand-blue" size={24} />,
      title: "Customer Satisfaction",
      desc: "Direct support channels, comprehensive spare supplies, and reliable distributor networks.",
      glow: "group-hover:bg-brand-blue/8",
    },
  ];

  return (
    <section id="why-us" className="relative py-24 sm:py-32 bg-background overflow-hidden">
      {/* Structural layout lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-stone-200 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16 sm:mb-24">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-blue">
            Core Competencies
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground font-sans">
            Engineered For <span className="text-gradient-orange font-light">Performance</span>
          </h2>
          <p className="max-w-2xl text-soft-silver font-light text-base sm:text-lg">
            At G & J.S. Mechanical Works, we build sewing units that become the foundation of our clients&apos; production lines.
          </p>
        </div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group relative rounded-2xl p-6 glassmorphism border border-[#D4AF37]/15 hover:border-brand-blue/35 overflow-hidden transition-all duration-300 flex flex-col gap-4 justify-between"
            >
              {/* Corner accent light */}
              <div className={`absolute -top-12 -right-12 w-24 h-24 rounded-full blur-2xl transition-all duration-500 opacity-20 pointer-events-none ${benefit.glow}`} />

              <div className="flex flex-col gap-4">
                {/* Icon wrapper */}
                <div className="p-3 w-fit rounded-xl bg-stone-50 border border-stone-200/60 shadow-sm group-hover:scale-110 group-hover:border-stone-300 transition-all duration-300">
                  {benefit.icon}
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base font-bold text-foreground group-hover:text-brand-blue transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-soft-silver/95 font-light leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              </div>

              {/* Bottom detail line */}
              <div className="w-6 h-[1.5px] bg-stone-200 group-hover:w-full group-hover:bg-brand-blue transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

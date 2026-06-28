"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Zap, Settings } from "lucide-react";

export default function Brands() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 55,
        damping: 14,
      },
    },
  };

  const brands = [
    {
      name: "Sellopal",
      tagline: "The Pinnacle of Stitch Precision",
      description: "Our signature brand for state-of-the-art heavy-duty sewing systems and high-speed overlock machines. Crafted for apparel manufacturers who demand immaculate stitching and long-term operating efficiency.",
      features: [
        "Advanced Stitch Calibration",
        "High-Speed Overlock Control",
        "Low Vibration & Silent Operation",
        "Designed for Multi-shift Factories",
      ],
      color: "brand-blue",
      badge: "Premium Sewing Systems",
      icon: <Award className="text-brand-blue" size={32} />,
    },
    {
      name: "Arjan",
      tagline: "Engineered for Unmatched Uptime",
      description: "Our high-durability brand for heavy-duty industrial sewing machines and precision-made spare parts. Built from premium metallurgy to ensure maximum workload endurance and continuous factory-floor uptime.",
      features: [
        "Heavy-Duty Industrial Machines",
        "Tempered High-Grade Spares",
        "High-Load Calibration Integrity",
        "Maximum Seam & Load Endurance",
      ],
      color: "brand-orange",
      badge: "Durable Sewing Systems",
      icon: <Settings className="text-brand-orange" size={32} />,
    },
  ];

  return (
    <section id="brands" className="relative py-24 sm:py-32 bg-background overflow-hidden">
      {/* Background divider line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-stone-200 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-brand-blue/3 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16 sm:mb-24">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-orange">
            Brand Portfolios
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground font-sans">
            Our Elite Manufacturing <span className="text-gradient-blue font-light">Brands</span>
          </h2>
          <p className="max-w-2xl text-soft-silver font-light text-base sm:text-lg">
            We operate two distinct brands tailored specifically for high-speed manufacturing environments and precise mechanical replacements.
          </p>
        </div>

        {/* Brands Cards Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {brands.map((brand) => (
            <motion.div
              key={brand.name}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative rounded-3xl p-8 sm:p-12 glassmorphism border border-[#D4AF37]/15 hover:border-brand-blue/35 overflow-hidden flex flex-col justify-between group transition-all duration-300 shadow-sm"
              style={{
                boxShadow: `0 15px 30px rgba(212, 175, 55, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.6)`,
              }}
            >
              {/* Animated background glow on hover */}
              <div
                className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-[100px] transition-all duration-700 opacity-10 group-hover:opacity-20 group-hover:scale-110 pointer-events-none ${
                  brand.color === "brand-blue" ? "bg-brand-blue" : "bg-brand-orange"
                }`}
              />

              <div className="flex flex-col gap-6 relative z-10">
                {/* Badge and Icon */}
                <div className="flex items-center justify-between">
                  <span className={`px-4 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                    brand.color === "brand-blue" 
                      ? "text-brand-blue border-brand-blue/25 bg-brand-blue/5" 
                      : "text-brand-orange border-brand-orange/25 bg-brand-orange/5"
                  }`}>
                    {brand.badge}
                  </span>
                  <div className="p-3 rounded-2xl bg-white border border-stone-200/60 group-hover:scale-110 transition-transform duration-500 shadow-sm">
                    {brand.icon}
                  </div>
                </div>

                {/* Brand Name & Tagline */}
                <div className="flex flex-col gap-1">
                  <h3 className={`text-4xl sm:text-5xl font-black tracking-tight ${
                    brand.color === "brand-blue" ? "text-gradient-blue" : "text-gradient-orange"
                  }`}>
                    {brand.name}
                  </h3>
                  <p className="text-sm font-semibold text-foreground font-mono uppercase tracking-wider mt-1">
                    {brand.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-soft-silver/90 font-light text-sm sm:text-base leading-relaxed">
                  {brand.description}
                </p>
              </div>

              {/* Feature Checkpoints */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-stone-200/60 relative z-10">
                {brand.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-3">
                    <Zap size={14} className={brand.color === "brand-blue" ? "text-brand-blue" : "text-brand-orange"} />
                    <span className="text-xs sm:text-sm font-medium text-foreground/90">{feat}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

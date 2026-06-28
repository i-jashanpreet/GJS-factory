"use client";

import React from "react";
import { motion } from "framer-motion";
import { Settings, Flame, Wrench, CheckCircle } from "lucide-react";

interface Step {
  num: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  desc: string;
}

export default function Process() {
  const steps: Step[] = [
    {
      num: "01",
      icon: <Settings className="text-[#8C6D30]" size={32} />,
      title: "Machine Manufacturing",
      subtitle: "CNC MILLING & TURNING",
      desc: "Raw cast-iron bodies are loaded into multi-axis CNC machines where holes, bores, and critical faces are milled to high precision, ensuring aligned axes.",
    },
    {
      num: "02",
      icon: <Flame className="text-[#8C6D30]" size={32} />,
      title: "Parts Production",
      subtitle: "HEAT TREATMENT & HARDENING",
      desc: "Rotary hooks, gears, loopers, and shafts are heat treated and induction-hardened to achieve maximum surface density (HRC 58-62) to resist wear.",
    },
    {
      num: "03",
      icon: <Wrench className="text-[#8C6D30]" size={32} />,
      title: "Expert Assembly",
      subtitle: "FINE CALIBRATION & TIMING",
      desc: "Skilled technicians hand-assemble parts. The hook timing, needle clearance, and feed dog height are calibrated to 0.05mm precision specs.",
    },
    {
      num: "04",
      icon: <CheckCircle className="text-[#8C6D30]" size={32} />,
      title: "Quality Inspection",
      subtitle: "LOAD TRIAL & STITCH TESTING",
      desc: "Each system runs under load at 5000+ RPM. Technicians run sewing trials using different fabrics to verify thread tension and stitch stability.",
    },
  ];

  return (
    <section id="process" className="relative py-24 sm:py-32 bg-[#FAF9F5] overflow-hidden">
      {/* Subtle decorative background element */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-[radial-gradient(ellipse_at_bottom_right,rgba(212,175,55,0.05),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-20 sm:mb-28">
          <div className="flex items-center gap-3.5 mb-1">
            <div className="w-12 h-[1px] bg-stone-300" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8C6D30] font-mono">
              PRODUCTION CYCLE
            </span>
            <div className="w-12 h-[1px] bg-stone-300" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-serif">
            How We Build <span className="text-[#8C6D30] font-serif italic font-light">Endurance</span>
          </h2>
          <p className="max-w-2xl text-soft-silver font-light text-base sm:text-lg">
            A look into the technical processes inside our factory floors, turning alloys into heavy-duty sewing equipment.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Central Vertical Track Line (Hidden on Mobile) */}
          <div className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-[1px] bg-stone-200 -translate-x-1/2" />

          <div className="flex flex-col gap-16 lg:gap-24 relative">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={step.num}
                  className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-0 relative ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Step Card Container (Width 46% on Desktop for slightly larger size) */}
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 60, damping: 15 }}
                    className="w-full lg:w-[46%] flex flex-col"
                  >
                    <div className="relative p-10 sm:p-12 rounded-[32px] bg-white border border-[#D4AF37]/15 flex flex-col gap-5 shadow-sm hover:border-[#D4AF37]/35 hover:shadow-md transition-all duration-500 group">
                      
                      {/* Icon */}
                      <div className="w-fit transition-transform duration-300 group-hover:scale-105">
                        {step.icon}
                      </div>

                      {/* Heading & Subtitle */}
                      <div className="flex flex-col gap-1.5">
                        <h3 className="text-2xl sm:text-3xl font-bold text-foreground font-serif tracking-tight leading-snug">
                          {step.title}
                        </h3>
                        <p className="text-[11px] font-bold text-[#8C6D30] font-mono tracking-wider">
                          {step.subtitle}
                        </p>
                      </div>

                      {/* Gold Divider Line */}
                      <div className="w-10 h-[2px] bg-[#8C6D30] rounded-full" />

                      {/* Description */}
                      <p className="text-[14px] sm:text-[15px] text-[#55575C] font-light leading-relaxed">
                        {step.desc}
                      </p>

                    </div>
                  </motion.div>

                  {/* Spacer / Center Node (Hidden on Mobile) */}
                  <div className="hidden lg:flex items-center justify-center w-[8%] relative">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 80, delay: 0.1 }}
                      className="w-7 h-7 rounded-full border border-[#8C6D30]/25 bg-white z-10 flex items-center justify-center shadow-sm"
                    >
                      <div className="w-5 h-5 rounded-full border border-[#8C6D30]/60 bg-[#FAF9F5] flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#8C6D30]" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Decorative visual spacer (Hidden on Mobile) */}
                  <div className="hidden lg:block w-[46%]" />

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

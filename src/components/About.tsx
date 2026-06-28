"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Cpu, PenTool as Tool, CheckCircle } from "lucide-react";

// Count-up helper component
function StatCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    const duration = 2000;
    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * (end - start) + start);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(updateCount);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-mono text-3xl sm:text-5xl font-black text-brand-orange">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 60, damping: 15 },
    },
  };

  const features = [
    {
      icon: <Cpu className="text-brand-blue" size={20} />,
      title: "Precision Engineering",
      desc: "Every component is calibrated to micron-level tolerance using high-tech CNC machining.",
    },
    {
      icon: <Shield className="text-brand-orange" size={20} />,
      title: "Industrial Reliability",
      desc: "Built to run 24/7 in heavy production environments with minimal maintenance.",
    },
    {
      icon: <Tool className="text-brand-blue" size={20} />,
      title: "Trusted Craftsmanship",
      desc: "Combining over three decades of mechanical knowledge with modern technology.",
    },
    {
      icon: <CheckCircle className="text-brand-orange" size={20} />,
      title: "Quality Inspection",
      desc: "Rigorous physical stress testing and sewing trials before shipping any unit.",
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#FAF9F5] overflow-hidden">
      {/* Decorative metal texture background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.06),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
        >
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div variants={itemVariants} className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-blue">
                Our Profile
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-tight font-sans">
                Precision & Quality in <br />
                <span className="text-gradient-orange">Heavy-Duty Machinery</span>
              </h2>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-soft-silver font-light text-base sm:text-lg leading-relaxed"
            >
              Since our inception, **G & J.S. Mechanical Works** has stood at the forefront of heavy-duty industrial machinery manufacturing. We specialize in building robust Sewing Machines, Overlock Machines, and high-precision Spare Parts that power apparel and textile manufacturing units globally.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-soft-silver/80 font-light text-sm leading-relaxed -mt-2"
            >
              With our signature brands, <strong className="text-foreground font-medium">Sellopal</strong> and <strong className="text-foreground font-medium">Arjan</strong>, we offer sewing systems and durable components designed to maximize uptime, increase throughput, and withstand heavy workloads.
            </motion.p>

            {/* Feature Grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4"
            >
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl bg-white border border-[#D4AF37]/10 hover:bg-[#FDFBF7] transition-colors duration-300 shadow-sm">
                  <div className="flex-shrink-0 mt-1">{feature.icon}</div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-xs text-soft-silver/70 font-light leading-normal">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Statistics Column */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:pl-6">
            <div className="grid grid-cols-2 gap-4">
              {/* Stat card 1 */}
              <motion.div
                variants={itemVariants}
                className="p-6 rounded-2xl glassmorphism flex flex-col gap-2 relative overflow-hidden group hover:border-brand-blue/35 transition-all duration-300 shadow-sm"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/6 rounded-full blur-xl group-hover:bg-brand-blue/15 transition-all duration-500" />
                <StatCounter value={12} suffix="+" />
                <span className="text-xs uppercase tracking-wider text-foreground font-medium mt-1">
                  Years Experience
                </span>
                <span className="text-[10px] text-soft-silver/60 font-light">
                  Est. 2014 in India
                </span>
              </motion.div>

              {/* Stat card 2 */}
              <motion.div
                variants={itemVariants}
                className="p-6 rounded-2xl glassmorphism flex flex-col gap-2 relative overflow-hidden group hover:border-brand-orange/35 transition-all duration-300 shadow-sm"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/6 rounded-full blur-xl group-hover:bg-brand-orange/15 transition-all duration-500" />
                <StatCounter value={10} suffix="K+" />
                <span className="text-xs uppercase tracking-wider text-foreground font-medium mt-1">
                  Machines Shipped
                </span>
                <span className="text-[10px] text-soft-silver/60 font-light">
                  Heavy-Duty Systems
                </span>
              </motion.div>

              {/* Stat card 3 */}
              <motion.div
                variants={itemVariants}
                className="p-6 rounded-2xl glassmorphism flex flex-col gap-2 relative overflow-hidden group hover:border-brand-orange/35 transition-all duration-300 shadow-sm"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/6 rounded-full blur-xl group-hover:bg-brand-orange/15 transition-all duration-500" />
                <StatCounter value={10} suffix=" Lacs+" />
                <span className="text-xs uppercase tracking-wider text-foreground font-medium mt-1">
                  Parts Produced
                </span>
                <span className="text-[10px] text-soft-silver/60 font-light">
                  High Precision Spare Parts
                </span>
              </motion.div>

              {/* Stat card 4 */}
              <motion.div
                variants={itemVariants}
                className="p-6 rounded-2xl glassmorphism flex flex-col gap-2 relative overflow-hidden group hover:border-brand-blue/35 transition-all duration-300 shadow-sm"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/6 rounded-full blur-xl group-hover:bg-brand-blue/15 transition-all duration-500" />
                <StatCounter value={100} suffix="+" />
                <span className="text-xs uppercase tracking-wider text-foreground font-medium mt-1">
                  Happy Clients
                </span>
                <span className="text-[10px] text-soft-silver/60 font-light">
                  Global Distributors
                </span>
              </motion.div>
            </div>

            {/* Quote / Certification Callout */}
            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl border border-stone-200/60 bg-white hover:bg-[#FDFBF7] transition-all duration-300 flex flex-col gap-3 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                <span className="text-[10px] uppercase tracking-widest text-brand-blue font-bold">
                  Quality Assurance
                </span>
              </div>
              <p className="text-sm font-mono text-soft-silver italic">
                &ldquo;Precision is not just a standard; it is our promise. Every stitch on a Sellopal and Arjan machine is a testament to the engineering details we calibrate.&rdquo;
              </p>
              <span className="text-xs font-semibold text-foreground block mt-1">
                — Gurtej Singh, Founder, G & J.S.
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  location: string;
  quote: string;
  rating: number;
}

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: "Rajesh Mehta",
    role: "Proprietor",
    company: "Apex Apparel Exports",
    location: "Mumbai, India",
    quote: "We replaced our entire production floor sewing systems with Sellopal S700 machines last year. The reduction in power consumption was immediate, and our operators reported much lower eye-fatigue due to the integrated lighting and low vibration. Highly recommended.",
    rating: 5,
  },
  {
    id: 2,
    name: "Karan Thapar",
    role: "Technical Director",
    company: "Horizon Woolens Ltd.",
    location: "Ludhiana, India",
    quote: "Getting precision spare parts that match specifications perfectly is crucial for our heavy overlock systems. Arjan loopers and rotary hooks have delivered incredible wear resistance under high temperatures. We have cut our maintenance downtime by nearly half.",
    rating: 5,
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Operations Manager",
    company: "Rostov Textile Industrial",
    location: "Tashkent, Uzbekistan",
    quote: "The Sellopal heavy-duty overlockers run continuous 16-hour multi-shift schedules in our factory. The seam quality on heavy denims is impeccable and we have seen minimal thread breakages. G & J.S. builds serious industrial machines.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 80, damping: 15 },
        opacity: { duration: 0.3 },
      },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: {
        x: { type: "spring" as const, stiffness: 80, damping: 15 },
        opacity: { duration: 0.3 },
      },
    }),
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const currentTestimonial = testimonialsData[activeIndex];

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-background overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-stone-200 to-transparent" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-blue">
            Client Reviews
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground font-sans">
            Trusted By <span className="text-gradient-orange font-light">Industry Leaders</span>
          </h2>
        </div>

        {/* Testimonial Card Display */}
        <div className="relative w-full min-h-[350px] sm:min-h-[300px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentTestimonial.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full rounded-3xl p-8 sm:p-12 glassmorphism border border-[#D4AF37]/15 flex flex-col gap-6 relative"
            >
              {/* Quote Mark background */}
              <Quote className="absolute top-6 right-8 text-brand-blue/8 w-24 h-24 pointer-events-none" />

              {/* Stars */}
              <div className="flex items-center gap-1">
                {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-orange text-brand-orange" />
                ))}
              </div>

              {/* Quote Body */}
              <p className="text-base sm:text-xl text-foreground font-light leading-relaxed italic">
                &ldquo;{currentTestimonial.quote}&rdquo;
              </p>

              {/* Reviewer Meta */}
              <div className="flex items-center justify-between border-t border-stone-200/60 pt-6 mt-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-bold text-foreground">
                    {currentTestimonial.name}
                  </span>
                  <span className="text-xs text-soft-silver font-medium">
                    {currentTestimonial.role}, {currentTestimonial.company}
                  </span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-brand-blue">
                  {currentTestimonial.location}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <div className="flex items-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full flex items-center justify-center border border-[#D4AF37]/35 hover:border-brand-blue hover:bg-brand-blue/10 text-foreground transition-all duration-300 active:scale-95"
            aria-label="Previous testimonial"
          >
            <ArrowLeft size={16} />
          </button>
          <div className="flex items-center gap-1.5">
            {testimonialsData.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => {
                  setDirection(idx > activeIndex ? 1 : -1);
                  setActiveIndex(idx);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? "w-6 bg-brand-blue" : "bg-stone-200"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full flex items-center justify-center border border-[#D4AF37]/35 hover:border-brand-blue hover:bg-brand-blue/10 text-foreground transition-all duration-300 active:scale-95"
            aria-label="Next testimonial"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { MessageSquare, Mail, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#FAF9F5] border-t border-[#D4AF37]/15 pt-20 pb-12 overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <a href="#" className="flex items-center gap-2 group">
              <img 
                src="/logo.png" 
                alt="G & J.S. Mechanical Works" 
                className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-102"
              />
            </a>

            <p className="text-xs text-soft-silver/90 font-light leading-relaxed max-w-sm">
              World-class designers and manufacturers of high-performance industrial sewing machines, rim-seaming overlockers, and precision component spares. Engineering excellence since 2014.
            </p>

            {/* Social / Contact Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/919988023982"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white hover:bg-[#25D366]/10 border border-stone-200/60 text-soft-silver hover:text-[#25D366] transition-colors shadow-sm"
                aria-label="WhatsApp"
              >
                <MessageSquare size={16} />
              </a>
              <a
                href="mailto:gjsmechworks@gmail.com"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white hover:bg-brand-blue/10 border border-stone-200/60 text-soft-silver hover:text-brand-blue transition-colors shadow-sm"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
              <a
                href="tel:+919988023982"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white hover:bg-brand-orange/10 border border-stone-200/60 text-soft-silver hover:text-brand-orange transition-colors shadow-sm"
                aria-label="Phone"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Links Column 1: Products */}
          <div className="lg:col-span-2 flex flex-col gap-5 md:pl-2">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-foreground font-mono">
              Equipment Categories
            </h4>
            <div className="flex flex-col gap-3">
              <a href="#products" className="text-xs text-soft-silver hover:text-foreground transition-colors font-light">
                Lockstitch Sewing Machines
              </a>
              <a href="#products" className="text-xs text-soft-silver hover:text-foreground transition-colors font-light">
                Rim Overlock Systems
              </a>
              <a href="#products" className="text-xs text-soft-silver hover:text-foreground transition-colors font-light">
                Helical Pinions & Gears
              </a>
              <a href="#products" className="text-xs text-soft-silver hover:text-foreground transition-colors font-light">
                Tempered DLC Hooks
              </a>
            </div>
          </div>

          {/* Links Column 2: Brands */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-foreground font-mono">
              Manufacturing Brands
            </h4>
            <div className="flex flex-col gap-3">
              <a href="#brands" className="text-xs text-soft-silver hover:text-foreground transition-colors font-light">
                Sellopal Premium Sewing
              </a>
              <a href="#brands" className="text-xs text-soft-silver hover:text-foreground transition-colors font-light">
                Arjan Durable Components
              </a>
              <a href="#about" className="text-xs text-soft-silver hover:text-foreground transition-colors font-light">
                Heritage Est. 2014
              </a>
              <a href="#why-us" className="text-xs text-soft-silver hover:text-foreground transition-colors font-light">
                Quality Certifications
              </a>
            </div>
          </div>

          {/* Links Column 3: Corporate */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-foreground font-mono">
              Corporate Desk
            </h4>
            <div className="flex flex-col gap-3">
              <a href="#about" className="text-xs text-soft-silver hover:text-foreground transition-colors font-light">
                Company Profile & Values
              </a>
              <a href="#process" className="text-xs text-soft-silver hover:text-foreground transition-colors font-light">
                Factory Assembly & QA
              </a>
              <a href="#contact" className="text-xs text-soft-silver hover:text-foreground transition-colors font-light">
                Partner Distributorships
              </a>
              <a href="#contact" className="text-xs text-soft-silver hover:text-foreground transition-colors font-light">
                Technical Maintenance Help
              </a>
            </div>
          </div>

          {/* Links Column 4: Map */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-foreground font-mono">
              Factory Location
            </h4>
            <div className="relative rounded-2xl overflow-hidden h-48 border border-[#D4AF37]/15 bg-white/70 backdrop-blur-md shadow-sm">
              <div className="absolute inset-0 bg-[#D4AF37]/[0.015] pointer-events-none" />
              
              {/* Technical schematic map lines */}
              <svg className="w-full h-full text-stone-300 absolute inset-0" viewBox="0 0 400 200" fill="none" stroke="currentColor" strokeWidth="0.5">
                <path d="M 0 50 Q 200 40 400 50 M 0 150 Q 200 160 400 150" strokeWidth="2" />
                <path d="M 100 0 Q 110 100 100 200 M 300 0 Q 290 100 300 200" strokeWidth="2" />
                <rect x="20" y="70" width="60" height="60" rx="3" strokeDasharray="3 3" />
                <rect x="130" y="10" width="140" height="30" rx="3" strokeDasharray="3 3" />
                <rect x="130" y="70" width="140" height="60" rx="6" stroke="rgba(212,175,55,0.3)" strokeWidth="1" />
                <rect x="20" y="10" width="60" height="30" rx="3" strokeDasharray="3 3" />
                <circle cx="200" cy="100" r="40" stroke="rgba(140,109,48,0.15)" strokeWidth="8" className="animate-pulse" />
                <circle cx="200" cy="100" r="6" fill="#D4AF37" />
              </svg>

              {/* Map Info Box overlay */}
              <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white border border-[#D4AF37]/15 flex items-center justify-between shadow-sm gap-2">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-[8px] font-extrabold font-mono text-[#8C6D30] uppercase truncate">G & J.S. Main Works</span>
                  <span className="text-[10px] text-foreground font-light truncate">New Shimlapuri, Ludhiana</span>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=30.856124829516936,75.87878937160488"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 rounded-lg bg-[#8C6D30] hover:bg-[#D4AF37] text-[8px] uppercase font-bold tracking-wider text-white transition-colors shadow-sm flex-shrink-0"
                >
                  Directions
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-stone-200/60 pt-8 gap-4">
          <span className="text-[10px] text-soft-silver/80 font-mono tracking-wider">
            © {currentYear} G & J.S. MECHANICAL WORKS. ALL RIGHTS RESERVED.
          </span>
          <div className="flex items-center gap-6">
            <span className="text-[10px] text-soft-silver/80 font-mono tracking-wider">
              ENGINEERED FOR HIGH END STITCHING UPTIME
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

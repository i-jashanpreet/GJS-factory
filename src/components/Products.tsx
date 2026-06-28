"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, X, MessageCircle, Check, ChevronLeft, ChevronRight } from "lucide-react";

interface Product {
  id: string;
  name: string;
  brand: "Sellopal" | "Arjan";
  category: "sewing" | "overlock" | "parts";
  tagline: string;
  desc: string;
  specs: { [key: string]: string };
  features: string[];
  svgType: "lockstitch" | "overlock" | "part-hook" | "part-gear";
  image?: string;
}

const productsData: Product[] = [
  {
    id: "sellopal-s600",
    name: "Sellopal S600 - Heritage Stitching System",
    brand: "Sellopal",
    category: "sewing",
    tagline: "Precision Heritage Manual & Motorized Lockstitch",
    desc: "A timeless workhorse combining retro aesthetics with modern premium parts. Features a classic maroon enamel cast-iron body, micro-adjustable stitch regulator, and upgraded high-carbon steel gears.",
    specs: {
      "Max Speed": "2,200 RPM",
      "Stitch Length": "0 - 6 mm",
      "Body Finish": "Premium Maroon Enamel",
      "Needle System": "DBx1 14-18#",
      "Fabric Weight": "Light to Heavy",
    },
    features: [
      "Heavy duty cast-iron body for maximum stability",
      "Micro-precision stitch length knob regulator",
      "Enclosed automatic bobbin winder assembly",
      "Classic gold ornament decals on polished chassis",
    ],
    svgType: "lockstitch",
    image: "/sellopal-maroon.png",
  },
  {
    id: "sellopal-s700",
    name: "Sellopal S700 - Direct Drive Lockstitch",
    brand: "Sellopal",
    category: "sewing",
    tagline: "High-Speed Electronic Industrial Sewing Machine",
    desc: "Engineered with a powerful built-in direct drive servo motor and finished in an elegant pastel blue. The S700 delivers unmatched efficiency, silent operation, and immaculate seam consistency across lightweight to medium fabrics.",
    specs: {
      "Max Speed": "5,000 RPM",
      "Stitch Length": "0 - 5 mm",
      "Presser Lift": "5.5 mm (Hand) / 13 mm (Knee)",
      "Motor Capacity": "550W Direct Drive",
      "Fabric Weight": "Light to Medium",
    },
    features: [
      "Integrated control panel for speed configuration",
      "Intelligent oil-wicking lubrication system",
      "Integrated energy-efficient LED sewing light",
      "Coaxial drive shaft for reduced vibration",
    ],
    svgType: "lockstitch",
    image: "/sellopal-blue.png",
  },
  {
    id: "sellopal-s900",
    name: "Sellopal S900 - Heavy Duty Leather System",
    brand: "Sellopal",
    category: "sewing",
    tagline: "High-Performance Compound Feed Machine",
    desc: "Finished in a premium industrial cream coating, the S900 is engineered for extreme load conditions, featuring a triple compound feeding system (needle feed, walking foot, and drop feed) to tackle heavy leather, synthetics, and canvas with absolute ease.",
    specs: {
      "Max Speed": "2,500 RPM",
      "Stitch Length": "0 - 9 mm",
      "Needle System": "DPx17 19-23#",
      "Hook System": "Large Double-capacity Hook",
      "Fabric Weight": "Medium to Heavy",
    },
    features: [
      "Triple compound feed prevents layer slippage",
      "Safety clutch to prevent hook damage",
      "Extra high presser foot clearance (16mm)",
      "Reverse stitch toggle lever",
    ],
    svgType: "lockstitch",
    image: "/sellopal-cream.png",
  },
  {
    id: "arjan-a100",
    name: "Arjan A100 - Heritage Royal Lockstitch",
    brand: "Arjan",
    category: "sewing",
    tagline: "Classic Precision Manual & Motorized Sewing Machine",
    desc: "A stunning masterpiece of heritage engineering. Finished in a high-gloss royal blue coat with fine gold ornamentation, this machine is perfect for high-precision tailoring, boutique creators, and lightweight to medium upholstery.",
    specs: {
      "Max Speed": "2,000 RPM",
      "Stitch Length": "0 - 5 mm",
      "Cabinet/Case": "Integrated Wooden Base Box",
      "Body Finish": "Glossy Royal Blue & Gold Deco",
      "Fabric Weight": "Light to Medium",
    },
    features: [
      "Rigid cast-iron design ensures low vibration",
      "Manual hand-crank and electric motor dual operation",
      "Drop feed mechanism for free-motion embroidery",
      "Includes a premium vintage-style carrying case",
    ],
    svgType: "lockstitch",
    image: "/arjan-blue.png",
  },
  {
    id: "arjan-s200",
    name: "Arjan S200 - Pro Charcoal Lockstitch",
    brand: "Arjan",
    category: "sewing",
    tagline: "Heavy-Duty High-Performance Stitching Machine",
    desc: "Built for professional tailors and boutique creators. The S200 features a rugged dark slate cast body with vibrant red highlights, high-speed oil-wicking lubrication, and hardened steel components to handle heavier fabrics like denims and canvases.",
    specs: {
      "Max Speed": "3,000 RPM",
      "Stitch Length": "0 - 7 mm",
      "Presser Lift": "6 mm (Hand) / 10 mm (Knee)",
      "Needle System": "DBx1 14-21#",
      "Fabric Weight": "Medium to Heavy",
    },
    features: [
      "Heavy duty shuttle hook resists thread jamming",
      "Optimized needle-bar stroke for thick layers",
      "Vibration-isolated base mounting structure",
      "Includes a bright adjustable LED work lamp",
    ],
    svgType: "lockstitch",
    image: "/arjan-grey.png",
  },
  {
    id: "sellopal-o3",
    name: "Sellopal O3 - Classic Heritage Overlock",
    brand: "Sellopal",
    category: "overlock",
    tagline: "Industrial 3-Thread Edge Trimming & Seaming Machine",
    desc: "A legendary heritage workhorse from Sellopal. Cast-iron frame finished in a classic industrial grey lacquer with chrome wheel and safety guards. Delivers high-precision edge-finishing, trimming, and seaming for light to medium fabrics.",
    specs: {
      "Max Speed": "5,500 RPM",
      "Stitch Width": "3.5 mm",
      "Stitch Length": "1.5 - 4 mm",
      "Number of Threads": "3",
      "Body Finish": "Vintage Industrial Grey Enamel",
    },
    features: [
      "Rigid vibration-damping heavy cast chassis",
      "Integrated manual lever and needle control assembly",
      "Classic steel tension dial calibrators",
      "Reliable manual & motor synchronization system",
    ],
    svgType: "overlock",
    image: "/sellopal-overlock.png",
  },
  {
    id: "arjan-o6",
    name: "Arjan O6 - High-Speed Industrial Overlock",
    brand: "Arjan",
    category: "overlock",
    tagline: "Heavy-Duty 3-Thread Industrial Overlocker",
    desc: "Engineered by Arjan for high-performance edge finishes. Finished in an elegant textured slate black enamel, featuring hardened alloy loopers, micro-adjustable stitch length, and advanced thread tension dials to handle thick woven fabrics easily.",
    specs: {
      "Max Speed": "6,000 RPM",
      "Stitch Width": "4.0 mm",
      "Stitch Length": "1.5 - 5 mm",
      "Number of Threads": "3",
      "Fabric Weight": "Medium to Heavy Woven",
    },
    features: [
      "Textured slate black powder coating for durability",
      "Dual knife trimming blades with micro-honed steel",
      "Differential feed dog adjustment levers",
      "Optimized oil-wicking lubrication to prevent leaks",
    ],
    svgType: "overlock",
    image: "/arjan-overlock.png",
  },
  {
    id: "sellopal-o4",
    name: "Sellopal Overlock O4 - High-Speed 4-Thread",
    brand: "Sellopal",
    category: "overlock",
    tagline: "High-Speed Rim-seaming Safety Stitch Machine",
    desc: "A industry workhorse running up to 7000 RPM. Designed for sewing, trimming, and edge-finishing knitwear and stretch fabrics with precise elastic tension control.",
    specs: {
      "Max Speed": "7,000 RPM",
      "Number of Needles": "2",
      "Number of Threads": "4",
      "Overedge Width": "4 mm",
      "Feed Ratio": "0.7 - 2.0 Differential",
    },
    features: [
      "Micro-lubrication system prevents oil stains",
      "Fully enclosed needle bar chamber",
      "Adjustable feed dog height and angle",
      "High temperature needle cooling fan",
    ],
    svgType: "overlock",
  },
  {
    id: "sellopal-o5",
    name: "Sellopal Overlock O5 - Heavy Safety Stitch",
    brand: "Sellopal",
    category: "overlock",
    tagline: "5-Thread Heavy Duty Overlock Machine",
    desc: "Specifically configured for denim, canvas, and heavy woven fabrics. Features an independent chainstitch needle plus overlock loopers for extra strong joints.",
    specs: {
      "Max Speed": "6,500 RPM",
      "Number of Needles": "2",
      "Number of Threads": "5",
      "Seam Width": "5 + 5 mm Double Stitch",
      "Lubrication": "Automatic Oil Filter Pump",
    },
    features: [
      "Dual safety stitch for reinforcement",
      "Teflon-coated presser foot assembly",
      "Optimized needle thread intake paths",
      "Heavy duty looper assembly",
    ],
    svgType: "overlock",
  },
  {
    id: "arjan-hook",
    name: "Arjan DLC Rotary Hook Assembly",
    brand: "Arjan",
    category: "parts",
    tagline: "Diamond-Like Carbon Coated Lockstitch Hook",
    desc: "A premium replacement hook manufactured with aerospace-grade metallurgy and a DLC coating to minimize friction, heat generation, and oil dependency at extreme speeds.",
    specs: {
      "Material": "Carbon-Tempered Alloy Steel",
      "Coating": "DLC (Diamond-Like Carbon)",
      "Precision Tolerance": "< 0.005 mm",
      "Operating Temp": "Reduced by up to 25°C",
      "Lubrication Need": "Minimal / Semi-Dry",
    },
    features: [
      "Micro-polished thread guide channels",
      "Extremely high wear resistance (Vickers 3000HV)",
      "Universal fitting for Juki, Brother, and Sellopal S700",
      "Increases looper lifetime by 300%",
    ],
    svgType: "part-hook",
  },
  {
    id: "arjan-gear",
    name: "Arjan Precision Bevel Gear Set",
    brand: "Arjan",
    category: "parts",
    tagline: "Helical Industrial Transmission Gear Unit",
    desc: "CNC-milled helical gears matched in pairs for perfect contact angles. Built for timing synchronization and ultra-quiet operation under high-stress stitching loads.",
    specs: {
      "Material": "Carburized Steel (Case Hardened)",
      "Timing Alignment": "Perfect Helical Mesh",
      "Hardness Profile": "HRC 58-62",
      "Tooth Configuration": "Precision CNC-Ground Helical Teeth",
    },
    features: [
      "Eliminates gear-lash play",
      "Drastically reduces mechanical running noise",
      "Matches factory specifications for high speed sewing",
      "Set includes drive & pinion gear",
    ],
    svgType: "part-gear",
  },
];

// Product Schematic Drawing Renderer
function ProductSchematic({ type }: { type: Product["svgType"] }) {
  if (type === "lockstitch") {
    return (
      <svg className="w-full h-full text-brand-blue/35 group-hover:text-brand-orange/60 transition-colors duration-500" viewBox="0 0 200 150" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20 120 h160 v10 H20 z" />
        <path d="M40 120 V50 c0-15 15-20 30-20 h80 c15 0 20 10 20 20 v30" />
        <path d="M170 80 v40" />
        <circle cx="170" cy="50" r="15" strokeDasharray="3 3" />
        <line x1="170" y1="50" x2="185" y2="50" />
        <path d="M90 30 h30 v15 h-30 z" />
        <circle cx="105" cy="37.5" r="3" fill="currentColor" />
        <path d="M52 120 l3-50" strokeDasharray="4 4" />
        <line x1="100" y1="120" x2="100" y2="130" />
        <circle cx="100" cy="125" r="2" fill="currentColor" />
      </svg>
    );
  }
  if (type === "overlock") {
    return (
      <svg className="w-full h-full text-brand-orange/35 group-hover:text-brand-blue/60 transition-colors duration-500" viewBox="0 0 200 150" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M30 110 h140 v15 H30 z" />
        <path d="M50 110 V60 c0-10 10-15 20-15 h70 v65" />
        <path d="M140 45 V30 h15 v35" />
        <line x1="110" y1="45" x2="110" y2="110" strokeDasharray="5 5" />
        <path d="M80 60 h30 v20 H80 z" />
        <circle cx="95" cy="70" r="5" strokeDasharray="2 2" />
        <path d="M110 95 l15 15 h15" />
      </svg>
    );
  }
  if (type === "part-hook") {
    return (
      <svg className="w-full h-full text-brand-blue/35 group-hover:text-brand-orange/60 transition-colors duration-500" viewBox="0 0 200 150" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="100" cy="75" r="40" />
        <circle cx="100" cy="75" r="25" strokeDasharray="4 4" />
        <path d="M135 60 c10 5 15 15 10 25 l-10 -5 z" fill="currentColor" />
        <circle cx="100" cy="75" r="8" />
        <line x1="60" y1="75" x2="140" y2="75" strokeDasharray="6 6" />
        <line x1="100" y1="35" x2="100" y2="115" strokeDasharray="6 6" />
      </svg>
    );
  }
  return (
    <svg className="w-full h-full text-brand-orange/35 group-hover:text-brand-blue/60 transition-colors duration-500" viewBox="0 0 200 150" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="100" cy="75" r="30" />
      <circle cx="100" cy="75" r="45" strokeDasharray="2 2" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 360) / 12;
        const x2 = Number((100 + 40 * Math.cos((angle * Math.PI) / 180)).toFixed(4));
        const y2 = Number((75 + 40 * Math.sin((angle * Math.PI) / 180)).toFixed(4));
        return (
          <line
            key={i}
            x1="100"
            y1="75"
            x2={x2}
            y2={y2}
          />
        );
      })}
      <circle cx="100" cy="75" r="10" fill="#FAF9F5" />
    </svg>
  );
}

export default function Products() {
  const [activeTab, setActiveTab] = useState<"all" | "sewing" | "overlock" | "parts">("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const scrollAmount = 372; // card width (340px) + gap (32px)
      sliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const filteredProducts = productsData.filter(
    (product) => activeTab === "all" || product.category === activeTab
  );

  const tabItems = [
    { id: "all", label: "All Equipment" },
    { id: "sewing", label: "Sewing Machines" },
    { id: "overlock", label: "Overlock Machines" },
    { id: "parts", label: "Spare Parts" },
  ];

  return (
    <section id="products" className="relative pt-24 sm:pt-32 pb-0 sm:pb-0 bg-[#FAF9F5] overflow-hidden">
      {/* Dynamic light blob */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-blue/6 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-blue">
              Our Products
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground font-sans">
              Precision Machined <br />
              <span className="text-gradient-silver font-light">Product Catalog</span>
            </h2>
          </div>

          {/* Premium Tab Buttons */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white border border-stone-200/60 shadow-sm self-start md:self-end">
            {tabItems.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${activeTab === tab.id
                    ? "bg-brand-blue text-white shadow-md"
                    : "text-soft-silver hover:text-foreground hover:bg-stone-50"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Slider Container */}
        <div className="relative group/slider px-4 -mx-4">
          {/* Left Arrow Button */}
          <button
            onClick={() => scrollSlider("left")}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/90 border border-[#D4AF37]/25 hover:border-brand-blue hover:text-brand-blue shadow-lg hover:shadow-brand-blue/15 flex items-center justify-center text-soft-silver hover:scale-105 active:scale-95 transition-all duration-300 opacity-0 group-hover/slider:opacity-100 hidden md:flex"
            aria-label="Scroll left"
          >
            <ChevronLeft size={22} strokeWidth={2.5} />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={() => scrollSlider("right")}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/90 border border-[#D4AF37]/25 hover:border-brand-blue hover:text-brand-blue shadow-lg hover:shadow-brand-blue/15 flex items-center justify-center text-soft-silver hover:scale-105 active:scale-95 transition-all duration-300 opacity-0 group-hover/slider:opacity-100 hidden md:flex"
            aria-label="Scroll right"
          >
            <ChevronRight size={22} strokeWidth={2.5} />
          </button>

          {/* Slider Content Wrapper */}
          <div
            ref={sliderRef}
            className="flex gap-8 overflow-x-auto pb-10 pt-2 scroll-smooth snap-x snap-mandatory no-scrollbar"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="w-[340px] flex-shrink-0 snap-start group relative rounded-3xl glassmorphism border border-[#D4AF37]/15 hover:border-brand-blue/35 overflow-hidden transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Visual Blueprint / Schematic Container */}
                  <div className="relative h-64 bg-gradient-to-b from-stone-50 to-transparent p-8 flex items-center justify-center border-b border-stone-200/60 overflow-hidden">
                    <div className="absolute inset-0 bg-[#D4AF37]/[0.02] pointer-events-none" />

                    {/* Subtle technical dimension labels */}
                    <div className="absolute top-4 left-4 font-mono text-[9px] text-stone-400 select-none">
                      {product.image ? "PHOTOGRAPHIC RECORD" : "CALIBRATION: MICRON-UNIT"}
                    </div>
                    <div className="absolute bottom-4 right-4 font-mono text-[9px] text-stone-400 select-none">
                      {product.image ? `MODEL: ${product.id.toUpperCase()}` : `CAD: REF-GJS-${product.id.toUpperCase()}`}
                    </div>

                    {/* Render real image or schematic design SVG */}
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-[90%] max-w-[90%] object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <ProductSchematic type={product.svgType} />
                    )}
                  </div>

                  {/* Info and CTA */}
                  <div className="p-6 sm:p-8 flex flex-col gap-4 flex-grow justify-between">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${product.brand === "Sellopal" ? "text-brand-blue" : "text-brand-orange"
                          }`}>
                          {product.brand} Brand
                        </span>
                        <span className="text-[10px] font-mono text-soft-silver/70">
                          {product.category.toUpperCase()}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-foreground group-hover:text-brand-blue transition-colors duration-300">
                        {product.name}
                      </h3>

                      <p className="text-xs text-soft-silver/95 font-light line-clamp-2 leading-relaxed">
                        {product.tagline}
                      </p>
                    </div>

                    {/* Quick View Button */}
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-foreground border border-[#D4AF37]/35 hover:border-brand-blue hover:bg-brand-blue/10 transition-all duration-300"
                    >
                      <Eye size={14} />
                      <span>Quick View Spec</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Modal - Quick View */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/55 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl glassmorphism border border-[#D4AF37]/25 shadow-2xl p-6 sm:p-10 z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-stone-100 text-soft-silver hover:text-foreground transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mt-4">
                {/* Left Side: Large blueprint / image render */}
                <div className="md:col-span-5 aspect-square rounded-2xl bg-[#FAF9F5] border border-stone-200 p-8 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-4 left-4 font-mono text-[9px] text-stone-400">
                    {selectedProduct.image ? "PRODUCT PROFILE" : "DETAILED ASSEMBLY DIAGRAM"}
                  </div>
                  {selectedProduct.image ? (
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="max-h-[95%] max-w-[95%] object-contain drop-shadow-2xl"
                    />
                  ) : (
                    <ProductSchematic type={selectedProduct.svgType} />
                  )}
                </div>

                {/* Right Side: Specifications */}
                <div className="md:col-span-7 flex flex-col gap-6">
                  <div>
                    <span className={`text-[10px] font-extrabold uppercase tracking-widest ${selectedProduct.brand === "Sellopal" ? "text-brand-blue" : "text-brand-orange"
                      }`}>
                      {selectedProduct.brand} Series
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground mt-1">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-sm font-semibold text-soft-silver mt-1 italic">
                      {selectedProduct.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-soft-silver font-light leading-relaxed">
                    {selectedProduct.desc}
                  </p>

                  {/* Spec Sheet Table */}
                  <div className="flex flex-col gap-2">
                    <h4 className="text-xs uppercase tracking-wider text-foreground font-bold font-mono">
                      Technical Spec Sheet
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                      {Object.entries(selectedProduct.specs).map(([key, val]) => (
                        <div key={key} className="flex justify-between p-3 rounded-lg bg-stone-50/60 border border-stone-200">
                          <span className="text-xs font-medium text-soft-silver/80">{key}</span>
                          <span className="text-xs font-semibold text-foreground font-mono">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Highlights checklist */}
                  <div className="flex flex-col gap-2">
                    <h4 className="text-xs uppercase tracking-wider text-foreground font-bold font-mono">
                      Key Highlights & Standards
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                      {selectedProduct.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2">
                          <Check size={14} className="text-brand-blue mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-soft-silver">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* WhatsApp CTA */}
                  <a
                    href={`https://wa.me/919988023982?text=I%20am%20interested%20in%20your%20product%3A%20${encodeURIComponent(selectedProduct.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full py-4 mt-2 rounded-xl text-sm font-semibold uppercase tracking-wider text-white bg-foreground hover:bg-brand-blue transition-all duration-300 shadow-md hover:shadow-brand-blue/30"
                  >
                    <MessageCircle size={18} />
                    <span>Inquire About Pricing / WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

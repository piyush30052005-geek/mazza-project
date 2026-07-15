"use client";

import React from "react";
import { motion } from "framer-motion";
import { Product } from "@/data/products";
import { Sparkles, Leaf, ShieldCheck } from "lucide-react";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  // Fade-in animation variants for grid blocks
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <section className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-black/80 backdrop-blur-3xl overflow-hidden border-t border-white/5">
      {/* Decorative ambient lighting */}
      <div
        className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full blur-[180px] opacity-10 pointer-events-none"
        style={{ background: product.themeColor }}
      />
      <div
        className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full blur-[180px] opacity-10 pointer-events-none"
        style={{ background: product.themeColor }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header: Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 md:mb-28">
          {product.stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={cardVariants}
              className="glass-panel p-8 rounded-3xl flex flex-col justify-between h-[180px] hover:border-white/20 transition-all duration-500 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold uppercase tracking-wider text-white/50 group-hover:text-white/80 transition-colors">
                  {stat.label}
                </span>
                {idx === 0 && <Leaf className="w-5 h-5 opacity-60" style={{ color: product.themeColor }} />}
                {idx === 1 && <Sparkles className="w-5 h-5 opacity-60" style={{ color: product.themeColor }} />}
                {idx === 2 && <ShieldCheck className="w-5 h-5 opacity-60" style={{ color: product.themeColor }} />}
              </div>
              <span className="text-4xl md:text-5xl font-black tracking-tight text-white leading-none">
                {stat.val}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Two-Column Editorial layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Sourcing & Harvest details */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={cardVariants}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px]" style={{ backgroundColor: product.themeColor }} />
              <span className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: product.themeColor }}>
                Premium Sourcing
              </span>
            </div>
            <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {product.detailsSection.title}
            </h3>
            <p className="text-lg text-white/70 leading-relaxed font-light">
              {product.detailsSection.description}
            </p>

            {/* Quality pill badges */}
            <div className="flex flex-wrap gap-3 mt-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-semibold text-white/90">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                Ethically Harvested
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-semibold text-white/90">
                <div className="w-2 h-2 rounded-full bg-orange-400" />
                100% Traceable
              </div>
            </div>
          </motion.div>

          {/* Sizing / Freshness details */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={cardVariants}
            className="glass-panel p-8 md:p-12 rounded-[2rem] border-white/5 relative overflow-hidden group hover:border-white/10 transition-all duration-500"
          >
            {/* Soft gradient card background */}
            <div
              className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity duration-700 pointer-events-none"
              style={{
                backgroundImage: `radial-gradient(circle at 10% 20%, ${product.themeColor} 0%, transparent 80%)`,
              }}
            />

            <div className="flex flex-col gap-6 relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: product.themeColor }}>
                Innovation
              </span>
              <h4 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                {product.freshnessSection.title}
              </h4>
              <p className="text-base text-white/70 leading-relaxed font-light">
                {product.freshnessSection.description}
              </p>

              {/* Informative HPP checklist */}
              <div className="mt-4 flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-white/5 text-xs text-white">✓</div>
                  <p className="text-sm text-white/60">No heat pasteurization: active enzymes stay alive.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex items-center justify-center w-5 h-5 rounded-full bg-white/5 text-xs text-white">✓</div>
                  <p className="text-sm text-white/60">High-pressure processing protects nutrients and natural color.</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

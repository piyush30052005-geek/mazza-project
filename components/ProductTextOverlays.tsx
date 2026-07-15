"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
  product: Product;
  scrollYProgress: MotionValue<number>;
}

export default function ProductTextOverlays({
  product,
  scrollYProgress,
}: ProductTextOverlaysProps) {
  // Section 1: Intro (0% - 20%)
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.22], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.15, 0.22], [0, 0, -60]);

  // Section 2: Key USP (22% - 45%)
  const opacity2 = useTransform(scrollYProgress, [0.18, 0.26, 0.4, 0.48], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.18, 0.26, 0.4, 0.48], [60, 0, 0, -60]);

  // Section 3: Health & Ingredients (48% - 72%)
  const opacity3 = useTransform(scrollYProgress, [0.45, 0.53, 0.67, 0.75], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.45, 0.53, 0.67, 0.75], [60, 0, 0, -60]);

  // Section 4: Outro / Slogan (75% - 95%)
  const opacity4 = useTransform(scrollYProgress, [0.72, 0.8, 0.92, 1.0], [0, 1, 1, 0]);
  const y4 = useTransform(scrollYProgress, [0.72, 0.8, 0.92, 1.0], [60, 0, 0, -60]);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-10">
      {/* Scroll indicator overlay at bottom of first section */}
      <motion.div
        style={{
          opacity: useTransform(scrollYProgress, [0, 0.08], [1, 0]),
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-[0.25em] text-white/50">Scroll to Explore</span>
        <div className="w-[20px] h-[34px] border-2 border-white/30 rounded-full flex justify-center p-[4px]">
          <div className="w-[6px] h-[6px] bg-white rounded-full animate-scroll-indicator" />
        </div>
      </motion.div>

      {/* Grid container to position overlays next to the canvas */}
      <div className="w-full h-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2">
        {/* Empty left side on desktop since sticky canvas is on the left */}
        <div className="hidden md:block" />

        {/* Scroll overlay contents on the right side */}
        <div className="relative w-full h-full flex flex-col justify-center items-start">
          
          {/* Section 1: Intro */}
          <motion.div
            style={{ opacity: opacity1, y: y1 }}
            className="absolute pr-4 max-w-md flex flex-col gap-4 py-8 pointer-events-auto"
          >
            <span
              className="text-xs uppercase font-bold tracking-[0.3em]"
              style={{ color: product.themeColor }}
            >
              Pure Nutrition
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-none">
              {product.section1.title}
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-medium">
              {product.section1.subtitle}
            </p>
          </motion.div>

          {/* Section 2: Detailed USP */}
          <motion.div
            style={{ opacity: opacity2, y: y2 }}
            className="absolute pr-4 max-w-md flex flex-col gap-4 py-8 pointer-events-auto"
          >
            <span
              className="text-xs uppercase font-bold tracking-[0.3em]"
              style={{ color: product.themeColor }}
            >
              Handcrafted Taste
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {product.section2.title}
            </h2>
            <p className="text-base md:text-lg text-white/70">
              {product.section2.subtitle}
            </p>
          </motion.div>

          {/* Section 3: Ingredients & Health */}
          <motion.div
            style={{ opacity: opacity3, y: y3 }}
            className="absolute pr-4 max-w-md flex flex-col gap-4 py-8 pointer-events-auto"
          >
            <span
              className="text-xs uppercase font-bold tracking-[0.3em]"
              style={{ color: product.themeColor }}
            >
              Nutrient Lock
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {product.section3.title}
            </h2>
            <p className="text-base md:text-lg text-white/70">
              {product.section3.subtitle}
            </p>
          </motion.div>

          {/* Section 4: Pure Slogan */}
          <motion.div
            style={{ opacity: opacity4, y: y4 }}
            className="absolute pr-4 max-w-md flex flex-col gap-4 py-8 pointer-events-auto"
          >
            <span
              className="text-xs uppercase font-bold tracking-[0.3em]"
              style={{ color: product.themeColor }}
            >
              100% Authentic
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-none">
              {product.section4.title || "Nothing Hidden."}
            </h2>
            <p className="text-base md:text-lg text-white/70">
              {product.description}
            </p>
            {/* Dynamic Features List inside the storytelling overlay */}
            <div className="flex flex-wrap gap-2 mt-2">
              {product.features.map((feat, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs rounded-full bg-white/10 border border-white/10 text-white font-semibold backdrop-blur-sm"
                >
                  {feat}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import ProductDetails from "@/components/ProductDetails";
import BuyNowSection from "@/components/BuyNowSection";
import Footer from "@/components/Footer";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeProduct = products[currentIndex];

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Scroll mapping for the scrollytelling section
  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"],
  });

  // Dynamic CSS variables transition
  useEffect(() => {
    if (activeProduct) {
      document.documentElement.style.setProperty(
        "--background-gradient",
        activeProduct.gradient
      );
      document.documentElement.style.setProperty(
        "--theme-color",
        activeProduct.themeColor
      );
    }
  }, [activeProduct]);

  // Reset scroll to top when flavor changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [currentIndex]);

  const handleNextFlavor = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const handlePrevFlavor = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const nextProduct = products[(currentIndex + 1) % products.length];

  return (
    <div className="relative min-h-screen text-white font-outfit select-none">
      {/* Navigation Header */}
      <Navbar themeColor={activeProduct.themeColor} />

      {/* Main Orchestrator Wrapper with transitions */}
      <AnimatePresence mode="wait">
        <motion.main
          key={activeProduct.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full"
        >
          {/* Scroll-bound Image Sequence & Copy Section */}
          <div ref={scrollContainerRef} className="relative w-full">
            <ProductBottleScroll
              product={activeProduct}
              scrollYProgress={scrollYProgress}
            />
            <ProductTextOverlays
              product={activeProduct}
              scrollYProgress={scrollYProgress}
            />
          </div>

          {/* Sourcing details & Stats Section */}
          <div id="details-section">
            <ProductDetails product={activeProduct} />
          </div>

          {/* Interactive Buy Now Card Section */}
          <div id="checkout-section">
            <BuyNowSection product={activeProduct} />
          </div>

          {/* Large Slanted-Edge CTA to go to next flavor */}
          <div
            onClick={handleNextFlavor}
            className="relative w-full h-[280px] overflow-hidden cursor-pointer group border-t border-white/5 bg-black"
          >
            {/* Background Slanted slice transitioning from active theme color */}
            <div
              className="absolute inset-0 skew-y-3 origin-bottom-left scale-110 opacity-20 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700"
              style={{
                background: `linear-gradient(135deg, ${activeProduct.themeColor} 0%, ${nextProduct.themeColor} 100%)`,
              }}
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 relative z-10 text-center px-6">
              <span className="text-xs uppercase tracking-[0.30em] text-white/50 group-hover:text-white/80 transition-colors">
                Continue the Flavor Journey
              </span>
              <h3 className="text-3xl md:text-5xl font-black text-white flex items-center gap-2">
                Discover {nextProduct.name}
                <ChevronRight className="w-8 h-8 md:w-12 md:h-12 group-hover:translate-x-3 transition-transform duration-500" style={{ color: nextProduct.themeColor }} />
              </h3>
              <p className="text-sm text-white/40 max-w-sm italic">
                &ldquo;{nextProduct.subName}&rdquo; — {nextProduct.description}
              </p>
            </div>
          </div>
        </motion.main>
      </AnimatePresence>

      {/* Floating Side Arrow Controls (Desktop only) */}
      <div className="hidden lg:block">
        <button
          onClick={handlePrevFlavor}
          className="fixed left-6 top-1/2 -translate-y-1/2 z-40 w-14 h-14 rounded-full glass-panel border-white/10 hover:border-white/20 active:scale-95 flex items-center justify-center group transition-all duration-300"
          aria-label="Previous flavor"
        >
          <ArrowLeft className="w-5 h-5 text-white/60 group-hover:text-white group-hover:-translate-x-0.5 transition-all" />
        </button>
        <button
          onClick={handleNextFlavor}
          className="fixed right-6 top-1/2 -translate-y-1/2 z-40 w-14 h-14 rounded-full glass-panel border-white/10 hover:border-white/20 active:scale-95 flex items-center justify-center group transition-all duration-300"
          aria-label="Next flavor"
        >
          <ArrowRight className="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
        </button>
      </div>

      {/* Floating Pill Navigation Menu (Bottom-Center) */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 px-4 py-3 rounded-2xl glass-panel border-white/10 shadow-2xl flex items-center gap-2 max-w-[90vw] overflow-x-auto">
        {products.map((prod, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={prod.id}
              onClick={() => setCurrentIndex(idx)}
              className="relative px-4 py-2 text-xs md:text-sm font-bold uppercase tracking-wider transition-colors duration-500 rounded-xl focus:outline-none"
              style={{ color: isActive ? "#000000" : "rgba(255,255,255,0.6)" }}
            >
              {/* Dynamic sliding color background indicator */}
              {isActive && (
                <motion.div
                  layoutId="activePill"
                  className="absolute inset-0 rounded-xl z-[-1]"
                  style={{ backgroundColor: activeProduct.themeColor }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {prod.name.split(" ")[1] || prod.name}
            </button>
          );
        })}
      </div>

      {/* Global Brand Footer */}
      <Footer />
    </div>
  );
}

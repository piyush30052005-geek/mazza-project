"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface NavbarProps {
  themeColor: string;
}

export default function Navbar({ themeColor }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToCheckout = () => {
    const buySection = document.getElementById("checkout-section");
    if (buySection) {
      buySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled
          ? "bg-black/60 backdrop-blur-2xl border-white/5 py-4"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Branding: SVG lightning/banana + text */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="relative w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-tr from-orange-500 to-pink-500 shadow-md group-hover:scale-105 transition-transform duration-300">
            <svg
              className="w-5 h-5 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Custom lightning banana SVG path */}
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
            <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          <span className="text-xl font-black tracking-tight text-white flex items-center">
            NANO{" "}
            <span
              className="ml-1.5 font-bold bg-gradient-to-r from-orange-500 via-rose-500 to-pink-500 text-transparent bg-clip-text"
              style={{
                filter: "drop-shadow(0 2px 8px rgba(239, 68, 68, 0.2))",
              }}
            >
              BANANA
            </span>
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wider text-white/60">
          <a href="#" className="hover:text-white transition-colors duration-300">Overview</a>
          <a href="#details-section" className="hover:text-white transition-colors duration-300">Harvest</a>
          <a href="#checkout-section" className="hover:text-white transition-colors duration-300">Flavors</a>
          <a href="#" className="hover:text-white transition-colors duration-300">HPP Press</a>
        </nav>

        {/* Pre-order Glowing Call to Action */}
        <button
          onClick={scrollToCheckout}
          className="relative px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest text-white border border-white/10 overflow-hidden group shadow-lg active:scale-95 transition-all duration-300"
        >
          {/* Glowing backlights */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-500 blur-md"
            style={{ backgroundColor: themeColor }}
          />
          <div
            className="absolute inset-0 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out"
            style={{ backgroundColor: `${themeColor}20` }}
          />

          <span className="relative z-10 flex items-center gap-1.5">
            Order Chilled
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </span>
        </button>

      </div>
    </motion.header>
  );
}

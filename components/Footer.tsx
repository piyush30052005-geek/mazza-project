"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="w-full py-20 px-6 bg-neutral-950 border-t border-white/5 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        
        {/* Brand Description Column */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-tr from-orange-500 to-pink-500">
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <span className="text-lg font-black tracking-tight text-white">
              NANO <span className="bg-gradient-to-r from-orange-500 to-rose-500 text-transparent bg-clip-text">BANANA</span>
            </span>
          </div>
          <p className="text-sm text-neutral-500 leading-relaxed font-light">
            Crafting the next generation of cold pressed, bio-available raw elixirs. 100% organic, never pasteurized.
          </p>
          {/* Social Links */}
          <div className="flex gap-4">
            <a href="#" className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 text-neutral-400 hover:text-white transition-all duration-300" aria-label="Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 text-neutral-400 hover:text-white transition-all duration-300" aria-label="Twitter">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
            <a href="#" className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 text-neutral-400 hover:text-white transition-all duration-300" aria-label="Email">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </a>
          </div>
        </div>

        {/* Shop Column */}
        <div className="flex flex-col gap-4">
          <h5 className="text-xs uppercase tracking-[0.25em] text-neutral-400 font-bold">Shop Box</h5>
          <ul className="flex flex-col gap-3 text-sm text-neutral-500">
            <li><a href="#" className="hover:text-white transition-colors duration-300">Cream Mango Box</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Dutch Chocolate Box</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Ruby Pomegranate Box</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Nano Sampler Pack</a></li>
          </ul>
        </div>

        {/* Support Column */}
        <div className="flex flex-col gap-4">
          <h5 className="text-xs uppercase tracking-[0.25em] text-neutral-400 font-bold">Pressery</h5>
          <ul className="flex flex-col gap-3 text-sm text-neutral-500">
            <li><a href="#" className="hover:text-white transition-colors duration-300">Our Sourcing Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">High Pressure Processing</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Next-Day Shipping Cities</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Contact / Support</a></li>
          </ul>
        </div>

        {/* Newsletter Signup Column */}
        <div className="flex flex-col gap-4">
          <h5 className="text-xs uppercase tracking-[0.25em] text-neutral-400 font-bold">Stay Updated</h5>
          <p className="text-sm text-neutral-500 leading-normal font-light">
            Subscribe for early product releases, HPP recipes, and subscriber-only flash sales.
          </p>
          <form onSubmit={handleSubmit} className="flex gap-2 w-full mt-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 focus:border-orange-500 focus:bg-white/[0.08] outline-none text-sm text-white placeholder-neutral-600 transition-all duration-300"
            />
            <button
              type="submit"
              className="px-4 rounded-xl bg-white hover:bg-neutral-200 text-black flex items-center justify-center transition-colors duration-300 active:scale-95"
            >
              {subscribed ? "Done" : <ArrowRight className="w-4 h-4" />}
            </button>
          </form>
          {subscribed && (
            <p className="text-[10px] text-green-400 font-bold uppercase tracking-wider animate-pulse">
              ✓ Subscribed! Welcome to the press.
            </p>
          )}
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-neutral-600 gap-4">
        <p>© {new Date().getFullYear()} Nano Banana Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">FSSAI License</a>
        </div>
      </div>
    </footer>
  );
}

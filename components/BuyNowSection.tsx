"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/data/products";
import { ShoppingBag, Truck, RotateCcw, Plus, Minus, CheckCircle } from "lucide-react";

interface BuyNowSectionProps {
  product: Product;
}

export default function BuyNowSection({ product }: BuyNowSectionProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);

  // Extract base numerical price (removes currency symbols)
  const basePrice = parseInt(product.buyNowSection.price.replace(/[^\d]/g, ""), 10);
  const totalPrice = basePrice * quantity;

  const handleIncrement = () => setQuantity((prev) => Math.min(24, prev + 1));
  const handleDecrement = () => setQuantity((prev) => Math.max(1, prev - 1));

  const handleAddToCart = () => {
    if (isAdding || added) return;
    setIsAdding(true);
    // Simulate API request
    setTimeout(() => {
      setIsAdding(false);
      setAdded(true);
      setTimeout(() => setAdded(false), 3000);
    }, 1200);
  };

  return (
    <section className="relative w-full py-24 md:py-32 px-6 bg-black text-white overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[200px] opacity-[0.07] pointer-events-none"
        style={{ background: product.themeColor }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center flex flex-col items-center gap-4 mb-16">
          <span
            className="text-xs font-bold uppercase tracking-[0.3em] px-4 py-1.5 rounded-full bg-white/5 border border-white/10"
            style={{ color: product.themeColor, borderColor: `${product.themeColor}20` }}
          >
            Experience Premium Freshness
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-none">
            Get Yours Now.
          </h2>
          <p className="text-white/50 text-sm md:text-base max-w-md">
            Order fresh cold-pressed bottles crafted on demand. Preservative free, packed chilled.
          </p>
        </div>

        {/* Dynamic checkout card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Product Sizing Card */}
          <div className="glass-panel p-8 md:p-10 rounded-[2rem] flex flex-col justify-between hover:border-white/10 transition-all duration-500">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-white/40">Selected Flavor</span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white">{product.name}</h3>
              </div>

              {/* Processing Pills */}
              <div className="flex flex-wrap gap-2">
                {product.buyNowSection.processingParams.map((param, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/5 border border-white/10"
                    style={{ color: product.themeColor }}
                  >
                    {param}
                  </span>
                ))}
              </div>

              {/* Specs */}
              <div className="flex flex-col gap-4 py-4 border-y border-white/5">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white/40">Unit Size</span>
                  <span className="font-semibold text-white/95">{product.buyNowSection.unit}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white/40">Preservatives</span>
                  <span className="font-semibold text-white/95">0% Additives</span>
                </div>
              </div>
            </div>

            {/* Static pricing info */}
            <div className="mt-8 flex justify-between items-end">
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-white/40">Unit Price</span>
                <span className="text-3xl font-black text-white">{product.buyNowSection.price}</span>
              </div>
              <span className="text-xs text-white/30 italic">Taxes & Shipping computed at checkout</span>
            </div>
          </div>

          {/* Interactive Checkout Configurator */}
          <div className="glass-panel p-8 md:p-10 rounded-[2rem] border-white/10 flex flex-col justify-between bg-white/[0.02]">
            <div className="flex flex-col gap-8">
              
              {/* Quantity config */}
              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase tracking-widest text-white/40">Configure Quantity</span>
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleDecrement}
                    className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 active:scale-95 flex items-center justify-center transition-all duration-300"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4 text-white" />
                  </button>
                  <span className="text-2xl font-bold w-12 text-center select-none text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncrement}
                    className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 active:scale-95 flex items-center justify-center transition-all duration-300"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              {/* Delivery guarantees & policies */}
              <div className="flex flex-col gap-4 bg-black/40 p-5 rounded-2xl border border-white/5">
                <div className="flex gap-3 items-start">
                  <Truck className="w-5 h-5 flex-shrink-0 opacity-60 mt-0.5" style={{ color: product.themeColor }} />
                  <p className="text-xs text-white/60 leading-normal">
                    {product.buyNowSection.deliveryPromise}
                  </p>
                </div>
                <div className="flex gap-3 items-start border-t border-white/5 pt-3">
                  <RotateCcw className="w-5 h-5 flex-shrink-0 opacity-60 mt-0.5" style={{ color: product.themeColor }} />
                  <p className="text-xs text-white/60 leading-normal">
                    {product.buyNowSection.returnPolicy}
                  </p>
                </div>
              </div>

            </div>

            {/* Total Price & Add to Cart button */}
            <div className="mt-8 flex flex-col gap-4">
              <div className="flex justify-between items-end">
                <span className="text-sm text-white/50 font-medium">Subtotal Amount</span>
                <span className="text-3xl md:text-4xl font-black tracking-tight text-white leading-none">
                  ₹{totalPrice}
                </span>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={handleAddToCart}
                disabled={isAdding}
                className="w-full h-14 rounded-2xl font-bold text-black text-sm uppercase tracking-widest relative overflow-hidden transition-all duration-500 active:scale-[0.98] disabled:opacity-90 shadow-xl"
                style={{
                  background: `linear-gradient(90deg, ${product.themeColor} 0%, #FFFFFF 180%)`,
                }}
              >
                <div className="absolute inset-0 bg-white/20 hover:opacity-100 opacity-0 transition-opacity duration-300" />
                <div className="relative z-10 flex items-center justify-center gap-2">
                  <AnimatePresence mode="wait">
                    {isAdding ? (
                      <motion.div
                        key="adding"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2"
                      >
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Adding to box...
                      </motion.div>
                    ) : added ? (
                      <motion.div
                        key="added"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4 text-black" />
                        Added successfully
                      </motion.div>
                    ) : (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2"
                      >
                        <ShoppingBag className="w-4 h-4 text-black" />
                        Add to Chilled Box
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

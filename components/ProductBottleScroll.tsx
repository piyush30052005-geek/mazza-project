"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { useMotionValueEvent, MotionValue } from "framer-motion";
import { Product } from "@/data/products";

interface ProductBottleScrollProps {
  product: Product;
  scrollYProgress: MotionValue<number>;
}

export default function ProductBottleScroll({
  product,
  scrollYProgress,
}: ProductBottleScrollProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);

  const frameCount = product.id === "mango" ? 144 : 120;

  // Preload images whenever flavor changes
  useEffect(() => {
    // Helper to resolve the correct image paths
    const getFrameUrl = (idx: number) => {
      if (product.id === "mango") {
        const padded = String(idx).padStart(3, "0");
        return `${product.folderPath}/ezgif-frame-${padded}.jpg`;
      }
      // Fallback default for other flavors (1.webp to 120.webp)
      return `${product.folderPath}/${idx}.webp`;
    };

    setImagesLoaded(false);
    setLoadProgress(0);
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    // We start frame count from 1 to frameCount
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / frameCount) * 100));
        if (loadedCount === frameCount) {
          setImages(loadedImages);
          setImagesLoaded(true);
        }
      };
      img.onerror = () => {
        // Fallback placeholder if image is missing to prevent infinite loading in dev
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / frameCount) * 100));
        if (loadedCount === frameCount) {
          setImages(loadedImages);
          setImagesLoaded(true);
        }
      };
      loadedImages.push(img);
    }
  }, [product.id, product.folderPath, frameCount]);

  // Render function that draws the current frame image onto the canvas
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    const img = images[frameIndex];
    if (!img) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Responsive Canvas Resizing with devicePixelRatio (Retina Support)
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, rect.width, rect.height);

    // CSS-like "contain" fit inside the canvas bounds
    const imgWidth = img.width || 800;
    const imgHeight = img.height || 1000;
    const canvasWidth = rect.width;
    const canvasHeight = rect.height;

    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth = canvasWidth;
    let drawHeight = canvasHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      drawHeight = canvasHeight;
      drawWidth = canvasHeight * imgRatio;
      offsetX = (canvasWidth - drawWidth) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, [images]);

  // Listen to scroll events and interpolate frame indexes
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!imagesLoaded || images.length === 0) return;

    // Calculate index between 0 and frameCount - 1
    const frameIndex = Math.min(
      frameCount - 1,
      Math.max(0, Math.floor(latest * frameCount))
    );

    setCurrentFrameIndex(frameIndex);
  });

  // Redraw when frame index, images, or window resize changes
  useEffect(() => {
    if (imagesLoaded && images.length > 0) {
      requestAnimationFrame(() => drawFrame(currentFrameIndex));
    }
  }, [currentFrameIndex, imagesLoaded, drawFrame]);

  // Handle Window Resize to keep rendering crisp
  useEffect(() => {
    const handleResize = () => {
      if (imagesLoaded && images.length > 0) {
        requestAnimationFrame(() => drawFrame(currentFrameIndex));
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [currentFrameIndex, imagesLoaded, drawFrame]);

  return (
    <div className="sticky top-0 left-0 w-full h-screen flex items-center justify-center overflow-hidden pointer-events-none">
      {/* Loading Spinner overlay */}
      {!imagesLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-md z-50 transition-all duration-500 pointer-events-auto">
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="6"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke={product.themeColor}
                strokeWidth="6"
                fill="transparent"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 - (251.2 * loadProgress) / 100}
                className="transition-all duration-300 ease-out"
              />
            </svg>
            <span className="absolute text-sm font-semibold text-white tracking-wider">
              {loadProgress}%
            </span>
          </div>
          <p className="mt-4 text-xs font-semibold text-white/80 uppercase tracking-widest animate-pulse">
            Preloading {product.name}
          </p>
        </div>
      )}

      {/* Ambient background glow matching the product color */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-[150px] opacity-20 pointer-events-none transition-all duration-1000 ease-in-out"
        style={{
          background: product.themeColor,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* The drawing canvas */}
      <canvas
        ref={canvasRef}
        className={`w-full max-w-[85vh] h-[85vh] object-contain transition-opacity duration-700 ${
          imagesLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}


"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Example brand name & logo
const BRAND_NAME = "VX Couture";
const BRAND_LOGO = "✨"; // replace with your actual logo icon / image

const SplashScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2500); // 2.5 sec splash
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-black text-white z-50">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex flex-col items-center gap-4"
      >
        <div className="w-20 h-20 bg-white text-black flex items-center justify-center text-4xl font-bold rounded-full shadow-lg">
          {BRAND_LOGO}
        </div>
        <h1 className="text-3xl font-extrabold tracking-widest">{BRAND_NAME}</h1>
      </motion.div>
    </div>
  );
};

const AppHome: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      </AnimatePresence>

      {!showSplash && (
        <div className="min-h-screen bg-white">
          {/* Navigation */}
          <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between h-16">
                {/* Logo */}
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-black text-white rounded flex items-center justify-center text-xl font-bold">
                    {BRAND_LOGO}
                  </div>
                  <span className="font-extrabold text-gray-900">{BRAND_NAME}</span>
                </div>
                <div className="hidden md:flex gap-6 font-medium text-gray-700">
                  <button>Shop</button>
                  <button>Collections</button>
                  <button>About</button>
                  <button>Contact</button>
                </div>
                <button className="px-4 py-2 bg-black text-white rounded">
                  🛒 Cart (0)
                </button>
              </div>
            </div>
          </nav>

          {/* Hero Section */}
          <section className="bg-gray-50 border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
                  Elevate Your Style with {BRAND_NAME}
                </h1>
                <p className="text-lg text-gray-600">
                  Discover timeless fashion pieces crafted with precision and luxury.
                </p>
                <div className="flex gap-4">
                  <button className="px-6 py-3 bg-black text-white rounded hover:bg-gray-800">
                    Shop Now
                  </button>
                  <button className="px-6 py-3 border border-gray-400 rounded hover:bg-gray-100">
                    Explore Collection
                  </button>
                </div>
              </div>
              <div className="bg-white border rounded-lg p-6 shadow text-center">
                <div className="aspect-square bg-gray-100 flex items-center justify-center text-8xl">
                  👕
                </div>
                <h3 className="mt-4 font-bold text-gray-900">Signature Tee</h3>
                <p className="text-gray-600">$120.00</p>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-black text-white py-10 text-center">
            <p>© 2024 {BRAND_NAME}. All rights reserved.</p>
          </footer>
        </div>
      )}
    </>
  );
};

export default AppHome;

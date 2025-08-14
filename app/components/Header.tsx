"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "./motion";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      variants={fadeUp}
      initial="hidden"
      animate="show"
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white text-black shadow-md" : "bg-transparent text-white"
      }`}
    >
      <nav className="flex justify-between items-center px-6 md:px-16 py-4">
        {/* Logo */}
        <div
          className="text-2xl font-bold cursor-pointer"
          onClick={() => scrollToSection("#hero")}
        >
          Vignam
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection("#hero")}>Home</button>
          <button onClick={() => scrollToSection("#video")}>Video</button>
          <button onClick={() => scrollToSection("#about")}>About</button>

          {/* Search Input */}
          <div className="flex items-center border border-gray-300 rounded-full px-3">
            <input
              type="text"
              placeholder="Search products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="outline-none py-1.5 bg-transparent placeholder-gray-500"
            />
            <img src="/search_icon.svg" alt="search" className="w-4 h-4 ml-2" />
          </div>

          {/* Cart Icon */}
          <div className="relative cursor-pointer">
            <img src="/cart_icon.svg" alt="cart" className="w-6 opacity-80" />
            <span className="absolute -top-2 -right-3 text-xs text-black bg-white w-[18px] h-[18px] rounded-full flex items-center justify-center">
              0
            </span>
          </div>

          {/* CTA Button */}
          <button className="b text-black bg-gray-400 px-4 py-2 rounded-md hover:bg-amber-100 transition-colors">
            Login
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={() => setOpen(!open)} aria-label="Menu">
            <div className="w-6 h-0.5 bg-white mb-1"></div>
            <div className="w-6 h-0.5 bg-white mb-1"></div>
            <div className="w-6 h-0.5 bg-white"></div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white text-black shadow-md flex flex-col gap-2 px-5 py-4">
          <button onClick={() => { scrollToSection("#hero"); setOpen(false); }}>Home</button>
          <button onClick={() => { scrollToSection("#video"); setOpen(false); }}>Video</button>
          <button onClick={() => { scrollToSection("#about"); setOpen(false); }}>About</button>

          {/* Mobile Search */}
          <div className="flex items-center border border-gray-300 rounded-full px-3 mt-2">
            <input
              type="text"
              placeholder="Search products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="outline-none py-1.5 bg-transparent placeholder-gray-500 w-full"
            />
            <img src="/search_icon.svg" alt="search" className="w-4 h-4 ml-2" />
          </div>

          {/* Cart */}
          <div className="relative mt-2">
            <img src="/cart_icon.svg" alt="cart" className="w-6 opacity-80" />
            <span className="absolute -top-2 -right-3 text-xs text-white bg-blue-500 w-[18px] h-[18px] rounded-full flex items-center justify-center">
              3
            </span>
          </div>

          {/* CTA Button */}
          <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors mt-2">
            Get Started
          </button>
        </div>
      )}
    </motion.header>
  );
}

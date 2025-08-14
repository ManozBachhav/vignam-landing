"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeIn, staggerChildren } from "./motion"; // adjust path if needed
import Hero3D from "./Hero3D";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen  flex flex-col md:flex-row items-center justify-center px-6 pt-20"
    >
      {/* Left Side */}
      <motion.div
        className="flex-1"
        variants={staggerChildren(0.15)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h1
          variants={fadeUp}
          className="text-5xl font-bold mb-4"
        >
          Experience the Future
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="text-lg mb-6"
        >
          Immersive 3D and interactive experiences made simple.
        </motion.p>
        <motion.a
          href="#video"
          variants={fadeUp}
          className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 inline-block"
        >
          Watch Video
        </motion.a>
      </motion.div>

      {/* Right Side: 3D Model */}
      <motion.div
        className="flex-1"
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <Hero3D />
      </motion.div>
    </section>
  );
}

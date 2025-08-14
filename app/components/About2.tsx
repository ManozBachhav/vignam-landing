"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerChildren } from "./motion"; // adjust path if needed
import Image from "next/image";

export default function AboutSectionDark() {
  return (
    <section className="py-32 px-6 bg-gray-980 text-white">
      <motion.div
        className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        variants={staggerChildren(0.15)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Text Content */}
        <motion.div variants={fadeUp} className="space-y-6">
          <h2 className="text-4xl font-bold">About Our Company</h2>
          <p className="text-gray-300 text-lg">
            We are committed to delivering top-notch solutions that blend innovation,
            quality, and efficiency. Our team of experts strives to create products
            that not only meet expectations but exceed them.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-primary text-2xl">✔️</span>
              <span>Fast and reliable services tailored to your needs.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary text-2xl">✔️</span>
              <span>Professional and dedicated team of experts.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary text-2xl">✔️</span>
              <span>Commitment to innovation and quality in every project.</span>
            </li>
          </ul>
          <motion.button
            variants={fadeUp}
            className="mt-6 bg-primary text-white px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-shadow font-semibold"
          >
            Learn More
          </motion.button>
        </motion.div>

        {/* Image / Illustration */}
    
      </motion.div>
    </section>
  );
}

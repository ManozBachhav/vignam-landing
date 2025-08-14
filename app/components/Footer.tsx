"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion"; // adjust path if needed

export default function Footer() {
  return (
    <motion.footer
      className="bg-gray-800 text-white py-6 text-center"
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      © {new Date().getFullYear()} My Website. All rights reserved.
    </motion.footer>
  );
}

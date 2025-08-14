"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerChildren } from "./motion"; // adjust path if needed

export default function VideoSection() {
  return (
    <section
      id="video"
      className="py-32 px-12 flex flex-col items-center bg-gray-980 text-white"
    >
      <motion.div
        className="flex flex-col items-center w-full"
        variants={staggerChildren(0.15)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2
          variants={fadeUp}
          className="text-3xl font-bold mb-8"
        >
         
        </motion.h2>

        <motion.div
          variants={fadeUp}
          className="w-full max-w-5xl aspect-video rounded-lg"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 30px 8px rgba(255,255,255,0.3), 0px 20px 40px rgba(0,0,0,0.4)"
          }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <iframe
            className="w-full h-full rounded-lg"
            src="https://www.youtube.com/embed/E1czmX6bjFA?start=10&autoplay=1&mute=1"
            title="YouTube video player"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        </motion.div>
      </motion.div>
    </section>
  );
}

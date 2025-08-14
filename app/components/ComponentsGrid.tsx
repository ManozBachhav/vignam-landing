"use client";

import { motion } from "framer-motion";

const componentsData = [
  { title: "Fast Performance", description: "Optimized for speed.", icon: "⚡" },
  { title: "Secure", description: "Built with strong security.", icon: "🔒" },
  { title: "Customizable", description: "Tailor the platform easily.", icon: "⚙️" },
  { title: "Cloud Ready", description: "Seamless cloud deployment.", icon: "☁️" },
];

export default function ComponentsGrid() {
  return (
    <section className="py-20 px-6 bg-gray-980 text-white overflow-hidden">
      <h2 className="text-3xl font-bold text-center mb-12">Our Components</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
        {componentsData.map((comp, index) => (
          <motion.div
            key={comp.title}
            initial={{ y: 0, opacity: 1 }}
            whileHover={{
              y: 20, // drop down 20px
              scale: 1.05,
              rotateX: 5,
              rotateY: 3,
              boxShadow: "0 20px 40px rgba(255,255,255,0.3)"
            }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="bg-white text-black rounded-xl p-6 shadow-md cursor-pointer"
          >
            <div className="text-4xl mb-4">{comp.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{comp.title}</h3>
            <p className="text-gray-600">{comp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

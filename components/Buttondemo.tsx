"use client";

import { motion } from "framer-motion";

export default function ButtonDemo() {
  return (
    <motion.button
      whileHover={{ scale: 1.2 }} // grows on hover
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg"
    >
      Click Me
    </motion.button>
  );
}

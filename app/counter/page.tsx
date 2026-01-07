"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

export default function CounterPage() {
  const [count, setCount] = useState(0);

  return (
    <motion.div
      className="flex flex-col justify-center items-center h-screen gap-8"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="flex flex-col items-center gap-6 border-2 border-gray-400 px-13 pt-20 pb-20 bg-gray-200 rounded-4xl shadow-2xl shadow-gray-500">
        <motion.h2
          className="font-bold text-2xl text-gray-400 mb-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          React Counter
        </motion.h2>
        <p className="flex justify-center text-5xl text-blue-700 font-bold mb-5">
          {count}
        </p>
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="border-2 rounded-full w-15 h-15 bg-blue-500"
            onClick={() => setCount(count + 1)}
          >
            +
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="border-2 border-blue-500 rounded-full w-15 h-15 bg-white"
            onClick={() => setCount(count - 1)}
          >
            -
          </motion.button>
        </div>
      </div>
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="border px-3 py-1 rounded-lg bg-gray-200 flex-col "
      >
        <Link href="/">Homeへ</Link>
      </motion.div>
    </motion.div>
  );
}

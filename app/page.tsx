"use client";

import Link from "next/link";
import { motion } from "motion/react";

export default function Page() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center h-screen gap-20"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <motion.h1
        className="font-bold text-4xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Hello World
      </motion.h1>
      <div className="flex justify-center items-center gap-6">
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
          <Link
            href="/counter"
            className="border-2 bg-gray-300 rounded-full px-3 py-1 shadow-2xl shadow-gray-700"
          >
            Counter Page
          </Link>
        </motion.div>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
          <Link
            href="/todo"
            className="border-2 bg-gray-300 rounded-full px-3 py-1 shadow-2xl shadow-gray-700"
          >
            Todo Page
          </Link>
        </motion.div>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
          <Link
            href="/timer"
            className="border-2 bg-gray-300 rounded-full px-3 py-1 shadow-2xl shadow-gray-700"
          >
            Timer Page
          </Link>
        </motion.div>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
          <Link
            href="/game"
            className="border-2 bg-gray-300 rounded-full px-3 py-1 shadow-2xl shadow-gray-700"
          >
            Game Page
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}

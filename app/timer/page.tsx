"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function TimerPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col justify-center items-center h-screen gap-6"
    >
        <motion.h1
        className="font-bold text-4xl text-gray-500 drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Timer
      </motion.h1>
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="border px-3 py-1 rounded-lg bg-gray-200 flex-col mt-20"
      >
        <Link href="/">Homeへ</Link>
      </motion.div>
    </motion.div>
  );
}

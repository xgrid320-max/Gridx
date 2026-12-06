"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Preloader() {
  return (
    <motion.div
      key="preloader"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gx-navy-deep"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative h-20 w-20 sm:h-24 sm:w-24"
      >
        <Image
          src="/images/brand/gridx-logo.jpg"
          alt="GridX"
          fill
          sizes="96px"
          className="rounded-xl object-cover"
          priority
        />
      </motion.div>

      <div className="mt-8 h-[3px] w-40 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full bg-gx-orange"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 0.3 }}
        className="mt-5 text-xs tracking-[0.3em] uppercase text-gx-white/60"
      >
        GridX
      </motion.p>
    </motion.div>
  );
}

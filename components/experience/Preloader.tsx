"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Preloader() {
  return (
    <motion.div
      key="preloader"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-gx-navy-deep"
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-16 w-44 sm:h-20 sm:w-52"
      >
        <Image
          src="/images/brand/gridx-logo.png"
          alt="GridX"
          fill
          sizes="208px"
          className="object-contain"
          priority
        />
      </motion.div>

      <div className="mt-8 h-px w-40 overflow-hidden bg-white/10">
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
        className="font-mono mt-5 text-xs tracking-[0.3em] uppercase text-gx-white/60"
      >
        Loading compound //
      </motion.p>
    </motion.div>
  );
}

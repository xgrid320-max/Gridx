"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { HouseDef } from "./houses";

export default function HouseView({
  house,
  onExit,
  children,
}: {
  house: HouseDef;
  onExit: () => void;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      key={house.key}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-40 bg-gx-navy"
    >
      <button
        onClick={onExit}
        className="fixed left-4 top-4 z-50 flex items-center gap-2 rounded-full border-2 border-gx-orange bg-gx-navy-deep px-5 py-2.5 text-sm font-bold tracking-wide text-white shadow-[0_8px_20px_rgba(0,0,0,0.5)] transition hover:bg-gx-orange hover:text-gx-navy-deep sm:left-6 sm:top-6"
      >
        <span aria-hidden>←</span> Exit
      </button>

      <div className="room-snap h-dvh w-full overflow-y-auto overflow-x-hidden no-scrollbar">
        <section className="relative flex h-dvh w-full shrink-0 flex-col items-center justify-center overflow-hidden">
          <Image
            src={house.bgImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
            aria-hidden
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 50% 55%, rgba(27,36,88,0.85) 0%, rgba(15,21,56,0.92) 55%, #0b0f2b 100%)",
            }}
          />

          <div className="relative z-0 h-[42vh] w-[70vw] max-w-sm sm:h-[50vh] sm:max-w-md">
            <Image
              src={house.image}
              alt={house.label}
              fill
              priority
              sizes="(max-width: 640px) 70vw, 400px"
              className="object-contain object-bottom drop-shadow-[0_30px_30px_rgba(0,0,0,0.5)]"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 z-10 flex">
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
              style={{ originX: 0 }}
              className="h-full w-1/2 border-r border-white/10 bg-gx-navy-deep"
            />
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
              style={{ originX: 1 }}
              className="h-full w-1/2 border-l border-white/10 bg-gx-navy-deep"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="relative z-10 mt-6 flex flex-col items-center text-center"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{house.label}</h2>
            <p className="mt-2 text-sm text-gx-white/60 sm:text-base">{house.tagline}</p>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="mt-8 text-gx-white/50"
              aria-hidden
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="mx-auto">
                <path
                  d="M12 4v15m0 0l-6-6m6 6l6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </motion.div>
        </section>

        {children}
      </div>
    </motion.div>
  );
}

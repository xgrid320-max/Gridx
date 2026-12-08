"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import { useRoomBackground } from "./RoomBackground";

export default function Room({
  children,
  className,
  tint = "navy",
}: {
  children: React.ReactNode;
  className?: string;
  tint?: "navy" | "deep";
}) {
  const hasBackground = Boolean(useRoomBackground());

  return (
    <section
      className={clsx(
        "relative flex min-h-dvh w-full shrink-0 flex-col justify-center overflow-hidden px-6 pb-16 pt-32 sm:px-12 sm:pt-28 lg:px-20",
        !hasBackground && (tint === "deep" ? "bg-gx-navy-deep" : "bg-gx-navy"),
        className
      )}
    >
      {/* the house's background photo is a single fixed layer behind the whole page (see HouseView);
          this is just the per-room tint over it so each section stays readable */}
      {hasBackground && (
        <div
          className="absolute inset-0"
          style={{
            background:
              tint === "deep"
                ? "linear-gradient(to bottom, rgba(9,13,30,0.55), rgba(9,13,30,0.8))"
                : "linear-gradient(to bottom, rgba(17,23,54,0.5), rgba(17,23,54,0.78))",
          }}
        />
      )}
      <div className="absolute inset-x-0 top-0 z-10 h-px bg-white/10" aria-hidden />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-full max-w-5xl"
      >
        {children}
      </motion.div>
    </section>
  );
}

export function RoomEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gx-orange">
      <span className="h-px w-5 bg-gx-orange" aria-hidden />
      {children}
    </p>
  );
}

export function RoomTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-display text-2xl uppercase leading-tight tracking-tight sm:text-4xl">
      {children}
    </h3>
  );
}

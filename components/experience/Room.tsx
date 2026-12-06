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
        "relative flex min-h-dvh w-full shrink-0 flex-col justify-center overflow-hidden px-6 py-20 sm:px-12 lg:px-20",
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
                ? "linear-gradient(to bottom, rgba(11,15,43,0.55), rgba(11,15,43,0.8))"
                : "linear-gradient(to bottom, rgba(20,27,65,0.5), rgba(20,27,65,0.78))",
          }}
        />
      )}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 mx-auto w-full max-w-5xl"
      >
        {children}
      </motion.div>
    </section>
  );
}

export function RoomEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gx-orange">
      {children}
    </p>
  );
}

export function RoomTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-2xl font-bold tracking-tight sm:text-4xl">{children}</h3>
  );
}

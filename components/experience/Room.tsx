"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export default function Room({
  children,
  className,
  tint = "navy",
}: {
  children: React.ReactNode;
  className?: string;
  tint?: "navy" | "deep";
}) {
  return (
    <section
      className={clsx(
        "flex min-h-dvh w-full shrink-0 flex-col justify-center px-6 py-20 sm:px-12 lg:px-20",
        tint === "deep" ? "bg-gx-navy-deep" : "bg-gx-navy",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto w-full max-w-5xl"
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

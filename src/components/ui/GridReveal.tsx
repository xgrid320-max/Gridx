"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const COLS = 5;
const ROWS = 3;

/**
 * Covers its children with a grid of blueprint-tinted tiles that wipe away
 * in a diagonal sweep the moment the element scrolls into view — a
 * "reveal" effect built from the site's own grid motif instead of a
 * generic fade or lightbox-style cross-dissolve.
 */
export function GridReveal({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px -15% 0px" });
  const reduceMotion = useReducedMotion();

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} style={style}>
      {children}
      {!reduceMotion && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 grid"
          style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}
        >
          {Array.from({ length: COLS * ROWS }, (_, i) => {
            const col = i % COLS;
            const row = Math.floor(i / COLS);
            const delay = (col + row) * 0.045;
            return (
              <motion.div
                key={i}
                initial={{ scaleY: 1 }}
                animate={inView ? { scaleY: 0 } : undefined}
                transition={{ duration: 0.55, delay, ease: [0.76, 0, 0.24, 1] }}
                style={{
                  backgroundColor: "var(--navy-deep)",
                  borderRight: col < COLS - 1 ? "1px solid rgba(239,123,35,0.18)" : undefined,
                  borderBottom: row < ROWS - 1 ? "1px solid rgba(239,123,35,0.18)" : undefined,
                  transformOrigin: row % 2 === 0 ? "top" : "bottom",
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

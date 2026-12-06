"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const RADIUS = 140;
const PULL = 0.5;

type MagneticXProps = {
  size?: number;
  className?: string;
  /** 0, 1 or 2 — picks one of three idle drift paths so instances don't move in sync */
  driftSeed?: 0 | 1 | 2;
  label?: string;
};

/**
 * The GridX mark rebuilt as 4 triangles (the logo's real construction: two
 * white wedges top/bottom, two orange wedges left/right meeting at center).
 * Drifts slowly, then springs toward the cursor and snaps to a 45° "plus"
 * with a soft orange glow when the pointer is close — the signature
 * interaction the brief asks for, kept to one clean effect instead of
 * several competing ones.
 */
export function MagneticX({ size = 72, className = "", driftSeed = 0, label = "GRX" }: MagneticXProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const springX = useSpring(mvX, { stiffness: 180, damping: 18 });
  const springY = useSpring(mvY, { stiffness: 180, damping: 18 });
  const [grabbed, setGrabbed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    function onMove(e: PointerEvent) {
      const el = outerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < RADIUS) {
        mvX.set(dx * PULL);
        mvY.set(dy * PULL);
        setGrabbed(true);
      } else {
        mvX.set(0);
        mvY.set(0);
        setGrabbed(false);
      }
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mvX, mvY]);

  return (
    <div
      ref={outerRef}
      aria-hidden
      className={`pointer-events-auto absolute select-none gridx-drift-${driftSeed} ${className}`}
      style={{ width: size, height: size, animationDuration: `${9 + driftSeed * 2.5}s` }}
    >
      <motion.div style={{ x: springX, y: springY }} className="relative" >
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          animate={{ rotate: grabbed ? 45 : 0, scale: grabbed ? 1.08 : 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 16 }}
          style={{
            filter: grabbed ? "drop-shadow(0 0 14px rgba(239,123,35,0.65))" : "none",
          }}
        >
          <polygon points="0,0 100,0 50,50" fill="#FFFFFF" />
          <polygon points="0,100 100,100 50,50" fill="#FFFFFF" />
          <polygon points="0,0 0,100 50,50" fill="#EF7B23" />
          <polygon points="100,0 100,100 50,50" fill="#EF7B23" />
        </motion.svg>
        {grabbed && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center font-mono text-[9px] tracking-widest text-white"
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}

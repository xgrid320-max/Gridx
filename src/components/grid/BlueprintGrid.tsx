"use client";

import { useEffect, useRef, useState } from "react";

const CELL = 48;

/**
 * Fixed full-viewport drafting-table grid. A second, orange copy of the same
 * grid is masked to a soft circle that tracks the cursor, so lines appear to
 * "light up" near the pointer — the laser-blueprint effect from the brief.
 */
export function BlueprintGrid() {
  const rootRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const [hudVisible, setHudVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return; // skip on touch

    let raf = 0;
    function onMove(e: PointerEvent) {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (glowRef.current) {
          glowRef.current.style.setProperty("--mx", `${e.clientX}px`);
          glowRef.current.style.setProperty("--my", `${e.clientY}px`);
        }
        if (hudRef.current) {
          hudRef.current.textContent = `X:${String(e.clientX).padStart(4, "0")} / Y:${String(
            e.clientY
          ).padStart(4, "0")}`;
        }
        setHudVisible(true);
      });
    }
    function onLeave() {
      setHudVisible(false);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? window.scrollY / max : 0;
        rootRef.current?.style.setProperty("--scanY", `${progress * 100}vh`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* base hairline grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: `${CELL}px ${CELL}px`,
        }}
      />
      {/* cursor-illuminated orange grid */}
      <div
        ref={glowRef}
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(239,123,35,0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(239,123,35,0.55) 1px, transparent 1px)",
          backgroundSize: `${CELL}px ${CELL}px`,
          WebkitMaskImage:
            "radial-gradient(240px circle at var(--mx, -500px) var(--my, -500px), black, transparent 70%)",
          maskImage:
            "radial-gradient(240px circle at var(--mx, -500px) var(--my, -500px), black, transparent 70%)",
        }}
      />
      {/* scroll-driven scanner band — a second orange grid that lights up around a line
          sweeping down the viewport as you scroll, like a laser surveying the page */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(239,123,35,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(239,123,35,0.45) 1px, transparent 1px)",
          backgroundSize: `${CELL}px ${CELL}px`,
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent calc(var(--scanY, -100vh) - 110px), black calc(var(--scanY, -100vh) - 1px), black calc(var(--scanY, -100vh) + 1px), transparent calc(var(--scanY, -100vh) + 110px))",
          maskImage:
            "linear-gradient(to bottom, transparent calc(var(--scanY, -100vh) - 110px), black calc(var(--scanY, -100vh) - 1px), black calc(var(--scanY, -100vh) + 1px), transparent calc(var(--scanY, -100vh) + 110px))",
        }}
      />
      <div
        className="absolute left-0 right-0 h-px"
        style={{
          top: "var(--scanY, -100vh)",
          background: "linear-gradient(to right, transparent, rgba(239,123,35,0.95), transparent)",
          boxShadow: "0 0 16px 2px rgba(239,123,35,0.65)",
        }}
      />
      {/* technical HUD coordinate readout */}
      <div
        ref={hudRef}
        className="fixed bottom-4 right-4 font-mono text-[10px] tracking-wider text-orange/70 transition-opacity duration-300 hidden md:block"
        style={{ opacity: hudVisible ? 1 : 0 }}
      >
        X:0000 / Y:0000
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform, useScroll, useReducedMotion } from "framer-motion";
import type { HouseDef } from "./houses";
import { RoomBackgroundProvider } from "./RoomBackground";

const EASE_ARCHITECTURAL = [0.16, 1, 0.3, 1] as const;

export default function HouseView({
  house,
  onExit,
  children,
}: {
  house: HouseDef;
  onExit: () => void;
  children: React.ReactNode;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: scrollRef });
  const reduceMotion = useReducedMotion();

  const [roomIndex, setRoomIndex] = useState(1);
  const [roomTotal, setRoomTotal] = useState(1);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const buildingX = useTransform(mx, [-0.5, 0.5], [-8, 8]);
  const buildingY = useTransform(my, [-0.5, 0.5], [-6, 6]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onExit();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onExit]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const sections = el.querySelectorAll(":scope > section");
    setRoomTotal(Math.max(1, sections.length));

    function onScroll() {
      if (!el) return;
      const idx = Math.round(el.scrollTop / Math.max(1, el.clientHeight));
      setRoomIndex(Math.min(sections.length, idx + 1));
    }
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [children]);

  return (
    <motion.div
      key={house.key}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE_ARCHITECTURAL }}
      className="fixed inset-0 z-40 bg-gx-navy font-sans"
    >
      {/* background photo: fixed in place, never moves while the rooms below scroll over it */}
      <div className="absolute inset-0 z-0">
        <Image src={house.bgImage} alt="" fill priority sizes="100vw" className="object-cover" aria-hidden />
      </div>

      {/* aperture / iris reveal — replaces a basic slide transition on entry */}
      {!reduceMotion && (
        <motion.div
          initial={{ clipPath: "circle(150% at 50% 78%)" }}
          animate={{ clipPath: "circle(0% at 50% 78%)" }}
          transition={{ duration: 0.85, ease: EASE_ARCHITECTURAL }}
          className="pointer-events-none absolute inset-0 z-30 bg-gx-navy-deep"
          aria-hidden
        />
      )}

      <button
        onClick={onExit}
        className="font-mono hud-plate group fixed left-4 top-4 z-50 flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-gx-orange hover:text-gx-navy-deep sm:left-6 sm:top-6"
      >
        <span aria-hidden>←</span> Exit to compound
        <span className="ml-1 border border-white/25 px-1 text-[10px] text-gx-white/50 group-hover:border-gx-navy-deep/40">
          ESC
        </span>
      </button>

      <div className="fixed inset-x-0 top-0 z-50 flex items-center gap-3 bg-white/5 px-4 py-1.5 sm:px-6">
        <div className="h-[3px] flex-1 bg-white/10">
          <motion.div className="h-full origin-left bg-gx-orange" style={{ scaleX: scrollYProgress }} />
        </div>
        <span className="font-mono shrink-0 text-[10px] tracking-wider text-gx-white/60">
          ROOM {String(roomIndex).padStart(2, "0")} / {String(roomTotal).padStart(2, "0")}
        </span>
      </div>

      <div
        ref={scrollRef}
        className="room-snap relative z-10 h-dvh w-full overflow-y-auto overflow-x-hidden no-scrollbar"
      >
        <section
          className="relative flex h-dvh w-full shrink-0 flex-col items-center justify-center overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(9,13,30,0.35) 0%, rgba(9,13,30,0.45) 40%, rgba(9,13,30,0.88) 75%, #090d1e 100%)",
            }}
          />

          <motion.div
            className="relative z-0 h-[42vh] w-[70vw] max-w-sm sm:h-[50vh] sm:max-w-md"
            style={{ x: buildingX, y: buildingY }}
          >
            <Image
              src={house.image}
              alt={house.label}
              fill
              priority
              sizes="(max-width: 640px) 70vw, 400px"
              className="object-contain object-bottom drop-shadow-[0_30px_30px_rgba(0,0,0,0.5)]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0.1 : 0.7, duration: 0.6, ease: EASE_ARCHITECTURAL }}
            className="relative z-10 mt-6 flex flex-col items-center text-center"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gx-orange/80">
              Interior // {house.key}
            </span>
            <h2 className="font-display mt-2 text-3xl uppercase leading-none tracking-tight sm:text-5xl">
              {house.label}
            </h2>
            <p className="font-mono mt-2 text-sm text-gx-white/60 sm:text-base">{house.tagline}</p>
            <motion.div
              animate={reduceMotion ? {} : { y: [0, 8, 0] }}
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

        <RoomBackgroundProvider image={house.bgImage}>{children}</RoomBackgroundProvider>
      </div>
    </motion.div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll } from "framer-motion";
import { NAV_OFFSET_CLASS, type HouseDef } from "./houses";
import { RoomBackgroundProvider } from "./RoomBackground";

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

  const [section, setSection] = useState(1);
  const [sectionTotal, setSectionTotal] = useState(1);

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
    el.scrollTop = 0;
    const sections = el.querySelectorAll(":scope > section");
    setSectionTotal(Math.max(1, sections.length));
    setSection(1);

    function onScroll() {
      if (!el) return;
      const idx = Math.round(el.scrollTop / Math.max(1, el.clientHeight));
      setSection(Math.min(sections.length, idx + 1));
    }
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [house.key]);

  return (
    <motion.div
      key={house.key}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-40 bg-gx-navy font-sans"
    >
      {/* background photo: fixed in place, never moves while the rooms scroll over it */}
      <div className="absolute inset-0 z-0">
        <Image src={house.bgImage} alt="" fill priority sizes="100vw" className="object-cover" aria-hidden />
      </div>

      {/* progress under the menu */}
      <div
        className={`fixed inset-x-0 ${NAV_OFFSET_CLASS} z-50 flex items-center gap-3 border-b border-white/10 bg-gx-navy-deep/90 px-4 py-1.5 sm:px-6`}
      >
        <span className="font-display shrink-0 text-xs uppercase tracking-wide text-white">
          {house.navLabel}
        </span>
        <div className="h-[3px] flex-1 bg-white/10">
          <motion.div className="h-full origin-left bg-gx-orange" style={{ scaleX: scrollYProgress }} />
        </div>
        <span className="font-mono shrink-0 text-[10px] uppercase tracking-wider text-gx-white/60">
          Section {section} of {sectionTotal}
        </span>
      </div>

      <div
        ref={scrollRef}
        className="room-snap relative z-10 h-dvh w-full overflow-y-auto overflow-x-hidden no-scrollbar"
      >
        <section className="relative flex h-dvh w-full shrink-0 flex-col items-center justify-center overflow-hidden pt-20">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(9,13,30,0.35) 0%, rgba(9,13,30,0.45) 40%, rgba(9,13,30,0.88) 75%, #090d1e 100%)",
            }}
          />

          <div className="relative z-0 h-[36vh] w-[70vw] max-w-sm sm:h-[44vh] sm:max-w-md">
            <Image
              src={house.image}
              alt={house.navLabel}
              fill
              priority
              sizes="(max-width: 640px) 70vw, 400px"
              className="object-contain object-bottom drop-shadow-[0_30px_30px_rgba(0,0,0,0.5)]"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mt-6 flex flex-col items-center px-6 text-center"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-gx-orange">
              {house.label}
            </span>
            <h2 className="font-display mt-2 text-4xl uppercase leading-none tracking-tight sm:text-6xl">
              {house.navLabel}
            </h2>
            <p className="mt-3 text-base text-gx-white/75 sm:text-lg">{house.tagline}</p>
            <button
              onClick={() => {
                const el = scrollRef.current;
                el?.scrollTo({ top: el.clientHeight, behavior: "smooth" });
              }}
              className="font-mono mt-8 flex flex-col items-center gap-1 text-xs uppercase tracking-wider text-gx-white/70 hover:text-gx-orange"
            >
              Scroll down to explore
              <span className="gx-float text-lg" aria-hidden>
                ↓
              </span>
            </button>
          </motion.div>
        </section>

        <RoomBackgroundProvider image={house.bgImage}>{children}</RoomBackgroundProvider>
      </div>
    </motion.div>
  );
}

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform, useReducedMotion } from "framer-motion";
import { HOUSES, type HouseKey } from "./houses";

type Layout = { leftPct: number; widthVw: number; maxPx: number };

const LAYOUT: Partial<Record<HouseKey, Layout>> = {
  services: { leftPct: 15, widthVw: 17, maxPx: 260 },
  projects: { leftPct: 32.5, widthVw: 16, maxPx: 240 },
  shop: { leftPct: 67.5, widthVw: 16, maxPx: 240 },
  contact: { leftPct: 85, widthVw: 17, maxPx: 260 },
};

const HQ_LAYOUT = { leftPct: 50, widthVw: 26, maxPx: 460 };

const MOBILE_HQ = { widthVw: 50, maxPx: 240 };
const MOBILE_ROW = { widthVw: 36, maxPx: 170 };

const MATH_MARKS = [
  { glyph: "∑", top: "16%", left: "8%", size: "3.5rem", rotate: -8 },
  { glyph: "π", top: "62%", left: "6%", size: "2.75rem", rotate: 6 },
  { glyph: "√", top: "22%", left: "88%", size: "3rem", rotate: 10 },
  { glyph: "∞", top: "58%", left: "91%", size: "2.5rem", rotate: -6 },
  { glyph: "°", top: "10%", left: "48%", size: "2rem", rotate: 0 },
  { glyph: "×", top: "40%", left: "4%", size: "2.25rem", rotate: 14 },
];

const HQ_HOUSE = HOUSES.find((h) => h.isHQ)!;
const ROW_HOUSES = HOUSES.filter((h) => !h.isHQ);

export default function Scene({ onEnter }: { onEnter: (key: HouseKey) => void }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [zooming, setZooming] = useState(false);
  const [origin, setOrigin] = useState("50% 85%");
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const farX = useTransform(mx, [-0.5, 0.5], [10, -10]);
  const farY = useTransform(my, [-0.5, 0.5], [8, -8]);
  const midX = useTransform(mx, [-0.5, 0.5], [26, -26]);
  const midY = useTransform(my, [-0.5, 0.5], [18, -18]);
  const logoX = useTransform(mx, [-0.5, 0.5], [40, -40]);
  const logoY = useTransform(my, [-0.5, 0.5], [26, -26]);

  function handleSceneMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleSceneMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  function handleEnter(key: HouseKey, el: HTMLElement) {
    const sceneRect = sceneRef.current?.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    if (sceneRect) {
      const x = ((elRect.left + elRect.width / 2 - sceneRect.left) / sceneRect.width) * 100;
      const y = ((elRect.top + elRect.height / 2 - sceneRect.top) / sceneRect.height) * 100;
      setOrigin(`${x}% ${y}%`);
    }
    setZooming(true);
    setTimeout(() => onEnter(key), reduceMotion ? 250 : 820);
  }

  return (
    <motion.div
      key="scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative h-dvh w-full overflow-hidden"
      onMouseMove={handleSceneMouseMove}
      onMouseLeave={handleSceneMouseLeave}
    >
      <motion.div
        ref={sceneRef}
        style={{ transformOrigin: origin }}
        animate={
          zooming
            ? { scale: reduceMotion ? 1 : 20, opacity: 0 }
            : { scale: 1, opacity: 1 }
        }
        transition={{ duration: reduceMotion ? 0.25 : 0.82, ease: [0.6, 0, 0.9, 0.2] }}
        className="relative h-full w-full"
      >
        {/* sky */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 72%, #2a3574 0%, #182254 38%, #0b0f2b 78%)",
          }}
        />
        {/* big bold brand grid, GridX's whole pun, large across the sky — far parallax layer */}
        <motion.div
          className="absolute -inset-10 opacity-[0.16]"
          style={{
            x: farX,
            y: farY,
            backgroundImage:
              "linear-gradient(rgba(247,248,252,0.9) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(247,248,252,0.9) 1.5px, transparent 1.5px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to bottom, transparent, black 15%, black 70%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 15%, black 70%, transparent)",
          }}
        />
        <motion.div
          className="absolute -inset-10 opacity-25"
          style={{
            x: farX,
            y: farY,
            backgroundImage:
              "linear-gradient(rgba(240,121,31,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(240,121,31,0.8) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
            maskImage: "linear-gradient(to bottom, transparent, black 25%, black 55%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 25%, black 55%, transparent)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-[32%] h-24 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse 40% 100% at 50% 100%, rgba(240,121,31,0.35), transparent 70%)",
          }}
        />

        {/* big GridX watermark, floating in the sky — midground parallax */}
        <motion.div
          className="pointer-events-none absolute left-1/2 top-[8%] -translate-x-1/2 opacity-[0.1]"
          style={{ x: logoX, y: logoY, width: "min(70vw, 900px)", aspectRatio: 1016 / 280 }}
          aria-hidden
        >
          <Image src="/images/brand/gridx-logo.png" alt="" fill sizes="900px" className="object-contain" />
        </motion.div>

        {/* floating math + drafting-tool marks — midground parallax, orange/white */}
        <motion.div
          className="pointer-events-none absolute inset-0 hidden sm:block"
          style={{ x: midX, y: midY }}
        >
          {MATH_MARKS.map((m, i) => (
            <span
              key={i}
              className="absolute font-serif text-gx-white/15"
              style={{
                top: m.top,
                left: m.left,
                fontSize: m.size,
                transform: `rotate(${m.rotate}deg)`,
                color: i % 2 === 0 ? "rgba(240,121,31,0.22)" : "rgba(247,248,252,0.18)",
              }}
              aria-hidden
            >
              {m.glyph}
            </span>
          ))}
          <svg
            className="absolute left-[18%] top-[14%] h-14 w-14 text-gx-orange/25"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden
          >
            <path d="M24 6l14 34M24 6L10 40" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="24" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <svg
            className="absolute right-[14%] top-[34%] h-16 w-16 text-gx-white/15"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden
          >
            <rect x="6" y="6" width="36" height="36" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M6 18h36M6 30h36M18 6v36M30 6v36" stroke="currentColor" strokeWidth="1" />
          </svg>
        </motion.div>

        {/* ground */}
        <div className="absolute inset-x-0 bottom-0 h-[34%] overflow-hidden">
          <div className="absolute inset-0 bg-gx-navy-deep" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(240,121,31,0.18) 0, rgba(240,121,31,0.18) 1px, transparent 1px, transparent 7.5%), repeating-linear-gradient(0deg, rgba(240,121,31,0.14) 0, rgba(240,121,31,0.14) 1px, transparent 1px, transparent 12%)",
              transform: "perspective(320px) rotateX(55deg)",
              transformOrigin: "50% 0%",
              maskImage: "linear-gradient(to bottom, black 40%, transparent 95%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 40%, transparent 95%)",
            }}
          />
          <div className="absolute inset-x-0 top-0 h-px bg-gx-orange/30" />
        </div>

        {/* header */}
        <div className="absolute inset-x-0 top-6 z-10 flex flex-col items-center px-4 sm:top-10">
          <div className="relative h-10 w-28 shrink-0 sm:h-14 sm:w-40">
            <Image
              src="/images/brand/gridx-logo.png"
              alt="GridX"
              fill
              sizes="160px"
              className="object-contain"
              priority
            />
          </div>
          <p className="mt-2 text-center text-sm font-semibold text-gx-white/80 sm:text-base">
            Pick a building to step inside
          </p>
        </div>

        {/* desktop diorama */}
        <div className="hidden lg:contents">
          <button
            onClick={(e) => handleEnter(HQ_HOUSE.key, e.currentTarget)}
            className="group absolute bottom-[29%] -translate-x-1/2 focus:outline-none"
            style={{ left: `${HQ_LAYOUT.leftPct}%` }}
            aria-label={`${HQ_HOUSE.label} — ${HQ_HOUSE.tagline}`}
          >
            <BuildingCutout
              src={HQ_HOUSE.image}
              alt={HQ_HOUSE.label}
              ratio={HQ_HOUSE.ratio}
              widthVw={HQ_LAYOUT.widthVw}
              maxPx={HQ_LAYOUT.maxPx}
              glow
              floatDuration={5.5}
            />
            <HouseLabel label={HQ_HOUSE.label} tagline={HQ_HOUSE.tagline} big />
          </button>

          {ROW_HOUSES.map((house, i) => {
            const layout = LAYOUT[house.key]!;
            return (
              <motion.button
                key={house.key}
                onClick={(e) => handleEnter(house.key, e.currentTarget)}
                initial={{ opacity: 0, y: 30, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.6, type: "spring", bounce: 0.35 }}
                className="group absolute bottom-[8%] -translate-x-1/2 text-center focus:outline-none"
                style={{ left: `${layout.leftPct}%` }}
              >
                <BuildingCutout
                  src={house.image}
                  alt={house.label}
                  ratio={house.ratio}
                  widthVw={layout.widthVw}
                  maxPx={layout.maxPx}
                  floatDuration={4 + i * 0.6}
                />
                <HouseLabel label={house.label} tagline={house.tagline} />
              </motion.button>
            );
          })}
        </div>

        {/* mobile / tablet: a flowing layout instead of the absolute diorama, so nothing overlaps */}
        <div className="absolute inset-0 flex flex-col items-center gap-9 overflow-y-auto overflow-x-hidden pb-10 pt-28 no-scrollbar lg:hidden">
          <button
            onClick={(e) => handleEnter(HQ_HOUSE.key, e.currentTarget)}
            className="group flex shrink-0 flex-col items-center focus:outline-none"
            aria-label={`${HQ_HOUSE.label} — ${HQ_HOUSE.tagline}`}
          >
            <BuildingCutout
              src={HQ_HOUSE.image}
              alt={HQ_HOUSE.label}
              ratio={HQ_HOUSE.ratio}
              widthVw={MOBILE_HQ.widthVw}
              maxPx={MOBILE_HQ.maxPx}
              glow
              floatDuration={5.5}
            />
            <HouseLabel label={HQ_HOUSE.label} tagline={HQ_HOUSE.tagline} big />
          </button>

          <div className="w-full shrink-0 overflow-x-auto overflow-y-hidden px-6 pb-4 no-scrollbar">
            <div className="flex w-max snap-x snap-mandatory items-start gap-7 px-2">
              {ROW_HOUSES.map((house, i) => (
                <motion.button
                  key={house.key}
                  onClick={(e) => handleEnter(house.key, e.currentTarget)}
                  initial={{ opacity: 0, y: 30, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.12, duration: 0.6, type: "spring", bounce: 0.35 }}
                  className="group flex shrink-0 snap-center flex-col items-center text-center focus:outline-none"
                  style={{ marginTop: `${i * 18}px` }}
                >
                  <BuildingCutout
                    src={house.image}
                    alt={house.label}
                    ratio={house.ratio}
                    widthVw={MOBILE_ROW.widthVw}
                    maxPx={MOBILE_ROW.maxPx}
                    floatDuration={4 + i * 0.6}
                  />
                  <HouseLabel label={house.label} tagline={house.tagline} />
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function HouseLabel({ label, tagline, big }: { label: string; tagline: string; big?: boolean }) {
  return (
    <div
      className={`mt-3 inline-flex flex-col items-center rounded-xl border-2 border-gx-orange bg-gx-navy-deep/95 shadow-[0_8px_28px_rgba(0,0,0,0.6)] backdrop-blur-sm transition-all duration-300 group-hover:border-gx-white group-hover:shadow-[0_0_24px_rgba(240,121,31,0.55)] ${
        big ? "px-6 py-3" : "px-4 py-2.5"
      }`}
      style={{
        backgroundImage:
          "linear-gradient(rgba(240,121,31,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(240,121,31,0.16) 1px, transparent 1px)",
        backgroundSize: "9px 9px",
      }}
    >
      <p
        className={`font-extrabold uppercase tracking-wide text-white ${
          big ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
        }`}
      >
        {label}
      </p>
      <p className={`font-semibold text-gx-orange ${big ? "text-sm" : "text-xs"}`}>{tagline}</p>
    </div>
  );
}

function BuildingCutout({
  src,
  alt,
  ratio,
  widthVw,
  maxPx,
  glow,
  floatDuration = 4.5,
}: {
  src: string;
  alt: string;
  ratio: number;
  widthVw: number;
  maxPx: number;
  glow?: boolean;
  floatDuration?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      animate={reduceMotion ? {} : { y: [0, -10, 0] }}
      transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut" }}
      className="relative transition-transform duration-300 group-hover:scale-[1.07] group-hover:-translate-y-2"
      style={{ width: `clamp(96px, ${widthVw}vw, ${maxPx}px)`, aspectRatio: ratio }}
    >
      {glow && (
        <div className="absolute -inset-6 -z-10 rounded-full bg-gx-orange/20 blur-3xl transition-opacity duration-300 group-hover:bg-gx-orange/35" />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes="20vw"
        className="object-contain object-bottom drop-shadow-[0_18px_20px_rgba(0,0,0,0.55)]"
      />
      <div
        className="absolute -bottom-1 left-1/2 h-2 w-[70%] -translate-x-1/2 rounded-full bg-black/50 blur-sm"
        aria-hidden
      />
    </motion.div>
  );
}

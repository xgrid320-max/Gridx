"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HOUSES, type HouseKey } from "./houses";

type Layout = { leftPct: number; widthVw: number; maxPx: number };

const LAYOUT: Partial<Record<HouseKey, Layout>> = {
  services: { leftPct: 15, widthVw: 17, maxPx: 260 },
  projects: { leftPct: 32.5, widthVw: 16, maxPx: 240 },
  shop: { leftPct: 67.5, widthVw: 16, maxPx: 240 },
  contact: { leftPct: 85, widthVw: 17, maxPx: 260 },
};

const HQ_LAYOUT = { leftPct: 50, widthVw: 24, maxPx: 400 };

const MOBILE_HQ = { widthVw: 46, maxPx: 220 };
const MOBILE_ROW = { widthVw: 34, maxPx: 160 };

const HQ_HOUSE = HOUSES.find((h) => h.isHQ)!;
const ROW_HOUSES = HOUSES.filter((h) => !h.isHQ);

export default function Scene({ onEnter }: { onEnter: (key: HouseKey) => void }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [zooming, setZooming] = useState(false);
  const [origin, setOrigin] = useState("50% 85%");

  function handleEnter(key: HouseKey, el: HTMLElement) {
    const sceneRect = sceneRef.current?.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    if (sceneRect) {
      const x = ((elRect.left + elRect.width / 2 - sceneRect.left) / sceneRect.width) * 100;
      const y = ((elRect.top + elRect.height / 2 - sceneRect.top) / sceneRect.height) * 100;
      setOrigin(`${x}% ${y}%`);
    }
    setZooming(true);
    setTimeout(() => onEnter(key), 820);
  }

  return (
    <motion.div
      key="scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative h-dvh w-full overflow-hidden"
    >
      <motion.div
        ref={sceneRef}
        style={{ transformOrigin: origin }}
        animate={zooming ? { scale: 20, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.82, ease: [0.6, 0, 0.9, 0.2] }}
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
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "3px 3px",
            maskImage: "linear-gradient(to bottom, black, transparent 60%)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-[32%] h-24 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse 40% 100% at 50% 100%, rgba(240,121,31,0.35), transparent 70%)",
          }}
        />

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
          <div className="relative h-8 w-8 shrink-0 sm:h-11 sm:w-11">
            <Image
              src="/images/brand/gridx-logo.jpg"
              alt="GridX"
              fill
              sizes="44px"
              className="rounded-lg object-cover"
              priority
            />
          </div>
          <h1 className="mt-2 text-center text-sm font-semibold tracking-tight sm:mt-3 sm:text-lg">
            GridX <span className="font-normal text-gx-white/50">— Creative Design and Advert</span>
          </h1>
          <p className="mt-1 text-center text-[11px] text-gx-white/40 sm:text-xs">
            Pick a building to step inside
          </p>
        </div>

        {/* desktop diorama */}
        <div className="hidden md:contents">
          <button
            onClick={(e) => handleEnter(HQ_HOUSE.key, e.currentTarget)}
            className="absolute bottom-[29%] -translate-x-1/2 focus:outline-none"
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
            />
            <p className="mt-2 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-gx-orange">
              {HQ_HOUSE.label}
            </p>
          </button>

          {ROW_HOUSES.map((house, i) => {
            const layout = LAYOUT[house.key]!;
            return (
              <motion.button
                key={house.key}
                onClick={(e) => handleEnter(house.key, e.currentTarget)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                className="group absolute bottom-[8%] -translate-x-1/2 text-center focus:outline-none"
                style={{ left: `${layout.leftPct}%` }}
              >
                <BuildingCutout
                  src={house.image}
                  alt={house.label}
                  ratio={house.ratio}
                  widthVw={layout.widthVw}
                  maxPx={layout.maxPx}
                />
                <p className="mt-2 text-sm font-semibold">{house.label}</p>
                <p className="text-[10px] text-gx-white/50">{house.tagline}</p>
              </motion.button>
            );
          })}
        </div>

        {/* mobile / tablet: a flowing layout instead of the absolute diorama, so nothing overlaps */}
        <div className="absolute inset-0 flex flex-col items-center gap-7 overflow-y-auto overflow-x-hidden pb-8 pt-28 no-scrollbar md:hidden">
          <button
            onClick={(e) => handleEnter(HQ_HOUSE.key, e.currentTarget)}
            className="flex shrink-0 flex-col items-center focus:outline-none"
            aria-label={`${HQ_HOUSE.label} — ${HQ_HOUSE.tagline}`}
          >
            <BuildingCutout
              src={HQ_HOUSE.image}
              alt={HQ_HOUSE.label}
              ratio={HQ_HOUSE.ratio}
              widthVw={MOBILE_HQ.widthVw}
              maxPx={MOBILE_HQ.maxPx}
              glow
            />
            <p className="mt-2 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-gx-orange">
              {HQ_HOUSE.label}
            </p>
          </button>

          <div className="w-full shrink-0 overflow-x-auto overflow-y-hidden px-6 no-scrollbar">
            <div className="flex w-max snap-x snap-mandatory gap-6 px-2">
              {ROW_HOUSES.map((house, i) => (
                <motion.button
                  key={house.key}
                  onClick={(e) => handleEnter(house.key, e.currentTarget)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  className="group flex shrink-0 snap-center flex-col items-center text-center focus:outline-none"
                >
                  <BuildingCutout
                    src={house.image}
                    alt={house.label}
                    ratio={house.ratio}
                    widthVw={MOBILE_ROW.widthVw}
                    maxPx={MOBILE_ROW.maxPx}
                  />
                  <p className="mt-2 text-xs font-semibold">{house.label}</p>
                  <p className="text-[10px] text-gx-white/50">{house.tagline}</p>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function BuildingCutout({
  src,
  alt,
  ratio,
  widthVw,
  maxPx,
  glow,
}: {
  src: string;
  alt: string;
  ratio: number;
  widthVw: number;
  maxPx: number;
  glow?: boolean;
}) {
  return (
    <div
      className="relative transition-transform duration-300 group-hover:-translate-y-1.5"
      style={{ width: `clamp(96px, ${widthVw}vw, ${maxPx}px)`, aspectRatio: ratio }}
    >
      {glow && <div className="absolute -inset-4 -z-10 rounded-full bg-gx-orange/10 blur-2xl" />}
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
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { HOUSES, type HouseKey } from "./houses";

const EASE_ARCHITECTURAL = [0.16, 1, 0.3, 1] as const;

type Layout = { leftPct: number; widthVw: number; maxPx: number; span: string };

const LAYOUT: Partial<Record<HouseKey, Layout>> = {
  services: { leftPct: 15, widthVw: 17, maxPx: 260, span: "18.4m" },
  projects: { leftPct: 32.5, widthVw: 16, maxPx: 240, span: "15.2m" },
  shop: { leftPct: 67.5, widthVw: 16, maxPx: 240, span: "14.8m" },
  contact: { leftPct: 85, widthVw: 17, maxPx: 260, span: "17.0m" },
};

const HQ_LAYOUT = { leftPct: 50, widthVw: 26, maxPx: 460, span: "32.6m" };

const MOBILE_HQ = { widthVw: 50, maxPx: 240 };
const MOBILE_ROW = { widthVw: 34, maxPx: 180 };

// canvas-relative positions for the mobile pannable spatial map (percent of the wide canvas)
const MOBILE_POS: Partial<Record<HouseKey, number>> = {
  services: 10,
  projects: 30,
  shop: 70,
  contact: 90,
};

const HQ_HOUSE = HOUSES.find((h) => h.isHQ)!;
const ROW_HOUSES = HOUSES.filter((h) => !h.isHQ);
const ALL_HOUSES_ORDERED = [ROW_HOUSES[0], ROW_HOUSES[1], HQ_HOUSE, ROW_HOUSES[2], ROW_HOUSES[3]];

export default function Scene({ onEnter }: { onEnter: (key: HouseKey) => void }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [zooming, setZooming] = useState(false);
  const [origin, setOrigin] = useState("50% 85%");
  const [hovered, setHovered] = useState<HouseKey | null>(null);
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const farX = useTransform(mx, [-0.5, 0.5], [10, -10]);
  const farY = useTransform(my, [-0.5, 0.5], [8, -8]);
  const midX = useTransform(mx, [-0.5, 0.5], [26, -26]);
  const midY = useTransform(my, [-0.5, 0.5], [18, -18]);
  const logoX = useTransform(mx, [-0.5, 0.5], [40, -40]);
  const logoY = useTransform(my, [-0.5, 0.5], [26, -26]);

  // pointer velocity drives the liquid-distortion filter's displacement scale
  const distortScale = useMotionValue(0);
  const lastPointer = useRef({ x: 0, y: 0, t: 0 });

  function handleSceneMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);

    const now = performance.now();
    const dt = Math.max(16, now - lastPointer.current.t);
    const dist = Math.hypot(e.clientX - lastPointer.current.x, e.clientY - lastPointer.current.y);
    const velocity = Math.min(70, (dist / dt) * 18);
    distortScale.set(velocity);
    lastPointer.current = { x: e.clientX, y: e.clientY, t: now };
  }
  function handleSceneMouseLeave() {
    mx.set(0);
    my.set(0);
    distortScale.set(0);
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
      transition={{ duration: 0.5, ease: EASE_ARCHITECTURAL }}
      className="relative h-dvh w-full overflow-hidden font-sans"
      onMouseMove={handleSceneMouseMove}
      onMouseLeave={handleSceneMouseLeave}
    >
      <LiquidDistortionFilter scale={distortScale} />

      <motion.div
        ref={sceneRef}
        style={{ transformOrigin: origin, filter: reduceMotion ? undefined : "url(#gx-liquid-distort)" }}
        animate={
          zooming ? { scale: reduceMotion ? 1 : 20, opacity: 0 } : { scale: 1, opacity: 1 }
        }
        transition={{ duration: reduceMotion ? 0.25 : 0.82, ease: EASE_ARCHITECTURAL }}
        className="relative h-full w-full"
      >
        {/* sky */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 72%, #1a2152 0%, #111736 38%, #090d1e 78%)",
          }}
        />
        {/* precision architectural grid — the literal "Grid" in GridX */}
        <motion.div
          className="absolute -inset-10 opacity-[0.14]"
          style={{
            x: farX,
            y: farY,
            backgroundImage:
              "linear-gradient(rgba(244,246,251,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(244,246,251,0.9) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to bottom, transparent, black 15%, black 70%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 15%, black 70%, transparent)",
          }}
        />
        <motion.div
          className="absolute -inset-10 opacity-20"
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
              "radial-gradient(ellipse 40% 100% at 50% 100%, rgba(240,121,31,0.3), transparent 70%)",
          }}
        />

        {/* big GridX watermark, floating in the sky — midground parallax */}
        <motion.div
          className="pointer-events-none absolute left-1/2 top-[8%] -translate-x-1/2 opacity-[0.08]"
          style={{ x: logoX, y: logoY, width: "min(70vw, 900px)", aspectRatio: 1016 / 280 }}
          aria-hidden
        >
          <Image src="/images/brand/gridx-logo.png" alt="" fill sizes="900px" className="object-contain" />
        </motion.div>

        {/* coordinate ticks along the horizon — architectural surveying marks, not decoration */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-[34%] hidden h-10 sm:block"
          style={{ x: midX, y: midY }}
          aria-hidden
        >
          {Array.from({ length: 11 }).map((_, i) => (
            <div
              key={i}
              className="absolute bottom-0 w-px bg-gx-white/20"
              style={{ left: `${i * 10}%`, height: i % 5 === 0 ? 16 : 8 }}
            />
          ))}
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
          <p className="font-mono mt-2 text-center text-[11px] uppercase tracking-[0.2em] text-gx-white/60 sm:text-xs">
            Select a structure to enter // compound view
          </p>
        </div>

        {/* desktop diorama */}
        <div className="hidden lg:contents">
          <button
            onClick={(e) => handleEnter(HQ_HOUSE.key, e.currentTarget)}
            onMouseEnter={() => setHovered(HQ_HOUSE.key)}
            onMouseLeave={() => setHovered((k) => (k === HQ_HOUSE.key ? null : k))}
            className="group absolute bottom-[29%] -translate-x-1/2 focus:outline-none"
            style={{ left: `${HQ_LAYOUT.leftPct}%` }}
            aria-label={`${HQ_HOUSE.label} — ${HQ_HOUSE.tagline}`}
          >
            <DimensionLines active={hovered === HQ_HOUSE.key} span={HQ_LAYOUT.span} />
            <BuildingCutout
              src={HQ_HOUSE.image}
              alt={HQ_HOUSE.label}
              ratio={HQ_HOUSE.ratio}
              widthVw={HQ_LAYOUT.widthVw}
              maxPx={HQ_LAYOUT.maxPx}
              glow
              floatDuration={5.5}
            />
            <HouseLabel label={HQ_HOUSE.label} tagline={HQ_HOUSE.tagline} index={0} big />
          </button>

          {ROW_HOUSES.map((house, i) => {
            const layout = LAYOUT[house.key]!;
            return (
              <motion.button
                key={house.key}
                onClick={(e) => handleEnter(house.key, e.currentTarget)}
                onMouseEnter={() => setHovered(house.key)}
                onMouseLeave={() => setHovered((k) => (k === house.key ? null : k))}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.7, ease: EASE_ARCHITECTURAL }}
                className="group absolute bottom-[8%] -translate-x-1/2 text-center focus:outline-none"
                style={{ left: `${layout.leftPct}%` }}
              >
                <DimensionLines active={hovered === house.key} span={layout.span} />
                <BuildingCutout
                  src={house.image}
                  alt={house.label}
                  ratio={house.ratio}
                  widthVw={layout.widthVw}
                  maxPx={layout.maxPx}
                  floatDuration={4 + i * 0.6}
                />
                <HouseLabel label={house.label} tagline={house.tagline} index={i + 1} />
              </motion.button>
            );
          })}
        </div>

        {/* mobile / tablet: a pannable spatial canvas instead of the absolute diorama */}
        <MobileSpatialCanvas onEnter={handleEnter} reduceMotion={!!reduceMotion} />
      </motion.div>
    </motion.div>
  );
}

/** SVG feTurbulence + feDisplacementMap filter, its displacement scale driven by pointer velocity. */
function LiquidDistortionFilter({ scale }: { scale: MotionValue<number> }) {
  const feRef = useRef<SVGFEDisplacementMapElement>(null);

  useMotionValueEvent(scale, "change", (v) => {
    feRef.current?.setAttribute("scale", String(v));
  });

  return (
    <svg className="absolute h-0 w-0" aria-hidden>
      <filter id="gx-liquid-distort" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves={2} seed={7} result="noise" />
        <feDisplacementMap ref={feRef} in="SourceGraphic" in2="noise" scale={0} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

/** Architectural dimension line — "|-- 24.0m --|" — drawn around a building on hover. */
function DimensionLines({ active, span }: { active: boolean; span: string }) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: active ? 1 : 0, y: active ? 0 : 6 }}
      transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
      className="pointer-events-none absolute -top-8 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap"
      aria-hidden
    >
      <span className="h-2 w-px bg-gx-orange" />
      <span className="h-px w-6 bg-gx-orange/70" />
      <span className="font-mono text-[10px] tracking-wider text-gx-orange">{span}</span>
      <span className="h-px w-6 bg-gx-orange/70" />
      <span className="h-2 w-px bg-gx-orange" />
    </motion.div>
  );
}

function HouseLabel({
  label,
  tagline,
  index,
  big,
}: {
  label: string;
  tagline: string;
  index: number;
  big?: boolean;
}) {
  return (
    <div
      className={`hud-plate relative mt-4 inline-flex flex-col items-start transition-colors duration-300 group-hover:border-l-[3px] ${
        big ? "px-6 py-3" : "px-4 py-2.5"
      }`}
    >
      <span className="crosshair-corner pointer-events-none absolute -right-1 -top-1 h-2 w-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gx-orange" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gx-orange" />
      </span>
      <span className="font-mono text-[10px] tracking-[0.2em] text-gx-orange/80">
        SEC // {String(index).padStart(2, "0")}
      </span>
      <p
        className={`font-display mt-0.5 uppercase leading-none tracking-tight text-white ${
          big ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
        }`}
      >
        {label}
      </p>
      <p className={`font-mono mt-1 text-gx-white/50 ${big ? "text-xs" : "text-[11px]"}`}>{tagline}</p>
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
      className="relative transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] group-hover:-translate-y-2"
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

/** Mobile/tablet: a wide, drag-pannable 2D compound map with a bottom radar HUD, instead of a carousel. */
function MobileSpatialCanvas({
  onEnter,
  reduceMotion,
}: {
  onEnter: (key: HouseKey, el: HTMLElement) => void;
  reduceMotion: boolean;
}) {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const panX = useMotionValue(0);
  const panY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const gridX = useTransform([panX, tiltX], (v: number[]) => v[0] * 0.5 + v[1]);
  const gridY = useTransform([panY, tiltY], (v: number[]) => v[0] * 0.5 + v[1]);

  const [nearest, setNearest] = useState<HouseKey>(HQ_HOUSE.key);
  const [gyroEnabled, setGyroEnabled] = useState(false);

  useMotionValueEvent(panX, "change", (x) => {
    const el = canvasRef.current;
    if (!el) return;
    const canvasWidth = el.offsetWidth;
    const viewportCenter = -x + window.innerWidth / 2;
    const centerPct = (viewportCenter / canvasWidth) * 100;
    let best: HouseKey = HQ_HOUSE.key;
    let bestDist = Infinity;
    for (const house of ALL_HOUSES_ORDERED) {
      const pos = house.isHQ ? 50 : MOBILE_POS[house.key]!;
      const dist = Math.abs(pos - centerPct);
      if (dist < bestDist) {
        bestDist = dist;
        best = house.key;
      }
    }
    setNearest(best);
  });

  useEffect(() => {
    if (reduceMotion) return;
    function onOrientation(e: DeviceOrientationEvent) {
      if (e.gamma == null || e.beta == null) return;
      tiltX.set(Math.max(-14, Math.min(14, e.gamma * 0.6)));
      tiltY.set(Math.max(-10, Math.min(10, (e.beta - 45) * 0.3)));
    }
    if (gyroEnabled) {
      window.addEventListener("deviceorientation", onOrientation);
      return () => window.removeEventListener("deviceorientation", onOrientation);
    }
  }, [gyroEnabled, reduceMotion, tiltX, tiltY]);

  function requestGyro() {
    const DOE = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<string>;
    };
    if (DOE?.requestPermission) {
      DOE.requestPermission()
        .then((res) => res === "granted" && setGyroEnabled(true))
        .catch(() => {});
    } else {
      setGyroEnabled(true);
    }
  }

  return (
    <div className="absolute inset-0 lg:hidden" onTouchStart={requestGyro}>
      <div className="absolute inset-x-0 top-28 z-10 flex justify-center">
        <span className="font-mono hud-plate px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-gx-white/70">
          Drag to pan compound
        </span>
      </div>

      <div ref={constraintsRef} className="absolute inset-0 overflow-hidden">
        <motion.div
          ref={canvasRef}
          drag
          dragConstraints={constraintsRef}
          dragElastic={0.06}
          dragTransition={{ power: 0.35, timeConstant: 240, bounceStiffness: 400 }}
          style={{ x: panX, y: panY, width: "300vw", touchAction: "none" }}
          className="relative h-full"
        >
          <motion.div className="pointer-events-none absolute inset-0 opacity-[0.14]" style={{ x: gridX, y: gridY }}>
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(244,246,251,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(244,246,251,0.9) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
                maskImage: "linear-gradient(to bottom, transparent, black 30%, black 60%, transparent)",
                WebkitMaskImage: "linear-gradient(to bottom, transparent, black 30%, black 60%, transparent)",
              }}
            />
          </motion.div>

          <button
            onClick={(e) => onEnter(HQ_HOUSE.key, e.currentTarget)}
            className="group absolute bottom-[26%] flex -translate-x-1/2 flex-col items-center focus:outline-none"
            style={{ left: "50%" }}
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
            <HouseLabel label={HQ_HOUSE.label} tagline={HQ_HOUSE.tagline} index={0} big />
          </button>

          {ROW_HOUSES.map((house, i) => (
            <button
              key={house.key}
              onClick={(e) => onEnter(house.key, e.currentTarget)}
              className="group absolute bottom-[10%] flex -translate-x-1/2 flex-col items-center focus:outline-none"
              style={{ left: `${MOBILE_POS[house.key]}%` }}
              aria-label={`${house.label} — ${house.tagline}`}
            >
              <BuildingCutout
                src={house.image}
                alt={house.label}
                ratio={house.ratio}
                widthVw={MOBILE_ROW.widthVw}
                maxPx={MOBILE_ROW.maxPx}
                floatDuration={4 + i * 0.6}
              />
              <HouseLabel label={house.label} tagline={house.tagline} index={i + 1} />
            </button>
          ))}
        </motion.div>
      </div>

      {/* bottom radar HUD — which structure is centered */}
      <div className="hud-plate pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 px-4 py-2">
        {ALL_HOUSES_ORDERED.map((house) => (
          <span key={house.key} className="flex flex-col items-center gap-1">
            <span
              className={`h-1.5 w-1.5 transition-all duration-300 ${
                nearest === house.key ? "bg-gx-orange" : "bg-gx-white/25"
              }`}
            />
            <span
              className={`font-mono text-[8px] uppercase tracking-wider transition-colors duration-300 ${
                nearest === house.key ? "text-gx-orange" : "text-gx-white/30"
              }`}
            >
              {house.key.slice(0, 3)}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

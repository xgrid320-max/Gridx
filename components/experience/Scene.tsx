"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { HOUSES, type HouseDef, type HouseKey } from "./houses";

const HQ_HOUSE = HOUSES.find((h) => h.isHQ)!;
const ROW_HOUSES = HOUSES.filter((h) => !h.isHQ);

// left position (% of screen width) of each smaller building in the desktop scene
const DESKTOP_LEFT: Partial<Record<HouseKey, number>> = {
  services: 12,
  projects: 30,
  shop: 70,
  contact: 88,
};

/** Number shown on a building's label — matches its number in the top menu. */
function menuNumber(house: HouseDef) {
  return String(HOUSES.indexOf(house) + 1).padStart(2, "0");
}

export default function Scene({
  onEnter,
  phone,
  whatsapp,
}: {
  onEnter: (key: HouseKey) => void;
  phone?: string;
  whatsapp?: string;
}) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [zooming, setZooming] = useState(false);
  const [origin, setOrigin] = useState("50% 60%");
  const reduceMotion = useReducedMotion();

  function handleEnter(key: HouseKey, el: HTMLElement) {
    if (zooming) return;
    const sceneRect = sceneRef.current?.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    if (sceneRect) {
      const x = ((elRect.left + elRect.width / 2 - sceneRect.left) / sceneRect.width) * 100;
      const y = ((elRect.top + elRect.height / 2 - sceneRect.top) / sceneRect.height) * 100;
      setOrigin(`${x}% ${y}%`);
    }
    setZooming(true);
    // short and cheap: a modest scale + fade instead of scaling the whole scene 20x
    setTimeout(() => onEnter(key), reduceMotion ? 120 : 320);
  }

  return (
    <motion.div
      key="scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="relative h-dvh w-full overflow-hidden font-sans"
    >
      <motion.div
        ref={sceneRef}
        style={{ transformOrigin: origin }}
        animate={zooming ? { scale: reduceMotion ? 1 : 1.6, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: reduceMotion ? 0.12 : 0.32, ease: [0.5, 0, 0.75, 0] }}
        className="relative h-full w-full"
      >
        <SceneBackdrop />

        {/* who we are + what to do, in plain words */}
        <header className="absolute inset-x-0 top-[92px] z-10 flex flex-col items-center px-4 text-center sm:top-[72px]">
          <div className="relative h-9 w-28 sm:h-12 sm:w-40">
            <Image
              src="/images/brand/gridx-logo.png"
              alt="GridX"
              fill
              sizes="160px"
              className="object-contain"
              priority
            />
          </div>
          <h1 className="font-display mt-2 text-[15px] uppercase tracking-tight text-white sm:text-xl">
            Creative design &amp; advert studio
          </h1>
          <p className="mt-1 hidden text-sm text-gx-white/70 sm:block">
            Interior design · Printing · Signage · Business cards
          </p>
          <p className="font-mono mt-2 hidden border border-gx-orange/50 px-3 py-1 text-xs uppercase tracking-wider text-gx-orange lg:block">
            Click any building to go inside — or use the menu above
          </p>
          <p className="font-mono mt-1.5 text-[11px] uppercase tracking-wider text-gx-orange lg:hidden">
            Swipe to browse · tap to go inside
          </p>
          {(phone || whatsapp) && (
            <div className="mt-2.5 flex gap-px border border-gx-orange bg-gx-orange lg:hidden">
              {phone && (
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="font-mono bg-gx-navy-deep px-3 py-1.5 text-[11px] uppercase tracking-wider text-white"
                >
                  Call {phone}
                </a>
              )}
              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp.replace(/[^\d]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono bg-gx-orange px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gx-navy-deep"
                >
                  WhatsApp
                </a>
              )}
            </div>
          )}
        </header>

        {/* desktop: the full compound */}
        <div className="hidden lg:contents">
          <button
            onClick={(e) => handleEnter(HQ_HOUSE.key, e.currentTarget)}
            className="group absolute bottom-[24%] flex -translate-x-1/2 flex-col items-center focus:outline-none"
            style={{ left: "50%" }}
            aria-label={`${HQ_HOUSE.navLabel} — ${HQ_HOUSE.tagline}`}
          >
            <BuildingCutout
              house={HQ_HOUSE}
              width="clamp(200px, 22vw, 380px)"
              glow
              priority
            />
            <HouseLabel house={HQ_HOUSE} big />
          </button>

          {ROW_HOUSES.map((house, i) => (
            <motion.button
              key={house.key}
              onClick={(e) => handleEnter(house.key, e.currentTarget)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group absolute bottom-[5%] flex -translate-x-1/2 flex-col items-center focus:outline-none"
              style={{ left: `${DESKTOP_LEFT[house.key]}%` }}
              aria-label={`${house.navLabel} — ${house.tagline}`}
            >
              <BuildingCutout house={house} width="clamp(140px, 15vw, 230px)" delay={i * 0.9} />
              <HouseLabel house={house} />
            </motion.button>
          ))}
        </div>

        {/* mobile & tablet: one building at a time, with clear arrows */}
        <MobileCarousel onEnter={handleEnter} />
      </motion.div>
    </motion.div>
  );
}

function SceneBackdrop() {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 72%, #1a2152 0%, #111736 38%, #090d1e 78%)",
        }}
      />
      {/* the brand grid — one static layer */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(244,246,251,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(244,246,251,0.9) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(to bottom, transparent, black 20%, black 65%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 20%, black 65%, transparent)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-[32%] h-24 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 40% 100% at 50% 100%, rgba(240,121,31,0.3), transparent 70%)",
        }}
      />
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
    </>
  );
}

function HouseLabel({ house, big }: { house: HouseDef; big?: boolean }) {
  return (
    <div className="hud-plate mt-3 flex items-stretch text-left transition-colors duration-200 group-hover:border-gx-orange group-focus-visible:border-gx-orange">
      <span className="font-mono flex items-center border-r border-white/15 px-2.5 text-xs text-gx-orange">
        {menuNumber(house)}
      </span>
      <span className="flex flex-col px-3 py-2">
        <span
          className={`font-display uppercase leading-none tracking-tight text-white ${
            big ? "text-2xl" : "text-lg"
          }`}
        >
          {house.navLabel}
        </span>
        <span className="mt-1 max-w-[190px] text-[11px] leading-snug text-gx-white/65">
          {house.tagline}
        </span>
        <span className="font-mono mt-1.5 text-[11px] uppercase tracking-wider text-gx-orange">
          Enter{" "}
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </span>
      </span>
    </div>
  );
}

function BuildingCutout({
  house,
  width,
  glow,
  delay = 0,
  priority,
}: {
  house: HouseDef;
  width: string;
  glow?: boolean;
  delay?: number;
  priority?: boolean;
}) {
  return (
    <div
      className="gx-float relative"
      style={{ width, aspectRatio: house.ratio, animationDelay: `${-delay}s` }}
    >
      <div className="relative h-full w-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.04]">
        {glow && (
          <div
            className="absolute -inset-10 -z-10"
            style={{ background: "radial-gradient(closest-side, rgba(240,121,31,0.25), transparent)" }}
            aria-hidden
          />
        )}
        <Image
          src={house.image}
          alt={house.navLabel}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 70vw, 25vw"
          className="object-contain object-bottom drop-shadow-[0_18px_18px_rgba(0,0,0,0.5)]"
        />
        <div
          className="absolute -bottom-2 left-1/2 h-4 w-[75%] -translate-x-1/2"
          style={{ background: "radial-gradient(closest-side, rgba(0,0,0,0.55), transparent)" }}
          aria-hidden
        />
      </div>
    </div>
  );
}

/** Mobile/tablet: swipe or use the arrows to move one building at a time; each has a big Enter button. */
function MobileCarousel({ onEnter }: { onEnter: (key: HouseKey, el: HTMLElement) => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [hasMoved, setHasMoved] = useState(false);
  const total = HOUSES.length;

  function handleScroll() {
    const el = trackRef.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== index) {
      setIndex(i);
      setHasMoved(true);
    }
  }

  function goToSlide(i: number) {
    const el = trackRef.current;
    if (!el) return;
    const next = Math.max(0, Math.min(total - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    setHasMoved(true);
  }

  return (
    <div className="absolute inset-x-0 bottom-0 top-[216px] flex flex-col lg:hidden">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overscroll-x-contain no-scrollbar"
      >
        {HOUSES.map((house) => (
          <div
            key={house.key}
            className="flex w-full shrink-0 snap-center flex-col items-center justify-center px-6"
          >
            <button
              onClick={(e) => onEnter(house.key, e.currentTarget)}
              className="group focus:outline-none"
              aria-label={`Go inside ${house.navLabel}`}
            >
              <BuildingCutout
                house={house}
                width="min(62vw, 30dvh, 300px)"
                glow={house.isHQ}
                priority={house.isHQ}
              />
            </button>
            <p className="font-mono mt-4 text-[11px] text-gx-orange">
              {menuNumber(house)} / {String(total).padStart(2, "0")}
            </p>
            <h2 className="font-display mt-1 text-2xl uppercase leading-none tracking-tight text-white">
              {house.navLabel}
            </h2>
            <p className="mt-1.5 text-center text-sm text-gx-white/70">{house.tagline}</p>
            <button
              onClick={(e) => onEnter(house.key, e.currentTarget)}
              className="font-mono mt-4 border-2 border-gx-orange bg-gx-orange px-6 py-2.5 text-sm font-semibold uppercase tracking-wider text-gx-navy-deep active:bg-transparent active:text-gx-orange"
            >
              Go inside →
            </button>
          </div>
        ))}
      </div>

      {/* controls */}
      <div className="relative px-4 pb-6 pt-3">
        {!hasMoved && (
          <p className="font-mono pointer-events-none absolute inset-x-0 -top-3 text-center text-[11px] uppercase tracking-wider text-gx-white/70">
            Swipe or tap the arrows to see all {total} <span className="gx-nudge inline-block">→</span>
          </p>
        )}
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => goToSlide(index - 1)}
            disabled={index === 0}
            className="flex h-12 w-12 items-center justify-center border border-white/25 bg-gx-navy-deep text-xl text-white disabled:opacity-25"
            aria-label="Previous building"
          >
            ←
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Buildings">
            {HOUSES.map((house, i) => (
              <button
                key={house.key}
                onClick={() => goToSlide(i)}
                role="tab"
                aria-selected={i === index}
                aria-label={house.navLabel}
                className={`h-2.5 transition-all duration-200 ${
                  i === index ? "w-6 bg-gx-orange" : "w-2.5 bg-white/30"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => goToSlide(index + 1)}
            disabled={index === total - 1}
            className="flex h-12 w-12 items-center justify-center border border-gx-orange bg-gx-orange text-xl text-gx-navy-deep disabled:border-white/25 disabled:bg-gx-navy-deep disabled:text-white disabled:opacity-25"
            aria-label="Next building"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

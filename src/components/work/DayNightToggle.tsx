"use client";

import { useState } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import { GridReveal } from "@/components/ui/GridReveal";

export function DayNightToggle({ image, alt }: { image: string; alt: string }) {
  const [night, setNight] = useState(false);

  return (
    <div>
      <GridReveal
        className="aspect-[4/3] w-full transition-all duration-500"
        style={{
          boxShadow: night ? "0 0 60px 8px rgba(239,123,35,0.35)" : "none",
          filter: night ? "brightness(0.6) contrast(1.15) saturate(1.1)" : "none",
        }}
      >
        <SmartImage src={image} alt={alt} className="h-full w-full object-cover" />
        {night && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background: "radial-gradient(circle at 50% 35%, rgba(239,123,35,0.55), transparent 60%)",
              mixBlendMode: "screen",
            }}
          />
        )}
      </GridReveal>
      <div className="mt-3 flex border border-white/15 font-mono text-[10px] uppercase tracking-widest">
        <button
          onClick={() => setNight(false)}
          className={`flex-1 py-2 transition ${!night ? "bg-white text-navy-deep" : "text-ink-secondary hover:text-white"}`}
        >
          Daylight
        </button>
        <button
          onClick={() => setNight(true)}
          className={`flex-1 py-2 transition ${night ? "bg-orange text-navy-deep" : "text-ink-secondary hover:text-white"}`}
        >
          Night Illumination
        </button>
      </div>
    </div>
  );
}

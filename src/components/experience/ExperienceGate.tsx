"use client";

import dynamic from "next/dynamic";
import { useExperienceSupport } from "./useExperienceSupport";
import { Hero } from "@/components/sections/Hero";

const GridXExperience = dynamic(() => import("./GridXExperience").then((m) => m.GridXExperience), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen w-full items-center justify-center border-b border-white/10 bg-navy-deep">
      <p className="font-mono text-xs uppercase tracking-widest text-ink-secondary">Loading the studio…</p>
    </div>
  ),
});

/**
 * Renders the 3D walkthrough when the browser can actually handle it
 * (WebGL present, no "prefers-reduced-motion", no Save-Data), and the normal
 * 2D hero otherwise — nobody loses the ability to reach the shop/portfolio.
 */
export function ExperienceGate() {
  const support = useExperienceSupport();

  if (support === "unsupported") return <Hero />;
  if (support === "checking") {
    return <div className="h-screen w-full border-b border-white/10 bg-navy-deep" />;
  }
  return <GridXExperience />;
}

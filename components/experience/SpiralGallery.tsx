"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import SmartImage from "@/components/ui/SmartImage";
import type { Project } from "@/lib/supabase/types";

const CARD_WIDTH = 280;
const CARD_GAP = 48;
const STEP = CARD_WIDTH + CARD_GAP;

export default function SpiralGallery({
  projects,
  onOpen,
}: {
  projects: Project[];
  onOpen: (p: Project) => void;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  // with the row padded by (50% - half a card), card i is centered when scrollLeft === i * STEP
  const scrollX = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    indexRef.current = 0;
    setIndex(0);
    function update() {
      if (!el) return;
      scrollX.set(el.scrollLeft);
      const i = Math.round(el.scrollLeft / STEP);
      if (i !== indexRef.current) {
        indexRef.current = i;
        setIndex(i);
      }
    }
    update();
    el.addEventListener("scroll", update, { passive: true });
    return () => el.removeEventListener("scroll", update);
  }, [scrollX, projects]);

  function goTo(i: number) {
    const next = Math.max(0, Math.min(projects.length - 1, i));
    scrollerRef.current?.scrollTo({ left: next * STEP, behavior: "smooth" });
  }

  if (projects.length === 0) return null;

  return (
    <div className="relative">
      <div className="relative" style={{ perspective: "1400px" }}>
        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-12 overflow-x-auto px-[calc(50%-140px)] py-8 no-scrollbar"
        >
          {projects.map((project, i) => (
            <SpiralCard
              key={project.id}
              project={project}
              cardOffset={i * STEP}
              scrollX={scrollX}
              onOpen={onOpen}
            />
          ))}
        </div>

        <button
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          className="absolute left-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/25 bg-gx-navy-deep text-xl text-white transition hover:border-gx-orange hover:text-gx-orange disabled:opacity-20"
          aria-label="Previous project"
        >
          ←
        </button>
        <button
          onClick={() => goTo(index + 1)}
          disabled={index === projects.length - 1}
          className="absolute right-0 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-gx-orange bg-gx-orange text-xl text-gx-navy-deep transition hover:bg-gx-navy-deep hover:text-gx-orange disabled:border-white/25 disabled:bg-gx-navy-deep disabled:text-white disabled:opacity-20"
          aria-label="Next project"
        >
          →
        </button>
      </div>

      <p className="font-mono mt-2 text-center text-xs uppercase tracking-wider text-gx-white/60">
        {index + 1} / {projects.length} · Use the arrows or swipe · click a project for details
      </p>
    </div>
  );
}

function SpiralCard({
  project,
  cardOffset,
  scrollX,
  onOpen,
}: {
  project: Project;
  cardOffset: number;
  scrollX: MotionValue<number>;
  onOpen: (p: Project) => void;
}) {
  const offset = useTransform(scrollX, (sx) => cardOffset - sx);
  const rotateY = useTransform(offset, [-600, 0, 600], [40, 0, -40]);
  const scale = useTransform(offset, [-500, 0, 500], [0.82, 1, 0.82]);
  const z = useTransform(offset, [-500, 0, 500], [-180, 0, -180]);
  const opacity = useTransform(offset, [-650, -200, 0, 200, 650], [0.3, 0.8, 1, 0.8, 0.3]);

  return (
    <motion.button
      onClick={() => onOpen(project)}
      style={{ rotateY, scale, z, opacity, width: CARD_WIDTH, transformStyle: "preserve-3d" }}
      className="group relative shrink-0 snap-center text-left focus:outline-none"
    >
      <div className="relative aspect-[4/5] overflow-hidden border border-white/15 bg-gx-navy">
        <SmartImage
          src={project.cover_image_url}
          alt={project.title}
          fill
          sizes="280px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
        <div className="font-mono absolute inset-x-0 bottom-0 space-y-1 p-4 text-[10px] uppercase tracking-wider text-gx-white/70">
          <p>
            <span className="text-gx-orange">Type:</span> {project.category}
          </p>
          <p>
            <span className="text-gx-orange">Where:</span> {project.location || "—"}
          </p>
          <p>
            <span className="text-gx-orange">Year:</span> {project.year}
          </p>
        </div>
      </div>
      <p className="font-display mt-3 truncate text-sm uppercase tracking-tight text-white">
        {project.title}
      </p>
    </motion.button>
  );
}

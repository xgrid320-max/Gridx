"use client";

import { useEffect, useRef } from "react";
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
  const centerX = useMotionValue(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    function update() {
      if (!el) return;
      centerX.set(el.scrollLeft + el.clientWidth / 2);
    }
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [centerX]);

  return (
    <div className="relative" style={{ perspective: "1400px" }}>
      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-12 overflow-x-auto px-[calc(50%-140px)] py-10 no-scrollbar"
      >
        {projects.map((project, i) => {
          const cardCenter = i * STEP + CARD_WIDTH / 2;
          return (
            <SpiralCard
              key={project.id}
              project={project}
              cardCenter={cardCenter}
              centerX={centerX}
              onOpen={onOpen}
            />
          );
        })}
      </div>
      <p className="font-mono pointer-events-none absolute inset-x-0 -bottom-1 text-center text-[10px] uppercase tracking-[0.25em] text-gx-white/30">
        Drag or scroll to rotate the archive
      </p>
    </div>
  );
}

function SpiralCard({
  project,
  cardCenter,
  centerX,
  onOpen,
}: {
  project: Project;
  cardCenter: number;
  centerX: MotionValue<number>;
  onOpen: (p: Project) => void;
}) {
  const offset = useTransform(centerX, (cx) => cardCenter - cx);
  const rotateY = useTransform(offset, [-600, 0, 600], [48, 0, -48]);
  const scale = useTransform(offset, [-500, 0, 500], [0.8, 1, 0.8]);
  const z = useTransform(offset, [-500, 0, 500], [-220, 0, -220]);
  const opacity = useTransform(offset, [-650, -200, 0, 200, 650], [0.25, 0.75, 1, 0.75, 0.25]);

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
            <span className="text-gx-orange">Client</span>
            {" // "}
            {project.location || "—"}
          </p>
          <p>
            <span className="text-gx-orange">Year</span>
            {" // "}
            {project.year}
          </p>
          <p>
            <span className="text-gx-orange">Discipline</span>
            {" // "}
            {project.category}
          </p>
        </div>
      </div>
      <p className="font-display mt-3 truncate text-sm uppercase tracking-tight text-white">
        {project.title}
      </p>
    </motion.button>
  );
}

"use client";

import { useRef, type RefObject } from "react";
import Link from "next/link";
import { useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import type { Room } from "./content";
import { fallbackProjects } from "@/data/fallback";
import { SmartImage } from "@/components/ui/SmartImage";
import { useScreenProjector } from "./useScreenProjector";

/** How far (in scroll-offset units) from the room's center the panel is fully visible / fully hidden. */
const FULLY_VISIBLE = 0.045;
const FULLY_HIDDEN = 0.11;

/**
 * Lives inside the Canvas: projects the room's anchor point onto screen
 * space and fades/scales the actual card (rendered outside the Canvas,
 * see RoomContentCard) based on scroll distance from the room's center.
 */
export function RoomContentPanelLogic({ room, domRef }: { room: Room; domRef: RefObject<HTMLDivElement | null> }) {
  const scroll = useScroll();
  const extraRef = useRef("");
  useScreenProjector([2.35, 1.75, room.z], domRef, () => extraRef.current);

  useFrame(() => {
    const el = domRef.current;
    if (!el) return;
    const dist = Math.abs(scroll.offset - room.center);
    const t = 1 - Math.min(1, Math.max(0, (dist - FULLY_VISIBLE) / (FULLY_HIDDEN - FULLY_VISIBLE)));
    el.style.opacity = String(t);
    extraRef.current = `translateY(${(1 - t) * 24}px) scale(${0.92 + t * 0.08})`;
  });

  return null;
}

/** The actual card markup — a plain DOM element, a sibling of the Canvas, positioned by RoomContentPanelLogic. */
export function RoomContentCard({ room, domRef }: { room: Room; domRef: RefObject<HTMLDivElement | null> }) {
  const project = fallbackProjects.find((p) => p.category === room.category) ?? fallbackProjects[0];

  return (
    <div
      ref={domRef}
      className="pointer-events-none absolute left-0 top-0 w-[340px] border bg-navy-deep/90 p-5 backdrop-blur-sm"
      style={{ borderColor: room.accent, opacity: 0, boxShadow: `0 0 40px ${room.accent}33` }}
    >
      <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: room.accent }}>
        {room.tagline}
      </p>
      <h3 className="mt-2 font-display text-xl font-bold text-white">{room.title}</h3>
      <SmartImage src={project.cover_image_url} alt={room.title} className="mt-3 aspect-video w-full object-cover" />
      <p className="mt-3 text-xs leading-relaxed text-ink-secondary">{room.description}</p>
      <Link
        href={room.href}
        className="pointer-events-auto mt-4 inline-block border px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-white transition hover:text-navy-deep"
        style={{ borderColor: room.accent }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = room.accent)}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
      >
        View Work ↗
      </Link>
    </div>
  );
}

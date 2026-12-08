"use client";

import { useMemo, useState } from "react";
import Room, { RoomEyebrow, RoomTitle } from "@/components/experience/Room";
import ProjectModal from "@/components/experience/ProjectModal";
import SpiralGallery from "@/components/experience/SpiralGallery";
import type { Project } from "@/lib/supabase/types";

const PLACEHOLDER_PROJECTS: Project[] = [
  {
    id: "placeholder-1",
    slug: "placeholder-interior",
    title: "Concept Interior 01",
    category: "interior design",
    location: "Addis Ababa",
    year: new Date().getFullYear(),
    cover_image_url: "placeholder://Interior Concept",
    gallery: [],
    description: "Placeholder entry — real projects will replace this once added from the admin dashboard.",
    is_lightbox: false,
    before_image_url: null,
    after_image_url: null,
    video_url: null,
    featured: false,
    sort_order: 0,
    created_at: new Date().toISOString(),
  },
  {
    id: "placeholder-2",
    slug: "placeholder-signage",
    title: "Signage Install 02",
    category: "light boxes & banners",
    location: "Addis Ababa",
    year: new Date().getFullYear(),
    cover_image_url: "placeholder://Signage Install",
    gallery: [],
    description: "Placeholder entry — real projects will replace this once added from the admin dashboard.",
    is_lightbox: false,
    before_image_url: null,
    after_image_url: null,
    video_url: null,
    featured: false,
    sort_order: 1,
    created_at: new Date().toISOString(),
  },
  {
    id: "placeholder-3",
    slug: "placeholder-branding",
    title: "Brand Rollout 03",
    category: "business cards",
    location: "Addis Ababa",
    year: new Date().getFullYear(),
    cover_image_url: "placeholder://Brand Rollout",
    gallery: [],
    description: "Placeholder entry — real projects will replace this once added from the admin dashboard.",
    is_lightbox: false,
    before_image_url: null,
    after_image_url: null,
    video_url: null,
    featured: false,
    sort_order: 2,
    created_at: new Date().toISOString(),
  },
];

export default function ProjectsRooms({ projects }: { projects: Project[] }) {
  const source = projects.length > 0 ? projects : PLACEHOLDER_PROJECTS;
  const [active, setActive] = useState<string>("all");
  const [open, setOpen] = useState<Project | null>(null);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(source.map((p) => p.category)))],
    [source]
  );
  const filtered = useMemo(
    () => (active === "all" ? source : source.filter((p) => p.category === active)),
    [active, source]
  );

  return (
    <Room className="min-h-dvh">
      <RoomEyebrow>Our work</RoomEyebrow>
      <RoomTitle>Projects</RoomTitle>
      <p className="mt-3 text-sm text-gx-white/70 sm:text-base">
        Pick a category, then click any project to see photos and details.
      </p>

      {projects.length === 0 && (
        <p className="font-mono mt-2 text-xs uppercase tracking-wide text-gx-white/40">
          Showing placeholder entries — add real projects from /admin
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-px bg-white/10">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`font-mono px-4 py-1.5 text-[11px] uppercase tracking-wider transition ${
              active === c
                ? "bg-gx-orange text-gx-navy-deep"
                : "bg-gx-navy-deep text-gx-white/70 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <SpiralGallery projects={filtered} onOpen={setOpen} />
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </Room>
  );
}

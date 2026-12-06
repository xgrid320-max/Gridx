"use client";

import { useMemo, useState } from "react";
import SmartImage from "@/components/ui/SmartImage";
import Room, { RoomEyebrow, RoomTitle } from "@/components/experience/Room";
import ProjectModal from "@/components/experience/ProjectModal";
import type { Project } from "@/lib/supabase/types";

export default function ProjectsRooms({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string>("all");
  const [open, setOpen] = useState<Project | null>(null);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );
  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <Room className="min-h-dvh">
      <RoomEyebrow>Our work</RoomEyebrow>
      <RoomTitle>Projects</RoomTitle>

      {projects.length === 0 ? (
        <p className="mt-6 text-gx-white/60">Projects are being added — check back soon.</p>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium capitalize transition ${
                  active === c
                    ? "border-gx-orange bg-gx-orange text-gx-navy-deep"
                    : "border-white/15 text-gx-white/70 hover:border-white/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <button
                key={project.id}
                onClick={() => setOpen(project)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 text-left"
              >
                <SmartImage
                  src={project.cover_image_url}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gx-orange">
                    {project.category}
                  </p>
                  <p className="mt-1 font-semibold">{project.title}</p>
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </Room>
  );
}

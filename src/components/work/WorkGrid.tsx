"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/lib/types";
import { ProjectCard } from "@/components/work/ProjectCard";

const FILTERS: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "lightboxes", label: "Lightboxes" },
  { value: "signage", label: "Signage" },
  { value: "interiors", label: "Interiors" },
  { value: "banners", label: "Banners" },
  { value: "branding", label: "Branding" },
  { value: "apparel", label: "Apparel" },
];

export function WorkGrid({
  projects,
  initialCategory = "all",
}: {
  projects: Project[];
  initialCategory?: ProjectCategory | "all";
}) {
  const [filter, setFilter] = useState<ProjectCategory | "all">(initialCategory);

  const filtered = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [projects, filter]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition ${
              filter === f.value
                ? "border-orange bg-orange text-navy-deep"
                : "border-white/15 text-ink-secondary hover:border-orange hover:text-orange"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 font-mono text-xs text-ink-secondary">No projects in this category yet.</p>
      )}
    </div>
  );
}

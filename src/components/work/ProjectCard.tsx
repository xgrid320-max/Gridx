import Link from "next/link";
import type { Project } from "@/lib/types";
import { SmartImage } from "@/components/ui/SmartImage";
import { GridReveal } from "@/components/ui/GridReveal";
import { DayNightToggle } from "@/components/work/DayNightToggle";
import { BeforeAfterSlider } from "@/components/work/BeforeAfterSlider";

const CATEGORY_LABEL: Record<Project["category"], string> = {
  lightboxes: "Lightboxes",
  signage: "Signage",
  interiors: "Interiors",
  banners: "Banners",
  branding: "Branding",
  apparel: "Apparel",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="border border-white/10 bg-navy-elevated/40">
      {project.is_lightbox ? (
        <DayNightToggle image={project.cover_image_url} alt={project.title} />
      ) : project.before_image_url && project.after_image_url ? (
        <BeforeAfterSlider before={project.before_image_url} after={project.after_image_url} alt={project.title} />
      ) : (
        <GridReveal className="aspect-[4/3] w-full">
          <SmartImage src={project.cover_image_url} alt={project.title} className="h-full w-full object-cover" />
        </GridReveal>
      )}

      <Link href={`/work/${project.slug}`} className="block p-5 transition hover:bg-navy-elevated">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-orange">
          <span>{CATEGORY_LABEL[project.category]}</span>
          <span className="text-ink-secondary">
            {project.location} {"//"} {project.year}
          </span>
        </div>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug">{project.title}</h3>
      </Link>
    </article>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { SmartImage } from "@/components/ui/SmartImage";
import { GridReveal } from "@/components/ui/GridReveal";
import { DayNightToggle } from "@/components/work/DayNightToggle";
import { BeforeAfterSlider } from "@/components/work/BeforeAfterSlider";
import { getProjectBySlug } from "@/lib/supabase/queries";

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <Link href="/work" className="font-mono text-xs uppercase tracking-widest text-ink-secondary hover:text-orange">
        ← All Work
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-widest text-orange">
        <span>{project.category}</span>
        <span className="text-ink-secondary">
          {project.location} {"//"} {project.year}
        </span>
      </div>

      <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
      <p className="mt-5 max-w-2xl text-ink-secondary">{project.description}</p>

      <div className="mt-10">
        {project.is_lightbox ? (
          <DayNightToggle image={project.cover_image_url} alt={project.title} />
        ) : project.before_image_url && project.after_image_url ? (
          <BeforeAfterSlider before={project.before_image_url} after={project.after_image_url} alt={project.title} />
        ) : (
          <GridReveal className="aspect-video w-full">
            <SmartImage src={project.cover_image_url} alt={project.title} className="h-full w-full object-cover" />
          </GridReveal>
        )}
      </div>

      {project.gallery.length > 1 && (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {project.gallery.slice(1).map((src, i) => (
            <GridReveal key={i} className="aspect-square w-full">
              <SmartImage src={src} alt={`${project.title} — ${i + 2}`} className="h-full w-full object-cover" />
            </GridReveal>
          ))}
        </div>
      )}

      <div className="mt-16 border border-white/10 p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-orange">Want something like this?</p>
        <Link
          href="/contact"
          className="mt-4 inline-block border border-orange bg-orange px-7 py-3 font-mono text-xs uppercase tracking-widest text-navy-deep transition hover:bg-transparent hover:text-orange"
        >
          Start a Project ↗
        </Link>
      </div>
    </div>
  );
}

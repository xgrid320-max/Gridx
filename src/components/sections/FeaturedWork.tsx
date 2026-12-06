import Link from "next/link";
import type { Project } from "@/lib/types";
import { ProjectCard } from "@/components/work/ProjectCard";

export function FeaturedWork({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  if (featured.length === 0) return null;

  return (
    <section className="border-b border-white/10 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-orange">Selected Work</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Real installations, not renders.
            </h2>
          </div>
          <Link
            href="/work"
            className="hidden font-mono text-xs uppercase tracking-widest text-ink-secondary hover:text-orange sm:block"
          >
            View All Work ↗
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <Link
          href="/work"
          className="mt-8 block text-center font-mono text-xs uppercase tracking-widest text-ink-secondary hover:text-orange sm:hidden"
        >
          View All Work ↗
        </Link>
      </div>
    </section>
  );
}

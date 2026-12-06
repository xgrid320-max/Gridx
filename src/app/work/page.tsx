import { WorkGrid } from "@/components/work/WorkGrid";
import { getProjects } from "@/lib/supabase/queries";

export const metadata = { title: "Our Work — GridX Creatives" };

export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-orange">Our Work</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
        Real projects, start to finish.
      </h1>
      <p className="mt-4 max-w-xl text-ink-secondary">
        Branding, signage, interiors, banners and apparel — designed and produced by GridX.
      </p>

      <div className="mt-12">
        <WorkGrid projects={projects} />
      </div>
    </div>
  );
}

import { Hero } from "@/components/sections/Hero";
import { ServicesIndex } from "@/components/sections/ServicesIndex";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { CTABand } from "@/components/sections/CTABand";
import { getProjects } from "@/lib/supabase/queries";

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <>
      <Hero />
      <ServicesIndex />
      <FeaturedWork projects={projects} />
      <CTABand />
    </>
  );
}

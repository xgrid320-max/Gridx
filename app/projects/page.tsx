import type { Metadata } from "next";
import Experience from "@/components/experience/Experience";
import { getHomeData } from "@/lib/data";

// served from cache for instant loads; admin saves refresh it immediately via revalidatePath
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Projects — GridX",
  description: "What GridX has made — a look at completed projects.",
};

export default async function ProjectsPage() {
  const { projects, products, services, settings } = await getHomeData();

  return (
    <Experience
      projects={projects}
      products={products}
      services={services}
      settings={settings}
      initialHouse="projects"
    />
  );
}

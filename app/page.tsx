import Experience from "@/components/experience/Experience";
import { getHomeData } from "@/lib/data";

// served from cache for instant loads; admin saves refresh it immediately via revalidatePath
export const revalidate = 300;

export default async function Home() {
  const { projects, products, services, settings } = await getHomeData();

  return (
    <Experience
      projects={projects}
      products={products}
      services={services}
      settings={settings}
    />
  );
}

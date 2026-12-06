import Experience from "@/components/experience/Experience";
import { getProducts, getProjects, getServices, getSiteSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [projects, products, services, settings] = await Promise.all([
    getProjects(),
    getProducts(),
    getServices(),
    getSiteSettings(),
  ]);

  return (
    <Experience
      projects={projects}
      products={products}
      services={services}
      settings={settings}
    />
  );
}

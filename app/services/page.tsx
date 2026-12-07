import type { Metadata } from "next";
import Experience from "@/components/experience/Experience";
import { getHomeData } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services — GridX",
  description: "Interior design, printing, branding, and signage — what GridX does.",
};

export default async function ServicesPage() {
  const { projects, products, services, settings } = await getHomeData();

  return (
    <Experience
      projects={projects}
      products={products}
      services={services}
      settings={settings}
      initialHouse="services"
    />
  );
}

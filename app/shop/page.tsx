import type { Metadata } from "next";
import Experience from "@/components/experience/Experience";
import { getHomeData } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop — GridX",
  description: "Take something home — browse GridX's products.",
};

export default async function ShopPage() {
  const { projects, products, services, settings } = await getHomeData();

  return (
    <Experience
      projects={projects}
      products={products}
      services={services}
      settings={settings}
      initialHouse="shop"
    />
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Preloader from "./Preloader";
import Scene from "./Scene";
import HouseView from "./HouseView";
import { HOUSES, type HouseKey } from "./houses";
import AboutRooms from "./rooms/AboutRooms";
import ServicesRooms from "./rooms/ServicesRooms";
import ProjectsRooms from "./rooms/ProjectsRooms";
import ShopRooms from "./rooms/ShopRooms";
import ContactRooms from "./rooms/ContactRooms";
import type { Product, Project, Service, SiteSettings } from "@/lib/supabase/types";

export default function Experience({
  projects,
  products,
  services,
  settings,
}: {
  projects: Project[];
  products: Product[];
  services: Service[];
  settings: SiteSettings;
}) {
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<HouseKey | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  const activeHouse = HOUSES.find((h) => h.key === active) ?? null;

  return (
    <div className="relative">
      <AnimatePresence>{loading && <Preloader />}</AnimatePresence>

      <AnimatePresence mode="wait">
        {activeHouse ? (
          <HouseView key="house" house={activeHouse} onExit={() => setActive(null)}>
            {activeHouse.key === "about" && <AboutRooms aboutText={settings.about_text} />}
            {activeHouse.key === "services" && <ServicesRooms services={services} />}
            {activeHouse.key === "projects" && <ProjectsRooms projects={projects} />}
            {activeHouse.key === "shop" && <ShopRooms products={products} settings={settings} />}
            {activeHouse.key === "contact" && <ContactRooms settings={settings} />}
          </HouseView>
        ) : (
          <Scene key="scene" onEnter={setActive} />
        )}
      </AnimatePresence>
    </div>
  );
}

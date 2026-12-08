"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Preloader from "./Preloader";
import Scene from "./Scene";
import HouseView from "./HouseView";
import TopNav from "./TopNav";
import { HouseNavProvider } from "./HouseNav";
import { HOUSES, type HouseKey } from "./houses";
import AboutRooms from "./rooms/AboutRooms";
import ServicesRooms from "./rooms/ServicesRooms";
import ProjectsRooms from "./rooms/ProjectsRooms";
import ShopRooms from "./rooms/ShopRooms";
import ContactRooms from "./rooms/ContactRooms";
import type { Product, Project, Service, SiteSettings } from "@/lib/supabase/types";

const HOUSE_PATH: Record<HouseKey, string> = {
  about: "/about",
  services: "/services",
  projects: "/projects",
  shop: "/shop",
  contact: "/contact",
};

function pathForHouse(key: HouseKey | null) {
  return key ? HOUSE_PATH[key] : "/";
}

function houseForPath(pathname: string): HouseKey | null {
  const entry = (Object.entries(HOUSE_PATH) as [HouseKey, string][]).find(
    ([, path]) => path === pathname
  );
  return entry?.[0] ?? null;
}

export default function Experience({
  projects,
  products,
  services,
  settings,
  initialHouse,
}: {
  projects: Project[];
  products: Product[];
  services: Service[];
  settings: SiteSettings;
  /** Set when this page was loaded directly at a house's own URL (e.g. /services) — opens straight into it. */
  initialHouse?: HouseKey;
}) {
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<HouseKey | null>(initialHouse ?? null);

  // the brand preloader only on the first visit of a browser session, and short
  useEffect(() => {
    const seen = sessionStorage.getItem("gx-visited");
    sessionStorage.setItem("gx-visited", "1");
    const t = setTimeout(() => setLoading(false), seen ? 0 : 800);
    return () => clearTimeout(t);
  }, []);

  // keep the address bar in sync with which house is open, without a full Next.js navigation —
  // gives every house a real, shareable/bookmarkable URL and makes browser back/forward work.
  const goTo = useCallback((key: HouseKey | null) => {
    setActive(key);
    const path = pathForHouse(key);
    if (window.location.pathname !== path) {
      window.history.pushState(null, "", path);
    }
  }, []);

  useEffect(() => {
    function onPopState() {
      setActive(houseForPath(window.location.pathname));
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const activeHouse = HOUSES.find((h) => h.key === active) ?? null;

  return (
    <HouseNavProvider value={goTo}>
      <div className="relative">
        <AnimatePresence>{loading && <Preloader />}</AnimatePresence>

        <TopNav active={active} onNavigate={goTo} phone={settings.phone} />

        <AnimatePresence mode="wait">
          {activeHouse ? (
            <HouseView key="house" house={activeHouse} onExit={() => goTo(null)}>
              {activeHouse.key === "about" && <AboutRooms aboutText={settings.about_text} />}
              {activeHouse.key === "services" && <ServicesRooms services={services} />}
              {activeHouse.key === "projects" && <ProjectsRooms projects={projects} />}
              {activeHouse.key === "shop" && <ShopRooms products={products} settings={settings} />}
              {activeHouse.key === "contact" && <ContactRooms settings={settings} />}
            </HouseView>
          ) : (
            <Scene key="scene" onEnter={goTo} phone={settings.phone} whatsapp={settings.whatsapp} />
          )}
        </AnimatePresence>
      </div>
    </HouseNavProvider>
  );
}

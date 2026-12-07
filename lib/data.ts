import "server-only";
import { supabase } from "@/lib/supabase/client";
import type { Product, Project, Service, SiteSettings } from "@/lib/supabase/types";

const FALLBACK_SETTINGS: SiteSettings = {
  id: 1,
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  instagram: "",
  facebook: "",
  tiktok: "",
  about_text:
    "GridX is a creative design and advert studio — interior design, print, signage, and branded merchandise, all under one roof.",
};

export async function getProjects(): Promise<Project[]> {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) {
    console.error("getProjects:", error.message);
    return [];
  }
  return data ?? [];
}

export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) {
    console.error("getProducts:", error.message);
    return [];
  }
  return data ?? [];
}

export async function getServices(): Promise<Service[]> {
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) {
    // table may not exist yet until supabase/schema.sql has been run
    console.error("getServices:", error.message);
    return [];
  }
  return data ?? [];
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
  if (error || !data) {
    if (error) console.error("getSiteSettings:", error.message);
    return FALLBACK_SETTINGS;
  }
  return data;
}

export async function getHomeData() {
  const [projects, products, services, settings] = await Promise.all([
    getProjects(),
    getProducts(),
    getServices(),
    getSiteSettings(),
  ]);
  return { projects, products, services, settings };
}

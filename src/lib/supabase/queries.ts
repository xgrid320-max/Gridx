import { supabase } from "./client";
import { fallbackProducts, fallbackProjects } from "@/data/fallback";
import type { OrderInput, Product, Project } from "@/lib/types";
import { generateOrderCode } from "@/lib/format";

export async function getProjects(): Promise<Project[]> {
  if (!supabase) return fallbackProjects;
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error || !data || data.length === 0) return fallbackProjects;
  return data as Project[];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  if (!supabase) return fallbackProjects.find((p) => p.slug === slug) ?? null;
  const { data, error } = await supabase.from("projects").select("*").eq("slug", slug).maybeSingle();
  if (error || !data) return fallbackProjects.find((p) => p.slug === slug) ?? null;
  return data as Project;
}

export async function getProducts(): Promise<Product[]> {
  if (!supabase) return fallbackProducts;
  const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
  if (error || !data || data.length === 0) return fallbackProducts;
  return data as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!supabase) return fallbackProducts.find((p) => p.slug === slug) ?? null;
  const { data, error } = await supabase.from("products").select("*").eq("slug", slug).maybeSingle();
  if (error || !data) return fallbackProducts.find((p) => p.slug === slug) ?? null;
  return data as Product;
}

/**
 * Inserts the order when Supabase is configured; otherwise it still returns
 * an order code so checkout can complete via WhatsApp-only confirmation
 * (the v1 flow described in the brief — no payment gateway yet).
 */
export async function submitOrder(input: OrderInput): Promise<{ orderCode: string; saved: boolean }> {
  const orderCode = generateOrderCode();
  if (!supabase) return { orderCode, saved: false };

  const { error } = await supabase.from("orders").insert({
    order_code: orderCode,
    customer_name: input.customer_name,
    phone: input.phone,
    branch: input.branch,
    city_area: input.city_area,
    address: input.address,
    delivery_method: input.delivery_method,
    payment_method: input.payment_method,
    payment_reference: input.payment_reference,
    notes: input.notes,
    items: input.items,
    total_etb: input.total_etb,
  });

  return { orderCode, saved: !error };
}

export async function submitContactMessage(input: {
  name: string;
  phone: string;
  service_type: string;
  message: string;
}): Promise<{ saved: boolean }> {
  if (!supabase) return { saved: false };
  const { error } = await supabase.from("contact_messages").insert(input);
  return { saved: !error };
}

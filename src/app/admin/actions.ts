"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, setAdminSession, clearAdminSession, isAdminAuthed } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase/admin-client";
import type { ProjectCategory } from "@/lib/types";

async function requireAuthed() {
  if (!(await isAdminAuthed())) redirect("/admin/login");
}

export async function loginAction(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    redirect("/admin/login?error=1");
  }
  await setAdminSession();
  redirect("/admin");
}

export async function logoutAction() {
  await clearAdminSession();
  redirect("/admin/login");
}

function linesToArray(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function commaToArray(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

async function uploadIfPresent(file: FormDataEntryValue | null, pathPrefix: string): Promise<string | null> {
  if (!(file instanceof File) || file.size === 0 || !supabaseAdmin) return null;
  const ext = file.name.split(".").pop() || "jpg";
  const path = `${pathPrefix}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  const { error } = await supabaseAdmin.storage.from("media").upload(path, buffer, {
    contentType: file.type || "image/jpeg",
  });
  if (error) throw new Error(error.message);
  const { data } = supabaseAdmin.storage.from("media").getPublicUrl(path);
  return data.publicUrl;
}

function revalidateSiteContent() {
  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/shop");
}

export async function saveProjectAction(formData: FormData) {
  await requireAuthed();
  if (!supabaseAdmin) throw new Error("Supabase admin client not configured — set SUPABASE_SECRET_KEY");

  const id = String(formData.get("id") ?? "").trim();
  const uploadedCover = await uploadIfPresent(formData.get("coverImageFile"), "projects");
  const coverUrl = uploadedCover || String(formData.get("cover_image_url") ?? "").trim();

  const row = {
    slug: String(formData.get("slug") ?? "").trim(),
    title: String(formData.get("title") ?? "").trim(),
    category: String(formData.get("category") ?? "branding") as ProjectCategory,
    location: String(formData.get("location") ?? "").trim(),
    year: Number(formData.get("year") ?? new Date().getFullYear()),
    cover_image_url: coverUrl,
    gallery: linesToArray(formData.get("gallery")),
    description: String(formData.get("description") ?? "").trim(),
    is_lightbox: formData.get("is_lightbox") === "on",
    before_image_url: String(formData.get("before_image_url") ?? "").trim() || null,
    after_image_url: String(formData.get("after_image_url") ?? "").trim() || null,
    featured: formData.get("featured") === "on",
    sort_order: Number(formData.get("sort_order") ?? 0),
  };

  if (id) {
    const { error } = await supabaseAdmin.from("projects").update(row).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabaseAdmin.from("projects").insert(row);
    if (error) throw new Error(error.message);
  }

  revalidateSiteContent();
  redirect("/admin");
}

export async function deleteProjectAction(formData: FormData) {
  await requireAuthed();
  if (!supabaseAdmin) throw new Error("Supabase admin client not configured");
  const id = String(formData.get("id") ?? "");
  const { error } = await supabaseAdmin.from("projects").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidateSiteContent();
}

export async function saveProductAction(formData: FormData) {
  await requireAuthed();
  if (!supabaseAdmin) throw new Error("Supabase admin client not configured — set SUPABASE_SECRET_KEY");

  const id = String(formData.get("id") ?? "").trim();
  const uploadedImage = await uploadIfPresent(formData.get("imageFile"), "products");
  const existingImages = linesToArray(formData.get("images"));
  const images = uploadedImage ? [uploadedImage, ...existingImages] : existingImages;

  const row = {
    slug: String(formData.get("slug") ?? "").trim(),
    name: String(formData.get("name") ?? "").trim(),
    category: String(formData.get("category") ?? "t-shirts").trim(),
    price_etb: Number(formData.get("price_etb") ?? 0),
    images,
    sizes: commaToArray(formData.get("sizes")),
    colors: commaToArray(formData.get("colors")),
    description: String(formData.get("description") ?? "").trim(),
    in_stock: formData.get("in_stock") === "on",
    featured: formData.get("featured") === "on",
  };

  if (id) {
    const { error } = await supabaseAdmin.from("products").update(row).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabaseAdmin.from("products").insert(row);
    if (error) throw new Error(error.message);
  }

  revalidateSiteContent();
  redirect("/admin");
}

export async function deleteProductAction(formData: FormData) {
  await requireAuthed();
  if (!supabaseAdmin) throw new Error("Supabase admin client not configured");
  const id = String(formData.get("id") ?? "");
  const { error } = await supabaseAdmin.from("products").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidateSiteContent();
}

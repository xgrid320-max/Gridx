"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { uploadMediaFile, uploadMediaFiles } from "@/lib/supabase/storage";
import { checkPassword, createSessionToken, COOKIE_NAME, MAX_AGE_SECONDS } from "@/lib/admin-auth";
import { slugify, splitList } from "@/lib/format";

type AdminTab = "projects" | "products" | "services" | "settings";

/** Refresh the live site, then send the admin back to the list with a confirmation toast. */
function done(tab: AdminTab, message: string): never {
  revalidatePath("/", "layout");
  redirect(`/admin?tab=${tab}&saved=${encodeURIComponent(message)}`);
}

// ---------- auth ----------

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const password = String(formData.get("password") || "");
  if (!checkPassword(password)) {
    return { error: "Incorrect password." };
  }
  const jar = await cookies();
  jar.set(COOKIE_NAME, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: MAX_AGE_SECONDS,
    path: "/",
  });
  redirect("/admin");
}

export async function logout() {
  const jar = await cookies();
  jar.delete(COOKIE_NAME);
  redirect("/admin/login");
}

// ---------- projects ----------

export async function saveProject(formData: FormData) {
  const id = String(formData.get("id") || "");
  const title = String(formData.get("title") || "");

  const uploadedCover = await uploadMediaFile(formData.get("cover_image_file") as File | null, "projects");
  const uploadedGallery = await uploadMediaFiles(formData.getAll("gallery_files") as File[], "projects");
  const uploadedVideo = await uploadMediaFile(formData.get("video_file") as File | null, "projects");

  const payload = {
    slug: slugify(String(formData.get("slug") || title)),
    title,
    category: String(formData.get("category") || ""),
    location: String(formData.get("location") || ""),
    year: Number(formData.get("year")) || new Date().getFullYear(),
    cover_image_url: uploadedCover || String(formData.get("cover_image_url") || ""),
    gallery: [...splitList(String(formData.get("gallery") || "")), ...uploadedGallery],
    video_url: uploadedVideo || String(formData.get("video_url") || "") || null,
    description: String(formData.get("description") || ""),
    is_lightbox: formData.get("is_lightbox") === "on",
    before_image_url: String(formData.get("before_image_url") || "") || null,
    after_image_url: String(formData.get("after_image_url") || "") || null,
    featured: formData.get("featured") === "on",
    sort_order: Number(formData.get("sort_order")) || 0,
  };

  const { error } = id
    ? await supabaseAdmin.from("projects").update(payload).eq("id", id)
    : await supabaseAdmin.from("projects").insert(payload);
  if (error) throw new Error(error.message);
  done("projects", id ? `Saved "${title}"` : `Added "${title}"`);
}

export async function deleteProject(formData: FormData) {
  const id = String(formData.get("id") || "");
  const { error } = await supabaseAdmin.from("projects").delete().eq("id", id);
  if (error) throw new Error(error.message);
  done("projects", "Project deleted");
}

// ---------- products ----------

export async function saveProduct(formData: FormData) {
  const id = String(formData.get("id") || "");
  const name = String(formData.get("name") || "");

  const uploadedImages = await uploadMediaFiles(formData.getAll("image_files") as File[], "products");

  const payload = {
    slug: slugify(String(formData.get("slug") || name)),
    name,
    category: String(formData.get("category") || ""),
    price_etb: Number(formData.get("price_etb")) || 0,
    images: [...splitList(String(formData.get("images") || "")), ...uploadedImages],
    sizes: splitList(String(formData.get("sizes") || "")),
    colors: splitList(String(formData.get("colors") || "")),
    description: String(formData.get("description") || ""),
    in_stock: formData.get("in_stock") === "on",
    featured: formData.get("featured") === "on",
  };

  const { error } = id
    ? await supabaseAdmin.from("products").update(payload).eq("id", id)
    : await supabaseAdmin.from("products").insert(payload);
  if (error) throw new Error(error.message);
  done("products", id ? `Saved "${name}"` : `Added "${name}"`);
}

export async function deleteProduct(formData: FormData) {
  const id = String(formData.get("id") || "");
  const { error } = await supabaseAdmin.from("products").delete().eq("id", id);
  if (error) throw new Error(error.message);
  done("products", "Product deleted");
}

// ---------- services ----------

export async function saveService(formData: FormData) {
  const id = String(formData.get("id") || "");
  const title = String(formData.get("title") || "");

  const uploadedImage = await uploadMediaFile(formData.get("image_file") as File | null, "services");

  const payload = {
    slug: slugify(String(formData.get("slug") || title)),
    title,
    description: String(formData.get("description") || ""),
    image_url: uploadedImage || String(formData.get("image_url") || ""),
    sort_order: Number(formData.get("sort_order")) || 0,
  };

  const { error } = id
    ? await supabaseAdmin.from("services").update(payload).eq("id", id)
    : await supabaseAdmin.from("services").insert(payload);
  if (error) throw new Error(error.message);
  done("services", id ? `Saved "${title}"` : `Added "${title}"`);
}

export async function deleteService(formData: FormData) {
  const id = String(formData.get("id") || "");
  const { error } = await supabaseAdmin.from("services").delete().eq("id", id);
  if (error) throw new Error(error.message);
  done("services", "Service deleted");
}

// ---------- site settings ----------

export async function saveSettings(formData: FormData) {
  const payload = {
    phone: String(formData.get("phone") || ""),
    whatsapp: String(formData.get("whatsapp") || ""),
    email: String(formData.get("email") || ""),
    address: String(formData.get("address") || ""),
    instagram: String(formData.get("instagram") || ""),
    facebook: String(formData.get("facebook") || ""),
    tiktok: String(formData.get("tiktok") || ""),
    about_text: String(formData.get("about_text") || ""),
  };
  const { error } = await supabaseAdmin.from("site_settings").update(payload).eq("id", 1);
  if (error) throw new Error(error.message);
  done("settings", "Settings saved");
}

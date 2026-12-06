"use server";

import { supabaseAdmin } from "@/lib/supabase/admin";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function submitContactMessage(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in your name, email, and a message." };
  }

  const { error } = await supabaseAdmin
    .from("contact_messages")
    .insert({ name, email, phone, message });

  if (error) {
    console.error("submitContactMessage:", error.message);
    return {
      status: "error",
      message: "Something went wrong on our end. Please try WhatsApp or email instead.",
    };
  }

  return { status: "success", message: "Thanks — we'll get back to you soon." };
}

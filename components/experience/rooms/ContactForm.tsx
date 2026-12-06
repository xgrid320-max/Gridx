"use client";

import { useActionState } from "react";
import { submitContactMessage, type ContactFormState } from "@/app/actions";

const initialState: ContactFormState = { status: "idle" };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactMessage, initialState);

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-gx-orange/30 bg-gx-orange/10 p-6 text-sm text-gx-white/90">
        {state.message}
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      <input
        name="name"
        required
        placeholder="Your name"
        className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-gx-white/40 focus:border-gx-orange"
      />
      <input
        name="email"
        type="email"
        required
        placeholder="Email"
        className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-gx-white/40 focus:border-gx-orange"
      />
      <input
        name="phone"
        placeholder="Phone (optional)"
        className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-gx-white/40 focus:border-gx-orange sm:col-span-2"
      />
      <textarea
        name="message"
        required
        rows={4}
        placeholder="What do you need help with?"
        className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-gx-white/40 focus:border-gx-orange sm:col-span-2"
      />
      {state.status === "error" && (
        <p className="text-sm text-red-400 sm:col-span-2">{state.message}</p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-full bg-gx-orange px-6 py-3 text-sm font-semibold text-gx-navy-deep transition hover:brightness-110 disabled:opacity-60 sm:col-span-2 sm:w-fit"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

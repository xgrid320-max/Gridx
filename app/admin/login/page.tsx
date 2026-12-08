"use client";

import Image from "next/image";
import { useActionState } from "react";
import { login, type LoginState } from "../actions";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <div
      className="flex min-h-dvh items-center justify-center bg-gx-navy px-4 font-sans"
      style={{
        backgroundImage:
          "linear-gradient(rgba(244,246,251,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(244,246,251,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <form
        action={formAction}
        className="relative w-full max-w-sm border border-white/15 border-t-2 border-t-gx-orange bg-gx-navy-deep p-8 shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
      >
        <div className="relative mb-6 h-10 w-32">
          <Image src="/images/brand/gridx-logo.png" alt="GridX" fill sizes="128px" className="object-contain object-left" />
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-gx-orange">Staff only</p>
        <h1 className="font-display mt-1 text-3xl uppercase leading-none tracking-tight text-white">Admin</h1>
        <p className="mt-2 text-sm text-gx-white/55">Enter the admin password to manage the site.</p>

        <label className="mt-6 block">
          <span className="font-mono mb-1.5 block text-[11px] uppercase tracking-wider text-gx-white/55">
            Password
          </span>
          <input
            type="password"
            name="password"
            required
            autoFocus
            className="w-full border border-white/15 bg-gx-navy px-4 py-3 text-sm text-white outline-none transition focus:border-gx-orange"
          />
        </label>
        {state?.error && (
          <p className="mt-3 border-l-2 border-red-400 bg-red-400/10 px-3 py-2 text-sm text-red-300">{state.error}</p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="font-mono mt-5 w-full border-2 border-gx-orange bg-gx-orange px-5 py-3 text-sm font-semibold uppercase tracking-wider text-gx-navy-deep transition hover:bg-transparent hover:text-gx-orange disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Checking…" : "Sign in →"}
        </button>
      </form>
    </div>
  );
}

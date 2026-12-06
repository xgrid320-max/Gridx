"use client";

import Image from "next/image";
import { useActionState } from "react";
import { login, type LoginState } from "../actions";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <div className="flex min-h-dvh items-center justify-center bg-gx-navy px-4">
      <form
        action={formAction}
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-gx-navy-deep p-8"
      >
        <div className="relative mx-auto mb-6 h-10 w-32">
          <Image src="/images/brand/gridx-logo.png" alt="GridX" fill sizes="128px" className="object-contain" />
        </div>
        <h1 className="text-lg font-semibold">GridX Admin</h1>
        <p className="mt-1 text-sm text-gx-white/50">Enter the admin password to continue.</p>
        <input
          type="password"
          name="password"
          required
          autoFocus
          placeholder="Password"
          className="mt-6 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none focus:border-gx-orange"
        />
        {state?.error && <p className="mt-3 text-sm text-red-400">{state.error}</p>}
        <button
          type="submit"
          disabled={pending}
          className="mt-5 w-full rounded-full bg-gx-orange px-5 py-3 text-sm font-semibold text-gx-navy-deep transition hover:brightness-110 disabled:opacity-60"
        >
          {pending ? "Checking…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

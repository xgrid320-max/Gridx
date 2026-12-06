import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/admin-auth";
import { loginAction } from "@/app/admin/actions";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdminAuthed()) redirect("/admin");
  const { error } = await searchParams;

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-orange">GridX Admin</p>
      <h1 className="mt-3 font-display text-2xl font-bold">Sign in</h1>
      <form action={loginAction} className="mt-8 space-y-4">
        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          autoFocus
          className="gx-input"
        />
        {error && (
          <p className="font-mono text-xs uppercase tracking-widest text-orange">Wrong password — try again.</p>
        )}
        <button
          type="submit"
          className="w-full border border-orange bg-orange py-3 font-mono text-xs uppercase tracking-widest text-navy-deep transition hover:bg-transparent hover:text-orange"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}

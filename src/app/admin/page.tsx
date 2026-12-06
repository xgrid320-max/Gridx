import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase/admin-client";
import { logoutAction, deleteProjectAction, deleteProductAction } from "@/app/admin/actions";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { ProductForm } from "@/components/admin/ProductForm";
import { ConfirmSubmitButton } from "@/components/admin/ConfirmSubmitButton";
import type { Project, Product } from "@/lib/types";

export default async function AdminDashboardPage() {
  if (!(await isAdminAuthed())) redirect("/admin/login");

  if (!supabaseAdmin) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-orange">Admin</p>
        <h1 className="mt-3 font-display text-2xl font-bold">Supabase admin client not configured</h1>
        <p className="mt-3 text-ink-secondary">
          Set <code className="text-orange">SUPABASE_SECRET_KEY</code> in .env.local and restart the dev server.
        </p>
      </div>
    );
  }

  const [{ data: projects }, { data: products }] = await Promise.all([
    supabaseAdmin.from("projects").select("*").order("sort_order", { ascending: true }),
    supabaseAdmin.from("products").select("*").order("created_at", { ascending: false }),
  ]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-orange">GridX Admin</p>
          <h1 className="mt-2 font-display text-3xl font-bold">Content Dashboard</h1>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-widest text-ink-secondary hover:border-orange hover:text-orange"
          >
            Sign Out
          </button>
        </form>
      </div>

      {/* ---- Projects ---- */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold">Projects ({projects?.length ?? 0})</h2>

        <details className="mt-4 border border-orange/40">
          <summary className="cursor-pointer select-none bg-orange/10 px-5 py-3 font-mono text-xs uppercase tracking-widest text-orange">
            + Add New Project
          </summary>
          <div className="p-5 pt-0">
            <ProjectForm />
          </div>
        </details>

        <div className="mt-4 space-y-2">
          {(projects as Project[] | null)?.map((project) => (
            <details key={project.id} className="border border-white/10">
              <summary className="flex cursor-pointer select-none items-center justify-between gap-3 px-5 py-3 font-mono text-xs uppercase tracking-widest">
                <span className="truncate">
                  {project.title} <span className="text-ink-secondary">— {project.category}</span>
                </span>
                {project.featured && <span className="shrink-0 text-orange">★ featured</span>}
              </summary>
              <div className="space-y-3 p-5 pt-0">
                <ProjectForm project={project} />
                <form action={deleteProjectAction}>
                  <input type="hidden" name="id" value={project.id} />
                  <ConfirmSubmitButton
                    label="Delete Project"
                    confirmText={`Delete "${project.title}"? This can't be undone.`}
                    className="border border-white/20 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-ink-secondary hover:border-red-400 hover:text-red-400"
                  />
                </form>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ---- Products ---- */}
      <section className="mt-16">
        <h2 className="font-display text-xl font-bold">Products ({products?.length ?? 0})</h2>

        <details className="mt-4 border border-orange/40">
          <summary className="cursor-pointer select-none bg-orange/10 px-5 py-3 font-mono text-xs uppercase tracking-widest text-orange">
            + Add New Product
          </summary>
          <div className="p-5 pt-0">
            <ProductForm />
          </div>
        </details>

        <div className="mt-4 space-y-2">
          {(products as Product[] | null)?.map((product) => (
            <details key={product.id} className="border border-white/10">
              <summary className="flex cursor-pointer select-none items-center justify-between gap-3 px-5 py-3 font-mono text-xs uppercase tracking-widest">
                <span className="truncate">{product.name}</span>
                <span className="shrink-0 text-ink-secondary">{product.price_etb} ETB</span>
              </summary>
              <div className="space-y-3 p-5 pt-0">
                <ProductForm product={product} />
                <form action={deleteProductAction}>
                  <input type="hidden" name="id" value={product.id} />
                  <ConfirmSubmitButton
                    label="Delete Product"
                    confirmText={`Delete "${product.name}"? This can't be undone.`}
                    className="border border-white/20 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-ink-secondary hover:border-red-400 hover:text-red-400"
                  />
                </form>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

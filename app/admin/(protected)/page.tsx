import { supabaseAdmin } from "@/lib/supabase/admin";
import type { ContactMessage, Product, Project, Service, SiteSettings } from "@/lib/supabase/types";
import ProjectForm from "@/components/admin/ProjectForm";
import ProductForm from "@/components/admin/ProductForm";
import ServiceForm from "@/components/admin/ServiceForm";
import SettingsForm from "@/components/admin/SettingsForm";
import { logout } from "../actions";

export const dynamic = "force-dynamic";

async function loadAll() {
  const [projects, products, services, settingsRes, messages] = await Promise.all([
    supabaseAdmin.from("projects").select("*").order("sort_order"),
    supabaseAdmin.from("products").select("*").order("created_at"),
    supabaseAdmin.from("services").select("*").order("sort_order"),
    supabaseAdmin.from("site_settings").select("*").eq("id", 1).maybeSingle(),
    supabaseAdmin.from("contact_messages").select("*").order("created_at", { ascending: false }),
  ]);
  return {
    projects: (projects.data ?? []) as Project[],
    products: (products.data ?? []) as Product[],
    services: (services.data ?? []) as Service[],
    settings: (settingsRes.data ?? {
      id: 1,
      phone: "",
      whatsapp: "",
      email: "",
      address: "",
      instagram: "",
      facebook: "",
      tiktok: "",
      about_text: "",
    }) as SiteSettings,
    messages: (messages.data ?? []) as ContactMessage[],
    errors: {
      services: services.error?.message,
      settings: settingsRes.error?.message,
      messages: messages.error?.message,
    },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-gx-navy-deep p-5">{children}</div>
  );
}

export default async function AdminDashboard() {
  const { projects, products, services, settings, messages, errors } = await loadAll();
  const missingTables = errors.services || errors.settings;

  return (
    <div className="min-h-dvh bg-gx-navy px-4 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">GridX Admin</h1>
            <p className="text-sm text-gx-white/50">Manage everything shown on the live site.</p>
          </div>
          <form action={logout}>
            <button className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-gx-white/70 hover:border-gx-orange hover:text-gx-orange">
              Log out
            </button>
          </form>
        </div>

        {missingTables && (
          <div className="mb-10 rounded-2xl border border-yellow-500/30 bg-yellow-500/10 p-5 text-sm text-yellow-200">
            Some tables (services / site_settings) aren&apos;t set up in Supabase yet. Run{" "}
            <code className="rounded bg-black/30 px-1.5 py-0.5">supabase/schema.sql</code> in the
            Supabase SQL editor, then{" "}
            <code className="rounded bg-black/30 px-1.5 py-0.5">supabase/seed.sql</code>.
          </div>
        )}

        <Section title="Projects house">
          <Card>
            <p className="mb-3 text-sm font-medium text-gx-white/60">Add a new project</p>
            <ProjectForm />
          </Card>
          {projects.map((p) => (
            <details key={p.id} className="group rounded-2xl border border-white/10 bg-gx-navy-deep">
              <summary className="cursor-pointer list-none px-5 py-4 text-sm font-medium">
                <span className="text-gx-orange">{p.category}</span> — {p.title}
              </summary>
              <div className="border-t border-white/10 p-5">
                <ProjectForm project={p} />
              </div>
            </details>
          ))}
        </Section>

        <Section title="Shop products">
          <Card>
            <p className="mb-3 text-sm font-medium text-gx-white/60">Add a new product</p>
            <ProductForm />
          </Card>
          {products.map((p) => (
            <details key={p.id} className="group rounded-2xl border border-white/10 bg-gx-navy-deep">
              <summary className="cursor-pointer list-none px-5 py-4 text-sm font-medium">
                <span className="text-gx-orange">{p.category}</span> — {p.name}
              </summary>
              <div className="border-t border-white/10 p-5">
                <ProductForm product={p} />
              </div>
            </details>
          ))}
        </Section>

        <Section title="Services house">
          <Card>
            <p className="mb-3 text-sm font-medium text-gx-white/60">Add a new service</p>
            <ServiceForm />
          </Card>
          {services.map((s) => (
            <details key={s.id} className="group rounded-2xl border border-white/10 bg-gx-navy-deep">
              <summary className="cursor-pointer list-none px-5 py-4 text-sm font-medium">{s.title}</summary>
              <div className="border-t border-white/10 p-5">
                <ServiceForm service={s} />
              </div>
            </details>
          ))}
        </Section>

        <Section title="Contact house & site settings">
          <Card>
            <SettingsForm settings={settings} />
          </Card>
        </Section>

        <Section title={`Messages (${messages.length})`}>
          {messages.length === 0 && (
            <p className="text-sm text-gx-white/50">No messages yet.</p>
          )}
          {messages.map((m) => (
            <Card key={m.id}>
              <div className="flex items-center justify-between">
                <p className="font-semibold">{m.name}</p>
                <p className="text-xs text-gx-white/40">
                  {new Date(m.created_at).toLocaleString()}
                </p>
              </div>
              <p className="text-sm text-gx-white/60">
                {m.email}
                {m.phone ? ` · ${m.phone}` : ""}
              </p>
              <p className="mt-2 text-sm text-gx-white/80">{m.message}</p>
            </Card>
          ))}
        </Section>
      </div>
    </div>
  );
}

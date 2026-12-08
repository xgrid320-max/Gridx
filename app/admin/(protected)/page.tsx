import Link from "next/link";
import Image from "next/image";
import { supabaseAdmin } from "@/lib/supabase/admin";
import type { ContactMessage, Product, Project, Service, SiteSettings } from "@/lib/supabase/types";
import ProjectForm from "@/components/admin/ProjectForm";
import ProductForm from "@/components/admin/ProductForm";
import ServiceForm from "@/components/admin/ServiceForm";
import SettingsForm from "@/components/admin/SettingsForm";
import Toast from "@/components/admin/Toast";
import SmartImage from "@/components/ui/SmartImage";
import { formatEtb } from "@/lib/format";
import { logout } from "../actions";

export const dynamic = "force-dynamic";

type Tab = "overview" | "projects" | "products" | "services" | "settings" | "messages";
const TAB_KEYS: Tab[] = ["overview", "projects", "products", "services", "settings", "messages"];
const TAB_LABEL: Record<Tab, string> = {
  overview: "Overview",
  projects: "Projects",
  products: "Shop",
  services: "Services",
  settings: "Contact & settings",
  messages: "Messages",
};

const PLACEHOLDER_PHONE = "+251 900 000 000";

async function loadAll() {
  const [projects, products, services, settingsRes, messages] = await Promise.all([
    supabaseAdmin.from("projects").select("*").order("sort_order"),
    supabaseAdmin.from("products").select("*").order("created_at"),
    supabaseAdmin.from("services").select("*").order("sort_order"),
    supabaseAdmin.from("site_settings").select("*").eq("id", 1).maybeSingle(),
    supabaseAdmin.from("contact_messages").select("*").order("created_at", { ascending: false }),
  ]);
  return {
    now: Date.now(),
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
    missingTables: Boolean(services.error || settingsRes.error),
  };
}

function href(params: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) sp.set(k, v);
  const s = sp.toString();
  return s ? `/admin?${s}` : "/admin";
}

function timeAgo(iso: string, now: number) {
  const s = Math.max(0, (now - new Date(iso).getTime()) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 86400 * 7) return `${Math.floor(s / 86400)}d ago`;
  return new Date(iso).toLocaleDateString();
}

const isSample = (slug: string) => slug.startsWith("sample-");

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const param = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const tab: Tab = TAB_KEYS.includes(param("tab") as Tab) ? (param("tab") as Tab) : "overview";
  const q = (param("q") ?? "").trim();
  const edit = param("edit");
  const saved = param("saved");

  const data = await loadAll();
  const counts: Partial<Record<Tab, number>> = {
    projects: data.projects.length,
    products: data.products.length,
    services: data.services.length,
    messages: data.messages.length,
  };

  return (
    <div className="min-h-dvh bg-gx-navy font-sans text-white lg:flex">
      <Sidebar tab={tab} counts={counts} />

      <main
        className="min-w-0 flex-1"
        style={{
          backgroundImage:
            "linear-gradient(rgba(244,246,251,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(244,246,251,0.035) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-10">
          {data.missingTables && (
            <div className="mb-8 border border-yellow-500/40 border-l-4 border-l-yellow-400 bg-yellow-500/10 p-4 text-sm text-yellow-100">
              <p className="font-display uppercase tracking-wide">Setup needed</p>
              <p className="mt-1 text-yellow-100/80">
                Some tables aren&apos;t set up in Supabase yet. Run <code className="font-mono">supabase/schema.sql</code>{" "}
                then <code className="font-mono">supabase/seed.sql</code> in the Supabase SQL editor.
              </p>
            </div>
          )}

          {tab === "overview" && <Overview data={data} />}

          {tab === "projects" && (
            <ItemGrid
              tab="projects"
              title="Projects"
              noun="project"
              description="Work shown in the Projects building. Click a card to edit it."
              q={q}
              items={data.projects.map((p) => ({
                id: p.id,
                title: p.title,
                image: p.cover_image_url,
                category: p.category,
                meta: [p.location, p.year].filter(Boolean).join(" · "),
                badges: [
                  ...(p.featured ? [{ label: "Featured", tone: "orange" as const }] : []),
                  ...(p.is_lightbox ? [{ label: "Before/after", tone: "white" as const }] : []),
                  ...(isSample(p.slug) ? [{ label: "Sample", tone: "muted" as const }] : []),
                ],
              }))}
            />
          )}

          {tab === "products" && (
            <ItemGrid
              tab="products"
              title="Shop"
              noun="product"
              description="Products in the Shop building. Customers order them on WhatsApp."
              q={q}
              items={data.products.map((p) => ({
                id: p.id,
                title: p.name,
                image: p.images?.[0],
                category: p.category,
                meta: formatEtb(p.price_etb),
                badges: [
                  ...(p.featured ? [{ label: "Featured", tone: "orange" as const }] : []),
                  ...(!p.in_stock ? [{ label: "Out of stock", tone: "red" as const }] : []),
                  ...(isSample(p.slug) ? [{ label: "Sample", tone: "muted" as const }] : []),
                ],
              }))}
            />
          )}

          {tab === "services" && (
            <ItemGrid
              tab="services"
              title="Services"
              noun="service"
              description="What GridX offers, shown in the Services building."
              q={q}
              items={data.services.map((s) => ({
                id: s.id,
                title: s.title,
                image: s.image_url,
                category: `#${String(s.sort_order).padStart(2, "0")}`,
                meta: s.description,
                badges: [],
              }))}
            />
          )}

          {tab === "settings" && <SettingsTab settings={data.settings} />}

          {tab === "messages" && <MessagesTab messages={data.messages} now={data.now} />}
        </div>
      </main>

      {edit && (tab === "projects" || tab === "products" || tab === "services") && (
        <EditDrawer tab={tab} edit={edit} q={q} data={data} />
      )}

      {saved && <Toast key={saved} message={saved} />}
    </div>
  );
}

/* ---------------------------------- shell --------------------------------- */

function Sidebar({ tab, counts }: { tab: Tab; counts: Partial<Record<Tab, number>> }) {
  return (
    <>
      {/* desktop */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-white/10 bg-gx-navy-deep lg:flex">
        <Link href="/admin" className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
          <span className="relative h-8 w-24">
            <Image src="/images/brand/gridx-logo.png" alt="GridX" fill sizes="96px" className="object-contain" />
          </span>
          <span className="font-mono border border-gx-orange/60 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-gx-orange">
            Admin
          </span>
        </Link>

        <nav className="flex-1 py-4">
          {TAB_KEYS.map((key, i) => {
            const active = key === tab;
            return (
              <Link
                key={key}
                href={href({ tab: key === "overview" ? undefined : key })}
                className={`group flex items-center gap-3 border-l-2 px-5 py-3 transition ${
                  active
                    ? "border-gx-orange bg-white/[0.06] text-white"
                    : "border-transparent text-gx-white/65 hover:bg-white/[0.03] hover:text-white"
                }`}
              >
                <span className={`font-mono text-[10px] ${active ? "text-gx-orange" : "text-gx-white/35"}`}>
                  {String(i).padStart(2, "0")}
                </span>
                <span className="font-display flex-1 text-sm uppercase tracking-wide">{TAB_LABEL[key]}</span>
                {counts[key] !== undefined && (
                  <span
                    className={`font-mono min-w-7 px-1.5 py-0.5 text-center text-[10px] ${
                      active ? "bg-gx-orange text-gx-navy-deep" : "bg-white/10 text-gx-white/70"
                    }`}
                  >
                    {counts[key]}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-px border-t border-white/10 p-4">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="font-mono flex items-center justify-between border border-white/15 px-3 py-2.5 text-xs uppercase tracking-wider text-gx-white/80 transition hover:border-gx-orange hover:text-gx-orange"
          >
            View live site <span>↗</span>
          </a>
          <form action={logout}>
            <button className="font-mono mt-2 w-full px-3 py-2 text-left text-xs uppercase tracking-wider text-gx-white/45 transition hover:text-red-300">
              Log out
            </button>
          </form>
        </div>
      </aside>

      {/* mobile */}
      <div className="sticky top-0 z-40 border-b border-white/10 bg-gx-navy-deep lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="relative h-7 w-20">
              <Image src="/images/brand/gridx-logo.png" alt="GridX" fill sizes="80px" className="object-contain" />
            </span>
            <span className="font-mono border border-gx-orange/60 px-1.5 py-0.5 text-[10px] uppercase text-gx-orange">
              Admin
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <a href="/" target="_blank" rel="noreferrer" className="font-mono text-[11px] uppercase text-gx-white/70">
              Site ↗
            </a>
            <form action={logout}>
              <button className="font-mono text-[11px] uppercase text-gx-white/45">Log out</button>
            </form>
          </div>
        </div>
        <nav className="grid grid-cols-3 gap-px border-t border-white/10 bg-white/10">
          {TAB_KEYS.map((key) => {
            const active = key === tab;
            return (
              <Link
                key={key}
                href={href({ tab: key === "overview" ? undefined : key })}
                className={`font-mono flex items-center justify-center gap-1.5 py-2.5 text-[11px] uppercase tracking-wide ${
                  active ? "bg-gx-orange text-gx-navy-deep" : "bg-gx-navy-deep text-gx-white/75"
                }`}
              >
                {key === "settings" ? "Settings" : TAB_LABEL[key]}
                {counts[key] !== undefined && <span className="opacity-60">{counts[key]}</span>}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}

function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="font-mono flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-gx-orange">
          <span className="h-px w-5 bg-gx-orange" />
          {eyebrow}
        </p>
        <h1 className="font-display mt-2 text-3xl uppercase leading-none tracking-tight sm:text-4xl">{title}</h1>
        {description && <p className="mt-2 max-w-xl text-sm text-gx-white/60">{description}</p>}
      </div>
      {action}
    </div>
  );
}

const PRIMARY_BTN =
  "font-mono inline-flex items-center gap-2 border-2 border-gx-orange bg-gx-orange px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-gx-navy-deep transition hover:bg-transparent hover:text-gx-orange";

/* -------------------------------- overview -------------------------------- */

function Overview({ data }: { data: Awaited<ReturnType<typeof loadAll>> }) {
  const { projects, products, services, messages, settings, now } = data;
  const inStock = products.filter((p) => p.in_stock).length;
  const sampleProjects = projects.filter((p) => isSample(p.slug)).length;
  const sampleProducts = products.filter((p) => isSample(p.slug)).length;

  const stats = [
    {
      label: "Projects",
      value: projects.length,
      sub: `${projects.filter((p) => p.featured).length} featured`,
      tab: "projects",
    },
    { label: "Products", value: products.length, sub: `${inStock} in stock · ${products.length - inStock} out`, tab: "products" },
    { label: "Services", value: services.length, sub: "on the Services page", tab: "services" },
    {
      label: "Messages",
      value: messages.length,
      sub: messages[0] ? `latest ${timeAgo(messages[0].created_at, now)}` : "none yet",
      tab: "messages",
    },
  ];

  const checklist = [
    { done: !data.missingTables, label: "Database set up", tab: undefined },
    { done: !!settings.phone && settings.phone !== PLACEHOLDER_PHONE, label: "Real phone number added", tab: "settings" },
    {
      done: !!settings.whatsapp && settings.whatsapp !== PLACEHOLDER_PHONE,
      label: "WhatsApp added — needed for shop orders",
      tab: "settings",
    },
    { done: !!settings.about_text, label: "About text written", tab: "settings" },
    {
      done: sampleProjects === 0,
      label: sampleProjects ? `Replace ${sampleProjects} sample projects` : "Sample projects replaced",
      tab: "projects",
    },
    {
      done: sampleProducts === 0,
      label: sampleProducts ? `Replace ${sampleProducts} sample products` : "Sample products replaced",
      tab: "products",
    },
  ];
  const doneCount = checklist.filter((c) => c.done).length;

  return (
    <>
      <PageHeader
        eyebrow="Dashboard"
        title="Welcome back"
        description="Everything on the live GridX site is managed from here."
      />

      <div className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={href({ tab: s.tab })}
            className="group relative bg-gx-navy-deep p-5 transition hover:bg-[#0d1330]"
          >
            <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-gx-orange opacity-0 transition group-hover:opacity-100" />
            <p className="font-mono text-[11px] uppercase tracking-wider text-gx-white/50">{s.label}</p>
            <p className="font-display mt-3 text-5xl leading-none tracking-tight">{s.value}</p>
            <p className="mt-2 text-xs text-gx-white/50">{s.sub}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <section className="border border-white/10 bg-gx-navy-deep lg:col-span-3">
          <header className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <h2 className="font-display text-sm uppercase tracking-wide">Quick actions</h2>
          </header>
          <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3">
            {[
              { label: "New project", href: href({ tab: "projects", edit: "new" }), icon: "+" },
              { label: "New product", href: href({ tab: "products", edit: "new" }), icon: "+" },
              { label: "New service", href: href({ tab: "services", edit: "new" }), icon: "+" },
              { label: "Contact info", href: href({ tab: "settings" }), icon: "✎" },
              { label: "Read messages", href: href({ tab: "messages" }), icon: "✉" },
            ].map((a) => (
              <Link
                key={a.label}
                href={a.href}
                className="group flex items-center gap-3 bg-gx-navy-deep px-4 py-4 transition hover:bg-gx-orange hover:text-gx-navy-deep"
              >
                <span className="flex h-8 w-8 items-center justify-center border border-gx-orange text-lg text-gx-orange group-hover:border-gx-navy-deep group-hover:text-gx-navy-deep">
                  {a.icon}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider">{a.label}</span>
              </Link>
            ))}
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 bg-gx-navy-deep px-4 py-4 transition hover:bg-gx-orange hover:text-gx-navy-deep"
            >
              <span className="flex h-8 w-8 items-center justify-center border border-gx-orange text-lg text-gx-orange group-hover:border-gx-navy-deep group-hover:text-gx-navy-deep">
                ↗
              </span>
              <span className="font-mono text-xs uppercase tracking-wider">Live site</span>
            </a>
          </div>
        </section>

        <section className="border border-white/10 bg-gx-navy-deep lg:col-span-2">
          <header className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <h2 className="font-display text-sm uppercase tracking-wide">Launch checklist</h2>
            <span className="font-mono text-xs text-gx-orange">
              {doneCount}/{checklist.length}
            </span>
          </header>
          <div className="h-1 bg-white/10">
            <div className="h-full bg-gx-orange" style={{ width: `${(doneCount / checklist.length) * 100}%` }} />
          </div>
          <ul className="divide-y divide-white/5">
            {checklist.map((c) => {
              const inner = (
                <>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center border text-[11px] ${
                      c.done ? "border-gx-orange bg-gx-orange text-gx-navy-deep" : "border-white/30 text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span className={`flex-1 text-sm ${c.done ? "text-gx-white/45 line-through" : "text-white"}`}>
                    {c.label}
                  </span>
                  {!c.done && c.tab && <span className="font-mono text-xs text-gx-orange">Fix →</span>}
                </>
              );
              return (
                <li key={c.label}>
                  {!c.done && c.tab ? (
                    <Link href={href({ tab: c.tab })} className="flex items-center gap-3 px-5 py-3 transition hover:bg-white/[0.03]">
                      {inner}
                    </Link>
                  ) : (
                    <div className="flex items-center gap-3 px-5 py-3">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="border border-white/10 bg-gx-navy-deep">
          <header className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <h2 className="font-display text-sm uppercase tracking-wide">Latest messages</h2>
            <Link href={href({ tab: "messages" })} className="font-mono text-xs text-gx-orange hover:underline">
              All →
            </Link>
          </header>
          {messages.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-gx-white/45">No messages yet.</p>
          ) : (
            <ul className="divide-y divide-white/5">
              {messages.slice(0, 4).map((m) => (
                <li key={m.id} className="flex gap-3 px-5 py-3">
                  <Initials name={m.name} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="truncate text-sm font-medium">{m.name}</p>
                      <span className="font-mono shrink-0 text-[10px] text-gx-white/40">{timeAgo(m.created_at, now)}</span>
                    </div>
                    <p className="truncate text-xs text-gx-white/55">{m.message}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="border border-white/10 bg-gx-navy-deep">
          <header className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <h2 className="font-display text-sm uppercase tracking-wide">Latest projects</h2>
            <Link href={href({ tab: "projects" })} className="font-mono text-xs text-gx-orange hover:underline">
              All →
            </Link>
          </header>
          <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
            {projects.slice(-4).reverse().map((p) => (
              <Link key={p.id} href={href({ tab: "projects", edit: p.id })} className="group bg-gx-navy-deep">
                <div className="relative aspect-square overflow-hidden">
                  <SmartImage
                    src={p.cover_image_url}
                    alt={p.title}
                    fill
                    sizes="160px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="truncate px-2 py-2 text-xs">{p.title}</p>
              </Link>
            ))}
            {projects.length === 0 && <p className="col-span-4 px-5 py-8 text-center text-sm text-gx-white/45">No projects yet.</p>}
          </div>
        </section>
      </div>
    </>
  );
}

/* ------------------------------- item grids ------------------------------- */

type Badge = { label: string; tone: "orange" | "red" | "white" | "muted" };
type GridItem = { id: string; title: string; image?: string | null; category: string; meta: string; badges: Badge[] };

const BADGE_TONE: Record<Badge["tone"], string> = {
  orange: "bg-gx-orange text-gx-navy-deep",
  red: "bg-red-500 text-white",
  white: "bg-white text-gx-navy-deep",
  muted: "border border-dashed border-white/40 bg-gx-navy-deep/90 text-gx-white/80",
};

function ItemGrid({
  tab,
  title,
  noun,
  description,
  q,
  items,
}: {
  tab: "projects" | "products" | "services";
  title: string;
  noun: string;
  description: string;
  q: string;
  items: GridItem[];
}) {
  const needle = q.toLowerCase();
  const filtered = needle
    ? items.filter((i) => `${i.title} ${i.category} ${i.meta}`.toLowerCase().includes(needle))
    : items;

  return (
    <>
      <PageHeader
        eyebrow={`${items.length} ${noun}s`}
        title={title}
        description={description}
        action={
          <Link href={href({ tab, q: q || undefined, edit: "new" })} className={PRIMARY_BTN}>
            + Add {noun}
          </Link>
        }
      />

      <form action="/admin" className="mb-6 flex gap-px border border-white/15 bg-white/15">
        <input type="hidden" name="tab" value={tab} />
        <input
          name="q"
          defaultValue={q}
          placeholder={`Search ${noun}s by name or category…`}
          className="min-w-0 flex-1 bg-gx-navy-deep px-4 py-3 text-sm text-white outline-none placeholder:text-gx-white/35 focus:bg-[#0d1330]"
        />
        <button className="font-mono bg-gx-navy-deep px-5 text-xs uppercase tracking-wider text-gx-white/80 hover:text-gx-orange">
          Search
        </button>
      </form>

      {q && (
        <p className="font-mono mb-4 text-xs uppercase tracking-wider text-gx-white/55">
          {filtered.length} result{filtered.length === 1 ? "" : "s"} for “{q}” ·{" "}
          <Link href={href({ tab })} className="text-gx-orange hover:underline">
            clear
          </Link>
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="border border-dashed border-white/20 px-6 py-16 text-center">
          <p className="font-display text-lg uppercase">Nothing here yet</p>
          <p className="mt-1 text-sm text-gx-white/55">
            {q ? "Try a different search." : `Add your first ${noun} to show it on the site.`}
          </p>
        </div>
      ) : (
        <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <Link
              key={item.id}
              href={href({ tab, q: q || undefined, edit: item.id })}
              scroll={false}
              className="group flex flex-col bg-gx-navy-deep transition hover:bg-[#0d1330]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                {item.badges.length > 0 && (
                  <div className="absolute left-2 top-2 flex flex-wrap gap-1">
                    {item.badges.map((b) => (
                      <span
                        key={b.label}
                        className={`font-mono px-1.5 py-0.5 text-[10px] uppercase tracking-wider ${BADGE_TONE[b.tone]}`}
                      >
                        {b.label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-gx-orange">{item.category}</p>
                <p className="font-display mt-1 text-base uppercase leading-tight tracking-tight">{item.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-gx-white/55">{item.meta}</p>
                <span className="font-mono mt-auto pt-3 text-[11px] uppercase tracking-wider text-gx-white/40 transition group-hover:text-gx-orange">
                  Edit →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

function EditDrawer({
  tab,
  edit,
  q,
  data,
}: {
  tab: "projects" | "products" | "services";
  edit: string;
  q: string;
  data: Awaited<ReturnType<typeof loadAll>>;
}) {
  const isNew = edit === "new";
  const noun = tab === "projects" ? "project" : tab === "products" ? "product" : "service";
  const closeHref = href({ tab, q: q || undefined });

  let form: React.ReactNode = null;
  let name = "";
  if (tab === "projects") {
    const project = isNew ? undefined : data.projects.find((p) => p.id === edit);
    if (!isNew && !project) return null;
    name = project?.title ?? "";
    form = <ProjectForm project={project} />;
  } else if (tab === "products") {
    const product = isNew ? undefined : data.products.find((p) => p.id === edit);
    if (!isNew && !product) return null;
    name = product?.name ?? "";
    form = <ProductForm product={product} />;
  } else {
    const service = isNew ? undefined : data.services.find((s) => s.id === edit);
    if (!isNew && !service) return null;
    name = service?.title ?? "";
    form = <ServiceForm service={service} />;
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <Link href={closeHref} scroll={false} className="absolute inset-0 bg-black/65" aria-label="Close editor" />
      <aside className="relative flex h-full w-full max-w-2xl flex-col border-l border-white/15 bg-gx-navy-deep shadow-[-20px_0_60px_rgba(0,0,0,0.5)]">
        <header className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-gx-orange">
              {isNew ? `New ${noun}` : `Edit ${noun}`}
            </p>
            <h2 className="font-display mt-1 truncate text-2xl uppercase leading-none tracking-tight">
              {isNew ? `Add a ${noun}` : name}
            </h2>
          </div>
          <Link
            href={closeHref}
            scroll={false}
            className="font-mono flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 text-gx-white/80 transition hover:border-gx-orange hover:text-gx-orange"
            aria-label="Close"
          >
            ✕
          </Link>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-6">{form}</div>
      </aside>
    </div>
  );
}

/* ------------------------------ settings & inbox ------------------------------ */

function SettingsTab({ settings }: { settings: SiteSettings }) {
  const rows = [
    { label: "Phone", value: settings.phone },
    { label: "WhatsApp", value: settings.whatsapp },
    { label: "Email", value: settings.email },
    { label: "Address", value: settings.address },
  ];
  return (
    <>
      <PageHeader
        eyebrow="Site settings"
        title="Contact & settings"
        description="Contact details, social links and the About story shown on the live site."
      />
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <SettingsForm settings={settings} />
        </div>
        <aside className="lg:col-span-2">
          <div className="sticky top-6 border border-white/10 bg-gx-navy-deep">
            <p className="font-mono border-b border-white/10 px-5 py-3 text-[11px] uppercase tracking-wider text-gx-white/50">
              Preview · Contact building
            </p>
            <div className="grid gap-px bg-white/10">
              {rows.map((r) => (
                <div key={r.label} className="bg-gx-navy-deep px-5 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-gx-white/40">{r.label}</p>
                  <p className={`mt-0.5 text-sm ${r.value ? "text-white" : "italic text-gx-white/30"}`}>
                    {r.value || "not set — hidden on the site"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

function MessagesTab({ messages, now }: { messages: ContactMessage[]; now: number }) {
  return (
    <>
      <PageHeader
        eyebrow={`${messages.length} received`}
        title="Messages"
        description="Sent from the contact form in the Contact building, newest first."
      />
      {messages.length === 0 ? (
        <div className="border border-dashed border-white/20 px-6 py-16 text-center">
          <p className="font-display text-lg uppercase">Inbox is empty</p>
          <p className="mt-1 text-sm text-gx-white/55">When a visitor uses the contact form, their message lands here.</p>
        </div>
      ) : (
        <ul className="space-y-px border border-white/10 bg-white/10">
          {messages.map((m) => {
            const phoneDigits = m.phone?.replace(/[^\d+]/g, "");
            return (
              <li key={m.id} className="flex flex-col gap-4 bg-gx-navy-deep p-5 sm:flex-row">
                <Initials name={m.name} large />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-lg uppercase tracking-tight">{m.name}</p>
                    <span className="font-mono text-[11px] text-gx-white/45">
                      {timeAgo(m.created_at, now)} · {new Date(m.created_at).toLocaleString()}
                    </span>
                  </div>
                  <p className="font-mono mt-0.5 text-xs text-gx-white/55">
                    {m.email}
                    {m.phone ? ` · ${m.phone}` : ""}
                  </p>
                  <p className="mt-3 whitespace-pre-line border-l-2 border-gx-orange/60 pl-4 text-sm leading-relaxed text-gx-white/85">
                    {m.message}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your message to GridX")}`}
                      className="font-mono border border-gx-orange bg-gx-orange px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-gx-navy-deep transition hover:bg-transparent hover:text-gx-orange"
                    >
                      Reply by email
                    </a>
                    {phoneDigits && (
                      <a
                        href={`https://wa.me/${phoneDigits.replace(/^\+/, "")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono border border-white/25 px-4 py-2 text-[11px] uppercase tracking-wider text-white transition hover:border-gx-orange hover:text-gx-orange"
                      >
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

function Initials({ name, large }: { name: string; large?: boolean }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
  return (
    <span
      className={`font-display flex shrink-0 items-center justify-center border border-gx-orange/60 bg-gx-orange/10 text-gx-orange ${
        large ? "h-12 w-12 text-lg" : "h-9 w-9 text-sm"
      }`}
    >
      {initials || "?"}
    </span>
  );
}

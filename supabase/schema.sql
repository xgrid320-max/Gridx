-- GridX website — additional schema.
-- `projects` and `products` already exist in this Supabase project (from an
-- earlier build) and are reused as-is. This file only adds what's missing:
-- `services`, `site_settings`, and `contact_messages`, plus their policies.
--
-- Paste this whole file into Supabase Dashboard -> SQL Editor -> New query -> Run.

create extension if not exists "pgcrypto";

-- ---------- services (Services house) ----------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  image_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- site_settings (Contact house + global copy, single row) ----------
create table if not exists public.site_settings (
  id int primary key default 1,
  phone text not null default '',
  whatsapp text not null default '',
  email text not null default '',
  address text not null default '',
  instagram text not null default '',
  facebook text not null default '',
  tiktok text not null default '',
  about_text text not null default '',
  constraint single_row check (id = 1)
);
insert into public.site_settings (id) values (1) on conflict (id) do nothing;

-- ---------- contact_messages (submissions from the Contact house form) ----------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null default '',
  message text not null,
  created_at timestamptz not null default now()
);

-- ---------- RLS ----------
alter table public.services enable row level security;
alter table public.site_settings enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "public read services" on public.services;
create policy "public read services" on public.services for select using (true);

drop policy if exists "public read site_settings" on public.site_settings;
create policy "public read site_settings" on public.site_settings for select using (true);

drop policy if exists "public insert contact_messages" on public.contact_messages;
create policy "public insert contact_messages" on public.contact_messages for insert with check (true);

-- table-level grants (RLS alone isn't enough for a table created outside the dashboard's Table Editor)
grant usage on schema public to anon, authenticated;
grant select on public.services, public.site_settings to anon, authenticated;
grant insert on public.contact_messages to anon, authenticated;

-- the existing `projects` and `products` tables (from the earlier build) were
-- never granted to service_role, so the admin dashboard's writes 403 — fix that too.
grant select, insert, update, delete on public.projects, public.products to service_role;
grant select, insert, update, delete on public.services, public.site_settings, public.contact_messages to service_role;

-- a project can now also have a video, uploaded from the admin dashboard
alter table public.projects add column if not exists video_url text;

-- the earlier build locked `category` to a fixed list via a check constraint; the app
-- itself builds its filter chips dynamically from whatever's in the data, so this is
-- more restrictive than the app needs and blocks adding new kinds of work/products.
alter table public.projects drop constraint if exists projects_category_check;
alter table public.products drop constraint if exists products_category_check;

-- ---------- storage bucket for admin-uploaded images/videos ----------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

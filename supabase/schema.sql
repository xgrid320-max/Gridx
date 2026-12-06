-- GridX Creatives — Supabase schema
-- Run this once in the Supabase SQL editor (Project > SQL Editor > New query).
-- See README.md for the full setup flow (env vars, storage buckets, editing content).

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- projects — the portfolio / "Our Work" grid
-- ---------------------------------------------------------------------------
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null check (category in ('lightboxes','signage','interiors','banners','branding','apparel')),
  location text not null default '',
  year int not null default extract(year from now()),
  cover_image_url text not null,
  gallery jsonb not null default '[]'::jsonb,
  description text not null default '',
  is_lightbox boolean not null default false,
  before_image_url text,
  after_image_url text,
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- products — the shop catalogue
-- ---------------------------------------------------------------------------
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null default 't-shirts',
  price_etb numeric(10,2) not null,
  images jsonb not null default '[]'::jsonb,
  sizes jsonb not null default '[]'::jsonb,
  colors jsonb not null default '[]'::jsonb,
  description text not null default '',
  in_stock boolean not null default true,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- orders — shop checkouts (payment verified manually for v1, see README)
-- ---------------------------------------------------------------------------
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null,
  customer_name text not null,
  phone text not null,
  branch text not null check (branch in ('addis_ababa','nekemte')),
  city_area text not null default '',
  address text not null default '',
  delivery_method text not null check (delivery_method in ('pickup','delivery')),
  payment_method text not null check (payment_method in ('telebirr','cbe','cash_on_delivery')),
  payment_reference text,
  notes text,
  items jsonb not null,
  total_etb numeric(10,2) not null,
  status text not null default 'pending' check (status in ('pending','confirmed','shipped','delivered','cancelled')),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- contact_messages — the /contact form
-- ---------------------------------------------------------------------------
create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  service_type text,
  message text not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row Level Security: public can read projects/products, and can insert
-- orders/messages but never read other customers' rows. Use the Supabase
-- dashboard's Table Editor (as GridX's admin, signed in with your own
-- account) to manage content — it bypasses RLS, so no public write access
-- to projects/products is needed.
-- ---------------------------------------------------------------------------
alter table projects enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table contact_messages enable row level security;

create policy "public can read projects" on projects for select using (true);
create policy "public can read products" on products for select using (true);

create policy "public can create orders" on orders for insert with check (true);
create policy "public can create messages" on contact_messages for insert with check (true);

-- RLS policies only restrict rows — the anon/authenticated roles also need
-- table-level GRANTs, which a table created via raw SQL (as opposed to the
-- dashboard's Table Editor UI) doesn't always inherit automatically. Without
-- this, every request fails with "permission denied for table X" even
-- though the policies above look correct.
grant usage on schema public to anon, authenticated;
grant select on projects to anon, authenticated;
grant select on products to anon, authenticated;
grant insert on orders to anon, authenticated;
grant insert on contact_messages to anon, authenticated;

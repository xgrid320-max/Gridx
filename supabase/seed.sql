-- Run AFTER schema.sql.
-- Seeds a generous set of sample content so every house (and the admin dashboard)
-- has plenty to look at and edit from day one. Everything here is placeholder —
-- edit or delete any of it from /admin and replace with real GridX content.
-- Safe to re-run: every insert is keyed on a unique slug with `on conflict do nothing`.

-- ---------- services: core disciplines + sub-services (14) ----------
insert into public.services (slug, title, description, image_url, sort_order) values
('interior-design', 'Interior Design', 'Full space planning, 3D concepts, and on-site execution for homes, offices, and retail interiors.', 'https://images.unsplash.com/photo-1564078516393-cf04bd966897?auto=format&fit=crop&w=1200&q=80', 1),
('space-planning', 'Space Planning', 'Floor plans and layout optimization for homes, offices, and retail spaces.', 'https://images.unsplash.com/photo-1747992021633-762a63985d01?auto=format&fit=crop&w=1200&q=80', 2),
('3d-visualization', '3D Visualization', 'Photorealistic 3D renders so a space can be seen before it is built.', 'https://images.unsplash.com/photo-1564078516393-cf04bd966897?auto=format&fit=crop&w=1200&q=80', 3),
('lighting-design', 'Lighting Design', 'Ambient, task, and accent lighting plans tailored to every room.', 'https://images.unsplash.com/photo-1747992021633-762a63985d01?auto=format&fit=crop&w=1200&q=80', 4),
('t-shirt-printing', 'T-Shirt Printing', 'Screen printing, DTF, and embroidery for branded apparel, teams, and events — any quantity.', 'https://images.unsplash.com/photo-1773525912476-213bff96b8a4?auto=format&fit=crop&w=1200&q=80', 5),
('screen-printing', 'Screen Printing', 'Durable, vibrant prints built for bulk apparel orders.', 'https://images.unsplash.com/photo-1630639744302-83dc41ac1715?auto=format&fit=crop&w=1200&q=80', 6),
('dtf-printing', 'DTF Printing', 'Full-color, detailed prints on any fabric, any quantity.', 'https://images.unsplash.com/photo-1773525912476-213bff96b8a4?auto=format&fit=crop&w=1200&q=80', 7),
('embroidery', 'Embroidery', 'Stitched logos and branding for a premium, lasting finish.', 'https://images.unsplash.com/photo-1630639744302-83dc41ac1715?auto=format&fit=crop&w=1200&q=80', 8),
('business-cards', 'Business Cards', 'Premium matte, gloss, and textured business cards — fast turnaround, free design review.', 'https://images.unsplash.com/photo-1718670013921-2f144aba173a?auto=format&fit=crop&w=1200&q=80', 9),
('letterpress-cards', 'Letterpress Cards', 'Pressed, textured cards for a tactile first impression.', 'https://images.unsplash.com/photo-1718670013921-2f144aba173a?auto=format&fit=crop&w=1200&q=80', 10),
('foil-stamped-cards', 'Foil-Stamped Cards', 'Metallic foil accents for a premium business-card finish.', 'https://images.unsplash.com/photo-1718670013921-2f144aba173a?auto=format&fit=crop&w=1200&q=80', 11),
('light-boxes-banners', 'Light Boxes & Banners', 'Illuminated signage, outdoor banners, and storefront displays built to last.', 'https://images.unsplash.com/photo-1643858985758-19689dd1e586?auto=format&fit=crop&w=1200&q=80', 12),
('storefront-signage', 'Storefront Signage', 'Illuminated and non-illuminated signage built for real storefronts.', 'https://images.unsplash.com/photo-1643858985758-19689dd1e586?auto=format&fit=crop&w=1200&q=80', 13),
('event-banners', 'Event Banners', 'Pull-up and outdoor banners for launches, events, and promotions.', 'https://images.unsplash.com/photo-1643858985758-19689dd1e586?auto=format&fit=crop&w=1200&q=80', 14)
on conflict (slug) do nothing;

-- ---------- projects: 50 sample entries across every discipline ----------
insert into public.projects (
  slug, title, category, location, year, cover_image_url, gallery, description,
  is_lightbox, before_image_url, after_image_url, featured, sort_order
)
select
  'sample-project-' || n,
  'Sample Project ' || lpad(n::text, 2, '0'),
  (array['interior design', 't-shirt printing', 'business cards', 'light boxes & banners'])[1 + (n % 4)],
  (array['Addis Ababa', 'Bahir Dar', 'Hawassa', 'Mekelle', 'Adama'])[1 + (n % 5)],
  2022 + (n % 4),
  (array[
    'https://images.unsplash.com/photo-1564078516393-cf04bd966897?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1773525912476-213bff96b8a4?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1718670013921-2f144aba173a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1643858985758-19689dd1e586?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1747992021633-762a63985d01?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1761145189223-74e1dfd3651d?auto=format&fit=crop&w=1200&q=80'
  ])[1 + (n % 6)],
  '[]'::jsonb,
  'Placeholder project entry #' || n || ' — edit or delete this from the admin dashboard and replace with real project details and photos.',
  (n % 5 = 0),
  case when (n % 5 = 0) then 'https://images.unsplash.com/photo-1630639744302-83dc41ac1715?auto=format&fit=crop&w=1200&q=80' end,
  case when (n % 5 = 0) then 'https://images.unsplash.com/photo-1757492211495-b0af6a35579d?auto=format&fit=crop&w=1200&q=80' end,
  (n % 10 = 0),
  n
from generate_series(1, 50) as n
on conflict (slug) do nothing;

-- ---------- products: 50 sample shop entries ----------
insert into public.products (
  slug, name, category, price_etb, images, sizes, colors, description, in_stock, featured
)
select
  'sample-product-' || n,
  'Sample Product ' || lpad(n::text, 2, '0'),
  (array['t-shirts', 'business-cards', 'light-boxes', 'banners', 'mugs', 'tote-bags'])[1 + (n % 6)],
  150 + ((n * 37) % 2000),
  jsonb_build_array((array[
    'https://images.unsplash.com/photo-1718670013921-2f144aba173a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1773525912476-213bff96b8a4?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1757492211495-b0af6a35579d?auto=format&fit=crop&w=1200&q=80'
  ])[1 + (n % 3)]),
  case when n % 2 = 0 then '["S","M","L","XL"]'::jsonb else '[]'::jsonb end,
  case when n % 3 = 0 then '["Black","White","Orange"]'::jsonb else '[]'::jsonb end,
  'Placeholder product #' || n || ' — edit or delete this from the admin dashboard and replace with a real product listing.',
  (n % 7 <> 0),
  (n % 10 = 0)
from generate_series(1, 50) as n
on conflict (slug) do nothing;

update public.site_settings set
  phone = '+251 900 000 000',
  whatsapp = '+251 900 000 000',
  email = 'hello@gridx.et',
  address = 'Addis Ababa, Ethiopia',
  instagram = 'https://instagram.com/gridx',
  facebook = 'https://facebook.com/gridx',
  tiktok = 'https://tiktok.com/@gridx',
  about_text = 'GridX is a creative design and advert studio in Addis Ababa — interior design, print, signage, and branded merchandise, all under one roof.'
where id = 1;

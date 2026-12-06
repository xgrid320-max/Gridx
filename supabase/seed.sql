-- Run AFTER schema.sql. Seeds the new tables only — `projects` and `products`
-- already have content from the existing GridX Supabase project.

insert into public.services (slug, title, description, image_url, sort_order) values
('interior-design', 'Interior Design', 'Full space planning, 3D concepts, and on-site execution for homes, offices, and retail interiors.', 'https://images.unsplash.com/photo-1564078516393-cf04bd966897?auto=format&fit=crop&w=1200&q=80', 1),
('t-shirt-printing', 'T-Shirt Printing', 'Screen printing, DTF, and embroidery for branded apparel, teams, and events — any quantity.', 'https://images.unsplash.com/photo-1773525912476-213bff96b8a4?auto=format&fit=crop&w=1200&q=80', 2),
('business-cards', 'Business Cards', 'Premium matte, gloss, and textured business cards — fast turnaround, free design review.', 'https://images.unsplash.com/photo-1718670013921-2f144aba173a?auto=format&fit=crop&w=1200&q=80', 3),
('light-boxes-banners', 'Light Boxes & Banners', 'Illuminated signage, outdoor banners, and storefront displays built to last.', 'https://images.unsplash.com/photo-1643858985758-19689dd1e586?auto=format&fit=crop&w=1200&q=80', 4)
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

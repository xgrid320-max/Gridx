-- Starting rows, mirroring src/data/fallback.ts so the live Supabase-backed
-- site looks identical to what the app shows before Supabase is configured.
-- Only "laser-engraved-queue-tokens" has a real GridX photo; every other row
-- uses a placeholder://Label image so the site names what belongs there
-- instead of showing a stock/AI photo. Replace these via the Supabase
-- Table Editor as real photos come in (Storage > "media" bucket > upload >
-- paste the public URL over the matching placeholder://... value).

insert into projects (slug, title, category, location, year, cover_image_url, gallery, description, is_lightbox, before_image_url, after_image_url, featured, sort_order)
values
  ('laser-engraved-queue-tokens', 'Laser-Engraved Acrylic Queue Tokens', 'signage', 'Workshop — Addis Ababa', 2026,
   '/images/work/engraved-queue-tokens.jpg', '["/images/work/engraved-queue-tokens.jpg"]',
   'Hundreds of individually numbered acrylic discs, laser-engraved for queue and ticketing use. A sample of GridX''s precision fabrication work — the same engraving and cutting process behind their lightbox lettering and custom signage inserts.',
   false, null, null, true, 1),

  ('shopfront-lightbox-signage', 'Illuminated Shopfront Signage', 'lightboxes', 'Addis Ababa', 2026,
   'placeholder://Daytime photo of an installed shop lightbox sign',
   '["placeholder://Daytime photo of the lightbox","placeholder://Night photo of the same lightbox lit up"]',
   'A backlit acrylic shopfront sign, designed, fabricated and installed end to end — built to stand out on the street after dark.',
   true, null, null, true, 2),

  ('retail-interior-fitout', 'Retail Interior Fit-Out', 'interiors', 'Addis Ababa', 2026,
   'placeholder://Finished interior, wide shot', '["placeholder://Finished interior, wide shot"]',
   'Full interior branding and fit-out for a retail space — wall finishes, signage integration and layout.',
   false, 'placeholder://Empty shop before fit-out', 'placeholder://Same angle, finished interior', true, 3),

  ('event-banner-campaign', 'Event Banner Campaign', 'banners', 'Addis Ababa', 2026,
   'placeholder://Large-format banner installed on site', '["placeholder://Large-format banner installed on site"]',
   'Large-format printed banners for an event activation, produced and installed on site.',
   false, null, null, false, 4),

  ('corporate-brand-identity', 'Corporate Brand Identity', 'branding', 'Addis Ababa / Nekemte', 2026,
   'placeholder://Logo + brand collateral flat-lay', '["placeholder://Logo + brand collateral flat-lay"]',
   'Logo, color system and print collateral for a growing local business.',
   false, null, null, false, 5),

  ('custom-apparel-collection', 'Custom Apparel Collection', 'apparel', 'Addis Ababa', 2026,
   'placeholder://Printed t-shirts flat-lay or on model', '["placeholder://Printed t-shirts flat-lay or on model"]',
   'Screen-printed t-shirts and branded uniforms produced in-house.',
   false, null, null, false, 6)
on conflict (slug) do nothing;

insert into products (slug, name, category, price_etb, images, sizes, colors, description, in_stock, featured)
values
  ('gridx-graphic-tee', 'GridX Graphic Tee', 't-shirts', 850,
   '["placeholder://GridX graphic tee, front","placeholder://GridX graphic tee, back"]',
   '["S","M","L","XL","XXL"]', '["Black","Navy"]',
   'Heavyweight cotton tee with the GridX mark screen-printed front and back.', true, true),

  ('gridx-oversized-hoodie', 'GridX Oversized Hoodie', 'hoodies', 1800,
   '["placeholder://GridX hoodie, front"]', '["M","L","XL"]', '["Navy"]',
   'Oversized fleece hoodie with an embroidered GridX mark.', true, true),

  ('gridx-branded-cap', 'GridX Branded Cap', 'merch', 650,
   '["placeholder://GridX cap, side angle"]', '["One Size"]', '["Black","Orange"]',
   'Structured cap with an embroidered GridX X mark.', true, false)
on conflict (slug) do nothing;

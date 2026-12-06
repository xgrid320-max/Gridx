-- Optional starting rows — run after schema.sql if you want sample rows to
-- edit in the Table Editor instead of starting from an empty table. Replace
-- image URLs with real Supabase Storage URLs once you upload GridX's photos
-- (Storage > create a public bucket named "media" > upload > copy URL).

insert into projects (slug, title, category, location, year, cover_image_url, gallery, description, is_lightbox, featured, sort_order)
values
  ('shopfront-lightbox-signage', 'Illuminated Shopfront Signage', 'lightboxes', 'Addis Ababa', 2026,
   'https://via.placeholder.com/1200x900?text=Lightbox+Day', '["https://via.placeholder.com/1200x900?text=Lightbox+Day","https://via.placeholder.com/1200x900?text=Lightbox+Night"]',
   'A backlit acrylic shopfront sign, designed, fabricated and installed end to end.', true, true, 1),
  ('retail-interior-fitout', 'Retail Interior Fit-Out', 'interiors', 'Addis Ababa', 2026,
   'https://via.placeholder.com/1200x900?text=Interior', '["https://via.placeholder.com/1200x900?text=Interior"]',
   'Full interior branding and fit-out for a retail space.', false, true, 2)
on conflict (slug) do nothing;

insert into products (slug, name, category, price_etb, images, sizes, colors, description, in_stock, featured)
values
  ('gridx-graphic-tee', 'GridX Graphic Tee', 't-shirts', 850, '["https://via.placeholder.com/900x900?text=GridX+Tee"]', '["S","M","L","XL","XXL"]', '["Black","Navy"]',
   'Heavyweight cotton tee with the GridX mark screen-printed front and back.', true, true)
on conflict (slug) do nothing;

# GridX Creatives — Website

Next.js (App Router) + Tailwind + Framer Motion + Supabase. Design system and
content are built so GridX can add, edit or remove projects/products/orders
without touching code, once Supabase is wired up.

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Supabase is already wired up (see below) — if
`.env.local` is ever missing or unset, every page gracefully falls back to
the sample content in `src/data/fallback.ts` instead of breaking (see
"Sample content" below).

## Wiring up Supabase (so content becomes editable)

Already done for GridX's project — `.env.local` (gitignored, not in this
repo) holds the real `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
and `supabase/schema.sql` + `supabase/seed.sql` have already been run against
it (6 starter projects, 3 starter products — same content as the fallback
data, so the live site and the no-Supabase fallback look identical until
real photos replace the placeholders). To point this app at a **different**
Supabase project instead:

1. Create a free project at https://supabase.com.
2. In the Supabase dashboard: **SQL Editor → New query**, paste the contents
   of `supabase/schema.sql`, and run it. This creates the `projects`,
   `products`, `orders` and `contact_messages` tables, their RLS policies,
   and the table-level GRANTs the `anon` role needs to actually read/write
   through those policies (a table created via raw SQL doesn't always
   inherit Supabase's default grants the way one made in the Table Editor
   UI does — without this step every request 403s with "permission denied
   for table X" even though the RLS policies look correct).
3. Optionally run `supabase/seed.sql` the same way for a couple of starter rows.
4. In **Project Settings → API**, copy the Project URL and the publishable
   (`sb_publishable_...`) or legacy `anon` key.
5. Create `.env.local` in the project root:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...
   ```

6. Restart `npm run dev`. The site now reads/writes real data.

Never commit the **secret** key (`sb_secret_...` / legacy `service_role`) or
the database password anywhere in this repo — only the publishable/anon key
belongs in `.env.local`, and only because it's meant to be public (RLS is
what actually protects the data).

## How GridX edits content day to day

No custom admin screen is built yet (see "Next steps"). For now:

- **Projects / products**: Supabase dashboard → **Table Editor** → `projects`
  or `products` → edit rows directly, or **Insert row** for a new one.
  Image URLs point to photos uploaded to **Storage** (create a public bucket,
  e.g. `media`, upload a photo, click it, copy the public URL, paste it into
  the row's image field).
- **Orders**: Table Editor → `orders`. Update `status` as orders are
  confirmed/shipped/delivered. Payment is verified manually for v1 — the
  checkout flow hands the customer to WhatsApp to confirm payment, it does
  not charge a card or wallet itself.
- **Contact messages**: Table Editor → `contact_messages`.

This is a real, if technical, way to manage content today. A simpler
in-browser admin screen (sign in, edit a project with a form, drag to
reorder) is the natural v2 once the shop and portfolio are live and proven —
it weighs the same Supabase tables, just with a nicer form on top.

## Sample content

`src/data/fallback.ts` ships two kinds of placeholder content:

- One **real photo** (`public/images/work/engraved-queue-tokens.jpg`) of
  actual GridX laser-engraved acrylic work, used as-is.
- Everything else uses a `placeholder://Label` image reference, which
  renders as a labeled "add photo" slot (see `src/components/ui/SmartImage.tsx`)
  instead of a fake stock/AI photo. Replace these with real project and
  product photography as it becomes available — the more of GridX's actual
  lightboxes, signage, interiors, banners and apparel, the better this site
  looks. 15–20 strong photos covering all six categories is a good v1 target.

## The 3D walkthrough (homepage)

The homepage opens with a 3D "walk into the studio" experience instead of a
flat hero: a plaza with five real-proportioned houses (one per service + the
main studio) under a real sky, then a scroll-driven camera flight through the
door and down a corridor of rooms — branding, lightboxes & signage,
interiors, print & apparel — each with a floating AR-style content card that
fades in as you scroll past it, pulling a real project photo and a link into
`/work` or `/shop`. Two ghostly drifting copies of the GridX mark float
through the corridor as an ambient easter egg.

- Built with `@react-three/fiber` + `@react-three/drei` + `@react-three/postprocessing`.
  All of it lives in `src/components/experience/`.
- **Scroll mechanics**: `GridXExperience.tsx` wraps the scene in drei's
  `<ScrollControls pages={7}>`, one page per waypoint. `CameraRig.tsx` reads
  the scroll offset and dollies the camera along a `CatmullRomCurve3` defined
  in `path.ts`. `content.ts` is the single source of truth for room order,
  copy, accent colors and world-space Z positions — change a room there, not
  in three separate files.
- **Real photo textures, not flat colors**: the grass, brick walls, roof
  tiles and wood floor are actual CC0 (public domain) photographs, not
  AI-generated or hotlinked stock. They're downloaded once into
  `public/textures/` and loaded through `useTiledTexture()` in
  `src/components/experience/textures.ts`:
  - `leafy_grass_1k.jpg` — https://polyhaven.com/a/leafy_grass
  - `red_brick_1k.jpg` — https://polyhaven.com/a/red_brick
  - `roof_tiles_1k.jpg` — https://polyhaven.com/a/roof_tiles
  - `wood_floor_1k.jpg` — https://polyhaven.com/a/wood_floor

  All four are Poly Haven CC0 assets — public domain, no attribution
  required, safe to ship. The sky in `ExteriorPlaza.tsx` is drei's physical
  `<Sky>` (a real atmospheric-scattering model, not a flat gradient), lit by
  a shadow-casting `directionalLight` standing in for the sun. Swap any of
  these four JPGs for GridX's own site/shop photos later by replacing the
  file in place — the repeat/tiling settings stay in `textures.ts`.
- **Fallback**: `ExperienceGate.tsx` only renders the 3D scene when the
  browser actually has WebGL, doesn't have `prefers-reduced-motion` set, and
  isn't on Save-Data. Everyone else gets the plain 2D `Hero` instead — nobody
  is blocked from the shop or portfolio because of a GPU/accessibility issue.
  There's also a "Skip Intro ↓" button for anyone who just wants the normal site.
- **Performance**: real-time shadows are on for the sun and interior ceiling
  lights, `dpr` is capped at 1.5, bloom is the only post-processing pass, and
  textures are 1k JPGs (~3.7 MB total) tiled rather than one huge texture
  per surface. If it's heavy on low-end/older phones, the first things to
  turn down are the shadow map size in `ExteriorPlaza.tsx`'s
  `directionalLight` and the `Bloom` intensity in `GridXExperience.tsx`.
- **React 19 + StrictMode note**: `next.config.ts` sets
  `reactStrictMode: false`. React 19's StrictMode double-mounts every
  component once in dev to surface side-effect bugs, and
  `@react-three/drei`'s `<Html>` portals (used for the AR-style content
  cards and room prompts) don't yet tolerate that cleanly — it throws
  "Attempted to synchronously unmount a root while React was already
  rendering" / `removeChild` NotFoundError. Turning StrictMode back on is
  worth retrying once drei/React fix that upstream.
- **I could not visually test this in a browser** in the environment this was
  built in (no browser tool available) — only `next build`, `eslint` and
  server logs were clean. Open http://localhost:3000 yourself before trusting
  the camera path, scroll handoff to the sections below it, and content panel
  timing; nudge the waypoints in `path.ts` or the `FULLY_VISIBLE`/`FULLY_HIDDEN`
  constants in `RoomContentPanel.tsx` if anything feels off.

## Design system

- Colors are sampled directly from the production logo (`src/app/globals.css`):
  navy `#17224F`, orange `#EF7B23`. Don't substitute other "close enough" hex
  values — these are measured from the real file.
- Fonts: Space Grotesk (display), JetBrains Mono (technical labels/prices),
  Caveat (sparing signature accent only).
- The signature interaction is `src/components/grid/MagneticX.tsx` — the
  logo's 4-triangle X, drifting, then springing toward the cursor and
  snapping to a 45° "plus" with an orange glow. Kept to one effect rather
  than several competing ones.
- `src/components/work/DayNightToggle.tsx` and `BeforeAfterSlider.tsx` are
  the two other signature pieces — used automatically on project cards when
  a project is flagged `is_lightbox` or has `before_image_url`/`after_image_url` set.

## Deploying

Push to GitHub, import the repo in Vercel, add the two `NEXT_PUBLIC_SUPABASE_*`
env vars in the Vercel project settings, deploy. No other config needed.

## Next steps (v2, once v1 content is real and the shop is proven)

- A simple authenticated `/admin` screen for editing projects/products/orders
  with forms instead of the Supabase Table Editor.
- Service sub-pages per division (`/services/lightboxes-signage`, etc.) once
  there's enough project content per category to justify splitting them out.
- A `/studio` page showing the fabrication process (photos/video of the
  workshop, printing, engraving, installation).
- Real payment integration (Telebirr/CBE API) once order volume justifies it.

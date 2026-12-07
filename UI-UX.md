# GridX — UI/UX Design Documentation

This document describes, in detail, every UI/UX decision behind the GridX site: the home "diorama" scene, the house pages, the room system, the admin dashboard, and the animation/interaction language tying it together.

---

## 1. Concept

GridX is not a conventional page-per-route website. It's framed as a small illustrated "world":

- A **home scene** shows five buildings standing in a stylized night diorama: a big central **GridX HQ** and four smaller buildings — **Services**, **Projects**, **Shop**, **Contact**.
- Clicking a building **zooms the camera into it** (a scale/fade transition, not a page navigation) and you "step inside."
- Once inside, the house's content is a set of full-screen **rooms** you scroll through vertically (scroll-snapped, one room per screen-ish), each themed to that house.
- An **Exit** button is always pinned top-left to leave the house and return to the outdoor scene.
- There is **no persistent header or footer** anywhere — every screen is either the outdoor scene or a room, full-bleed.

The metaphor is carried all the way through: brand name "GridX" → literal grid-line patterns in the sky and floor; "houses" → real buildings (AI-rendered, GridX-branded, background-removed into transparent PNG cutouts) standing in the scene.

---

## 2. Visual identity

### Colors (`app/globals.css`)

| Token | Hex | Use |
|---|---|---|
| `--gx-navy` | `#141b41` | primary background |
| `--gx-navy-deep` | `#0b0f2b` | darker panels, deep-tint rooms, modals |
| `--gx-orange` | `#f0791f` | accent — CTAs, highlights, the "X" in the logo |
| `--gx-white` | `#f7f8fc` | text (used at varying opacities: `/40`, `/50`, `/60`, `/70`, `/80`) |

Selection highlight (`::selection`) is styled orange-on-navy to stay on-brand even for browser text selection.

### Typography

Google Font **Manrope** (weights 400–800), loaded via `next/font/google` in `app/layout.tsx`, exposed as the `--font-sans` CSS variable. No secondary font — weight and size carry the hierarchy.

### Logo treatment

The source logo (`_assets/gridx.jpg`) was a wordmark on a flat navy card. It was processed into:

- **`gridx-logo.png`** — chroma-keyed (flat-color background removal + edge decontamination, not ML segmentation, since the background was a single flat color) into a transparent wordmark PNG. Used in the Scene header, the Preloader, and the admin login page.
- **`gridx-mark.png`** — just the "X" glyph, cropped out of the wordmark.
- **`gridx-icon.png`** — the X-mark on a navy rounded-square card, installed as `app/icon.png` so Next.js auto-generates the browser tab favicon from it.

---

## 3. Preloader (`components/experience/Preloader.tsx`)

First thing shown on load:

- Full-screen navy-deep overlay, centered content.
- The transparent logo PNG fades/scales in (`opacity 0→1`, `scale 0.85→1`).
- A thin progress-style bar underneath with an indefinitely-looping sliding highlight (orange bar sweeping left→right inside a translucent track).
- Small "GRIDX" label beneath, letter-spaced and low-opacity.
- Held for a fixed 1.4s (`Experience.tsx`) then cross-fades out via `AnimatePresence`.

---

## 4. The Home Scene (`components/experience/Scene.tsx`)

This is the most elaborate piece of UI in the project. It's one full-viewport (`h-dvh`) canvas built entirely from layered CSS/SVG — no 3D engine, no external scene assets besides the building cutouts.

### 4.1 Sky and ground

- **Sky base**: a radial gradient (`#2a3574 → #182254 → #0b0f2b`) simulating depth/falloff from a light source low in the scene.
- **Brand grid overlay**: two superimposed CSS grid-line layers (`linear-gradient` cross-hatches) — a large 64px white grid at ~16% opacity and a finer 16px orange grid at ~25% opacity — both masked to fade out near the top and bottom of the screen. This is the literal "Grid" in GridX, rendered as environment art.
- **Horizon glow**: a soft orange radial glow sitting just above the ground line, like stage lighting.
- **Ground**: bottom 34% of the screen — a navy-deep panel with a **perspective-transformed repeating grid** (`perspective(320px) rotateX(55deg)`) to read as a receding floor/plaza, orange grid-lines, masked to fade near the horizon, with a thin orange hairline at the seam.

### 4.2 Floating decorative marks (static, orange/white, "midground")

Scattered across the upper sky (desktop only, `hidden sm:block`): large low-opacity serif math glyphs (`∑ π √ ∞ ° ×`) at varied rotations/sizes, plus two line-art SVG icons — a drafting compass and a blueprint/grid square — reinforcing the "design studio" theme without being literal illustrations.

### 4.3 Big logo watermark

A large (`min(70vw, 900px)`), very low-opacity (`0.1`) copy of the transparent wordmark logo floats in the upper-middle sky, behind the buildings — a subtle brand watermark rather than a loud duplicate logo.

### 4.4 3D mouse parallax

The whole scene tracks cursor position (normalized to **-0.5…0.5** across the viewport) via Framer Motion `useMotionValue`/`useTransform`, and drives three depth layers at different drift amounts as the mouse moves:

- **Far layer** (sky grids): ±10px drift
- **Mid layer** (math marks + watermark): ±18–26px drift
- No parallax is applied to the buildings themselves (kept visually stable since they're click targets).

This is a classic layered-parallax illusion — nothing actually moves in 3D, but the differing drift speeds read as depth.

### 4.5 Buildings

Each building is a transparent PNG cutout (background-removed from an AI-rendered, GridX-branded building image) rendered via `next/image` with `object-contain object-bottom`, sized with `clamp(96px, Xvw, Ypx)` so it scales fluidly with viewport width but never shrinks below or exceeds set bounds, using each image's real aspect ratio (so nothing stretches).

Per building:
- **Idle float animation**: a continuous, gentle vertical bob (`y: [0, -10, 0]`, 4–5.5s loop, slightly different duration per building so they don't move in sync — feels organic rather than mechanical).
- **Hover**: scales up (`1.07×`) and lifts (`-translate-y-2`), and (for HQ) its ambient glow intensifies.
- **Entrance**: staggered spring pop-in (`opacity/y/scale` with a bouncy spring), each building appearing ~0.12s after the previous.
- **Grounding cues**: a soft blurred "contact shadow" ellipse under each building, and a drop-shadow on the image itself, so they read as standing on the ground rather than pasted on top.

**HQ** (the About house) is the centerpiece: largest building (`clamp(96px, 26vw, 460px)` desktop), centered, with an added soft orange ambient glow behind it.

### 4.6 Name/tagline chips ("HouseLabel")

Originally plain small text, now a deliberately bold, high-contrast UI element under every building — this was a direct fix for a "text is invisible" bug report:

- A solid navy-deep card (not transparent text over a busy scene) with a **2px solid orange border** and a **fine 9px grid-line texture background** baked into the chip itself (literal grid pattern, tying back to the brand).
- Big bold uppercase title (`text-base`→`text-2xl` depending on size variant) + a smaller orange tagline line.
- On hover: border brightens to white and the whole chip gets an orange glow (`box-shadow`).
- Guarantees legibility regardless of what's behind it in the scene, since it carries its own background.

### 4.7 Layout: desktop diorama vs. mobile flow

This was a deliberate split to fix a real mobile bug (buildings overlapping at narrow widths):

- **`lg:` and up** — absolute-positioned diorama: HQ dead-center, the other four spaced along a horizontal line (`leftPct` 15/32.5/67.5/85), everything behind an absolutely-positioned sibling using `display: contents` so the parallax/positioning math stays simple.
- **Below `lg`** — a completely different, normal-flow layout: HQ large and centered at the top, then the other four buildings in a **horizontal swipe/scroll-snap strip** (`overflow-x-auto snap-x snap-mandatory`) below it. Each item in the strip is staggered with an increasing `margin-top` (`i * 18px`) — a cascading "staircase" effect down-and-right as you scroll through them, rather than a flat row.
- The breakpoint was deliberately set at `lg` (1024px, not `sm`/`md`) specifically to leave enough room for the enlarged building sizes to never collide before switching to the safe mobile layout.

### 4.8 Header

Centered at the top of the scene: the transparent logo wordmark (object-contain, not cropped/tiled like before) and a bold instruction line, "Pick a building to step inside."

### 4.9 Entering a house (the "zoom" transition)

No card-flip, no route change. On click:

1. The building's screen position is measured (`getBoundingClientRect`) and converted into a `%` coordinate used as the scene's `transform-origin`.
2. The whole scene scales up `20×` and fades out, anchored at that origin — so it reads as the camera rushing toward that specific building.
3. After the animation (~820ms), the parent (`Experience.tsx`) swaps the Scene out for `HouseView` via `AnimatePresence mode="wait"`, which also means the Scene fully unmounts and resets (so returning to the scene later doesn't replay a stale zoomed-in state).

---

## 5. House pages (`components/experience/HouseView.tsx`)

Each house page opens with this shared shell:

### 5.1 Exit button

Fixed top-left, high-contrast: orange 2px border, navy-deep fill, bold white text, inverts to solid-orange-on-navy on hover. Always visible regardless of scroll position (`position: fixed`).

### 5.2 Scroll progress bar

A thin (4px) bar fixed to the very top of the screen, translucent white track, orange fill that scales from 0→1 as you scroll through that house's rooms (`useScroll({ container })` bound to `scaleX`). Small but standard "real website" affordance that was explicitly added as polish.

### 5.3 Background photo — fixed, not scrolling

Each house has one themed Unsplash photo (office interior for HQ/About, a print-shop for Services, modern architecture for Projects, a stocked retail shelf for Shop, a support-agent desk for Contact). Important detail, fixed after a bug report:

- The photo is rendered **once**, as a single layer behind the *entire* house page (outside the scrolling container), at `position: absolute` relative to the fixed, full-viewport house wrapper.
- It **does not move** while the rooms scroll over it — it was originally duplicated per-room and scrolled away with its section; now every room only adds its own translucent tint gradient on top of the one shared, static photo.
- Overlay is a bottom-weighted linear gradient (not a heavy all-over scrim), so the photo reads clearly in the upper/mid area and only darkens near the bottom where text sits — this was also a direct fix for an earlier bug where the image was effectively invisible under a near-opaque overlay.

### 5.4 Hero section

The first full screen of every house:
- The same translucent-gradient treatment over the shared background photo.
- The house's own building cutout, centered, with a subtle mouse-parallax drift (`±8px` x / `±6px` y) independent from the background — gives a sense of foreground/background separation.
- A "door reveal" effect on entry: two navy panels (left/right half of the screen) start fully covering the view and scale away from the center (`scaleX: 1→0`), like doors opening, timed just after the zoom-in lands.
- Title + tagline fade/slide up after the doors open, followed by a looping bouncing chevron ("scroll for more" cue).

### 5.5 The room system (`components/experience/Room.tsx`)

A shared building block used by every house's content:

- Full-height (`min-h-dvh`) section, scroll-snapped (`scroll-snap-align: start`, `scroll-snap-stop: always` via the `.room-snap` utility), so scrolling tends to land cleanly on one room at a time.
- Content fades/slides up the first time it scrolls into view (`whileInView`, `once: true`) rather than animating on every scroll pass.
- `tint` prop (`"navy" | "deep"`) alternates background tone between rooms in the same house for visual rhythm, applied as the overlay gradient's darkness (since the actual background is the shared photo, not a flat fill, whenever that house has one).
- `RoomEyebrow` / `RoomTitle` are small shared typographic helpers (orange uppercase label + bold heading) used consistently across every house for a unified content rhythm.

---

## 6. Per-house content

- **About** — story paragraph → a 4-stat grid (years in business, projects completed, etc., deep-tint room) → a "how we work" closing paragraph.
- **Services** — each service renders as its own alternating room: text block on one side, photo on the other, flipping sides and tint every other service (`i % 2`), numbered "Room 01/02/03…" eyebrows.
- **Projects** — category filter chips (pill buttons, active state = solid orange) above a responsive image grid; clicking a card opens a modal (cover image, category/location/year meta, description, optional embedded `<video>` if the project has one, gallery grid).
- **Shop** — same filter-chip pattern, a responsive product grid with price tags, an "Out of stock" dark overlay badge when applicable, and a product modal.
- **Contact** — a distinct full-bleed photo hero ("talk to a real person") instead of the shared pattern, then a contact-details grid (phone/email/WhatsApp/address, each a styled card, social links below), then a message form room.

All data-driven images (projects, products, services) go through a `SmartImage` wrapper that gracefully renders a labeled placeholder box instead of crashing if a URL is missing/invalid — relevant while the database is still being populated.

---

## 7. Admin dashboard (`/admin`)

Separate, password-gated area (not part of the house/room metaphor) for GridX staff to manage content without touching Supabase directly:

- `/admin/login` — simple centered card, logo, password field, inline error state.
- `/admin` — one page, section per data type (Projects, Shop products, Services, Contact & site settings, a read-only list of submitted contact messages), each a plain form with:
  - Text/number/textarea fields for the structured data.
  - **File upload fields** (styled dashed-border drop zones with an orange "choose file" pill) alongside the existing URL-paste fields for every image/video field — upload wins over a pasted URL if both are given. Covers project cover + gallery images + video, product images (multiple), and service image.
  - A confirm-before-delete button (`window.confirm`) for destructive actions.
- A yellow warning banner surfaces automatically if the `services`/`site_settings` tables don't exist yet in Supabase, so staff immediately know the SQL setup step hasn't been run.

---

## 8. Animation inventory (quick reference)

| Element | Effect | Trigger |
|---|---|---|
| Preloader | fade/scale in, looping progress sweep | on load, 1.4s |
| Scene ↔ House | 20× scale + fade, anchored at click point | click a building |
| Buildings | idle vertical bob (per-building duration) | continuous |
| Buildings | scale 1.07× + lift + brighter glow | hover |
| Buildings | staggered spring pop-in | scene mount |
| Sky grid / math marks / watermark | multi-depth drift | mouse move (desktop) |
| House hero background/building | independent subtle drift | mouse move |
| Door panels | scaleX 1→0 from each edge | house mount |
| Hero title/chevron | fade-up, then looping bounce | after doors open |
| Scroll progress bar | scaleX 0→1 | scroll position |
| Room content | fade/slide up, once | scrolls into view |

---

## 9. Known gap (not a design decision)

The Services and Contact houses depend on two Supabase tables (`services`, `site_settings`) that must be created once via `supabase/schema.sql` (then seeded via `supabase/seed.sql`) in the Supabase SQL Editor — this can't be run from the app itself. Until that's done, those two houses show empty/fallback content, which is unrelated to any of the UI/UX work above but affects how "finished" the site looks.

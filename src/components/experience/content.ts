import type { ProjectCategory } from "@/lib/types";

/**
 * The journey has 7 waypoints (indices 0–6), one per scroll "page", and the
 * camera path in path.ts has exactly 7 control points to match — so a
 * waypoint index i sits at scroll offset i/6 (THREE.CatmullRomCurve3 spaces
 * points evenly across its 0–1 parameter). Room "center" values below are
 * just that: index / 6. Keep path.ts's WAYPOINTS array the same length.
 */
export const WAYPOINT_COUNT = 7;
export const TOTAL_PAGES = WAYPOINT_COUNT; // one 100vh scroll page per waypoint

export type Room = {
  id: string;
  waypointIndex: number;
  /** Scroll offset (0–1) where this room's content panel is fully visible */
  center: number;
  /** World-space Z of this room, must match the matching waypoint in path.ts */
  z: number;
  title: string;
  tagline: string;
  description: string;
  accent: string;
  category: ProjectCategory;
  href: string;
};

function centerFor(waypointIndex: number) {
  return waypointIndex / (WAYPOINT_COUNT - 1);
}

export const ROOMS: Room[] = [
  {
    id: "branding",
    waypointIndex: 2,
    center: centerFor(2),
    z: -18,
    title: "Branding Room",
    tagline: "IDEAS → IDENTITY",
    description: "Logos, color systems and print collateral — the identity everything else is built on.",
    accent: "#EF7B23",
    category: "branding",
    href: "/work?category=branding",
  },
  {
    id: "signage",
    waypointIndex: 3,
    center: centerFor(3),
    z: -28,
    title: "Lightbox & Signage Hall",
    tagline: "DESIGN → VISIBILITY",
    description: "Illuminated shopfronts and custom signage, fabricated and installed end to end.",
    accent: "#F5A623",
    category: "lightboxes",
    href: "/work?category=lightboxes",
  },
  {
    id: "interiors",
    waypointIndex: 4,
    center: centerFor(4),
    z: -38,
    title: "Interior Wing",
    tagline: "SPACE → EXPERIENCE",
    description: "Full interior fit-outs — wall finishes, layout and signage integrated into one space.",
    accent: "#4FD1C5",
    category: "interiors",
    href: "/work?category=interiors",
  },
  {
    id: "banners-apparel",
    waypointIndex: 5,
    center: centerFor(5),
    z: -48,
    title: "Print & Apparel Hall",
    tagline: "MESSAGE → IMPACT",
    description: "Large-format banners, event print and custom apparel — produced in-house.",
    accent: "#B794F4",
    category: "apparel",
    href: "/shop",
  },
];

export type House = {
  id: string;
  label: string;
  category: ProjectCategory | "studio";
  angle: number; // position around the plaza, in radians from +z
  accent: string;
  isMain?: boolean;
};

export const HOUSES: House[] = [
  { id: "studio", label: "GridX Studio", category: "studio", angle: 0, accent: "#EF7B23", isMain: true },
  { id: "branding", label: "Branding", category: "branding", angle: -1.1, accent: "#EF7B23" },
  { id: "signage", label: "Lightboxes & Signage", category: "lightboxes", angle: -0.55, accent: "#F5A623" },
  { id: "interiors", label: "Interiors", category: "interiors", angle: 0.55, accent: "#4FD1C5" },
  { id: "apparel", label: "Print & Apparel", category: "apparel", angle: 1.1, accent: "#B794F4" },
];

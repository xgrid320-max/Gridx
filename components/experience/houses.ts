export type HouseKey = "about" | "services" | "projects" | "shop" | "contact";

export type HouseDef = {
  key: HouseKey;
  label: string;
  tagline: string;
  /** Transparent PNG cutout, no background. */
  image: string;
  /** Natural aspect ratio (width / height) of the cutout, for sizing without distortion. */
  ratio: number;
  /** The About house doubles as the big GridX HQ centerpiece in the scene. */
  isHQ?: boolean;
  /** A themed Unsplash photo shown behind this house's room content. */
  bgImage: string;
};

export const HOUSES: HouseDef[] = [
  {
    key: "about",
    label: "GridX HQ",
    tagline: "Who we are",
    image: "/images/houses/hq.png",
    ratio: 1016 / 961,
    isHQ: true,
    bgImage:
      "https://images.unsplash.com/photo-1747992021633-762a63985d01?fm=jpg&q=60&w=1920&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    key: "services",
    label: "Services",
    tagline: "What we do",
    image: "/images/houses/services.png",
    ratio: 984 / 950,
    bgImage:
      "https://images.unsplash.com/photo-1630639744302-83dc41ac1715?fm=jpg&q=60&w=1920&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    key: "projects",
    label: "Projects",
    tagline: "What we've made",
    image: "/images/houses/projects.png",
    ratio: 890 / 911,
    bgImage:
      "https://images.unsplash.com/photo-1761145189223-74e1dfd3651d?fm=jpg&q=60&w=1920&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    key: "shop",
    label: "Shop",
    tagline: "Take something home",
    image: "/images/houses/shop.png",
    ratio: 940 / 860,
    bgImage:
      "https://images.unsplash.com/photo-1757492211495-b0af6a35579d?fm=jpg&q=60&w=1920&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    key: "contact",
    label: "Contact",
    tagline: "Talk to us",
    image: "/images/houses/contact.png",
    ratio: 892 / 998,
    bgImage:
      "https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?fm=jpg&q=60&w=1920&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

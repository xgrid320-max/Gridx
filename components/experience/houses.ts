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
};

export const HOUSES: HouseDef[] = [
  {
    key: "about",
    label: "GridX HQ",
    tagline: "Who we are",
    image: "/images/houses/hq.png",
    ratio: 849 / 409,
    isHQ: true,
  },
  {
    key: "services",
    label: "Services",
    tagline: "What we do",
    image: "/images/houses/services.png",
    ratio: 1168 / 269,
  },
  {
    key: "projects",
    label: "Projects",
    tagline: "What we've made",
    image: "/images/houses/projects.png",
    ratio: 1200 / 1178,
  },
  {
    key: "shop",
    label: "Shop",
    tagline: "Take something home",
    image: "/images/houses/shop.png",
    ratio: 1065 / 876,
  },
  {
    key: "contact",
    label: "Contact",
    tagline: "Talk to us",
    image: "/images/houses/contact.png",
    ratio: 1170 / 736,
  },
];

export type ProjectCategory =
  | "lightboxes"
  | "signage"
  | "interiors"
  | "banners"
  | "branding"
  | "apparel";

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: number;
  cover_image_url: string;
  gallery: string[];
  description: string;
  is_lightbox: boolean; // show the day/night toggle on this project
  before_image_url: string | null; // set to enable the before/after slider
  after_image_url: string | null;
  featured: boolean;
  sort_order: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price_etb: number;
  images: string[];
  sizes: string[];
  colors: string[];
  description: string;
  in_stock: boolean;
  featured: boolean;
};

export type DeliveryMethod = "pickup" | "delivery";
export type Branch = "addis_ababa" | "nekemte";
export type PaymentMethod = "telebirr" | "cbe" | "cash_on_delivery";

export type CartItem = {
  product_id: string;
  slug: string;
  name: string;
  price_etb: number;
  size: string;
  color: string;
  qty: number;
  image: string;
};

export type OrderInput = {
  customer_name: string;
  phone: string;
  branch: Branch;
  city_area: string;
  address: string;
  delivery_method: DeliveryMethod;
  payment_method: PaymentMethod;
  payment_reference: string | null;
  notes: string | null;
  items: CartItem[];
  total_etb: number;
};

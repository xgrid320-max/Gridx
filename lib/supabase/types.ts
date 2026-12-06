export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  year: number;
  cover_image_url: string;
  gallery: string[];
  description: string;
  is_lightbox: boolean;
  before_image_url: string | null;
  after_image_url: string | null;
  video_url: string | null;
  featured: boolean;
  sort_order: number;
  created_at: string;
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
  created_at: string;
};

export type Service = {
  id: string;
  slug: string;
  title: string;
  description: string;
  image_url: string;
  sort_order: number;
  created_at: string;
};

export type SiteSettings = {
  id: number;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  about_text: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
};

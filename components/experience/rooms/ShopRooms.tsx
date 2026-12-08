"use client";

import { useMemo, useState } from "react";
import SmartImage from "@/components/ui/SmartImage";
import Room, { RoomEyebrow, RoomTitle } from "@/components/experience/Room";
import ProductModal from "@/components/experience/ProductModal";
import ImageAccordion, { type AccordionItem } from "@/components/experience/ImageAccordion";
import type { Product, SiteSettings } from "@/lib/supabase/types";
import { formatEtb } from "@/lib/format";

const PAGE_SIZE = 12;

export default function ShopRooms({
  products,
  settings,
}: {
  products: Product[];
  settings: SiteSettings;
}) {
  const [active, setActive] = useState<string>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [open, setOpen] = useState<Product | null>(null);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );
  const filtered = active === "all" ? products : products.filter((p) => p.category === active);

  const featured: AccordionItem[] = useMemo(() => {
    const picks = [...products.filter((p) => p.featured), ...products.filter((p) => !p.featured)].slice(0, 5);
    return picks.map((product) => ({
      id: product.id,
      image: product.images[0],
      title: product.name,
      meta: formatEtb(product.price_etb),
      disabled: !product.in_stock,
      onClick: () => setOpen(product),
    }));
  }, [products]);

  return (
    <Room className="min-h-dvh">
      <RoomEyebrow>Shop</RoomEyebrow>
      <RoomTitle>Take something home</RoomTitle>
      <p className="mt-3 text-sm text-gx-white/70 sm:text-base">
        Tap any product to see details and order it on WhatsApp.
      </p>

      {products.length === 0 ? (
        <p className="mt-6 text-gx-white/60">The shop is being stocked — check back soon.</p>
      ) : (
        <>
          {featured.length > 1 && (
            <div className="mt-8 hidden sm:block">
              <p className="font-mono mb-3 text-xs uppercase tracking-wider text-gx-orange">
                Featured — hover to preview
              </p>
              <ImageAccordion items={featured} />
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-px border border-white/15 bg-white/15">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => {
                  setActive(c);
                  setVisible(PAGE_SIZE);
                }}
                className={`font-mono px-4 py-2 text-[11px] uppercase tracking-wider transition ${
                  active === c
                    ? "bg-gx-orange text-gx-navy-deep"
                    : "bg-gx-navy-deep text-gx-white/80 hover:text-white"
                }`}
              >
                {c.replace(/-/g, " ")}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.slice(0, visible).map((product) => (
              <button
                key={product.id}
                onClick={() => setOpen(product)}
                className="group flex flex-col bg-gx-navy-deep text-left"
              >
                <div className="relative aspect-square overflow-hidden">
                  <SmartImage
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  {!product.in_stock && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                      <span className="font-mono text-[11px] uppercase tracking-wider">Out of stock</span>
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium leading-snug">{product.name}</p>
                  <p className="font-mono mt-1 text-sm text-gx-orange">{formatEtb(product.price_etb)}</p>
                </div>
              </button>
            ))}
          </div>

          {visible < filtered.length && (
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="font-mono mt-6 w-full border-2 border-white/30 py-3 text-sm uppercase tracking-wider text-white transition hover:border-gx-orange hover:text-gx-orange sm:w-auto sm:px-8"
            >
              Show more ({filtered.length - visible} left)
            </button>
          )}
        </>
      )}

      <ProductModal product={open} settings={settings} onClose={() => setOpen(null)} />
    </Room>
  );
}

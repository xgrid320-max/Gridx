"use client";

import { useMemo, useState } from "react";
import Room, { RoomEyebrow, RoomTitle } from "@/components/experience/Room";
import ProductModal from "@/components/experience/ProductModal";
import ImageAccordion, { type AccordionItem } from "@/components/experience/ImageAccordion";
import type { Product, SiteSettings } from "@/lib/supabase/types";
import { formatEtb } from "@/lib/format";

export default function ShopRooms({
  products,
  settings,
}: {
  products: Product[];
  settings: SiteSettings;
}) {
  const [active, setActive] = useState<string>("all");
  const [open, setOpen] = useState<Product | null>(null);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );
  const filtered = active === "all" ? products : products.filter((p) => p.category === active);

  const items: AccordionItem[] = filtered.map((product) => ({
    id: product.id,
    image: product.images[0],
    title: product.name,
    meta: `${formatEtb(product.price_etb)}`,
    disabled: !product.in_stock,
    onClick: () => setOpen(product),
  }));

  return (
    <Room className="min-h-dvh">
      <RoomEyebrow>Inventory // 04</RoomEyebrow>
      <RoomTitle>Take something home</RoomTitle>

      {products.length === 0 ? (
        <p className="mt-6 text-gx-white/60">The shop is being stocked — check back soon.</p>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap gap-px bg-white/10">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`font-mono px-4 py-1.5 text-[11px] uppercase tracking-wider transition ${
                  active === c
                    ? "bg-gx-orange text-gx-navy-deep"
                    : "bg-gx-navy-deep text-gx-white/70 hover:text-white"
                }`}
              >
                {c.replace(/-/g, " ")}
              </button>
            ))}
          </div>

          <div className="mt-8">
            <ImageAccordion items={items} />
          </div>
        </>
      )}

      <ProductModal product={open} settings={settings} onClose={() => setOpen(null)} />
    </Room>
  );
}

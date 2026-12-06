"use client";

import { useMemo, useState } from "react";
import SmartImage from "@/components/ui/SmartImage";
import Room, { RoomEyebrow, RoomTitle } from "@/components/experience/Room";
import ProductModal from "@/components/experience/ProductModal";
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

  return (
    <Room className="min-h-dvh">
      <RoomEyebrow>Shop</RoomEyebrow>
      <RoomTitle>Take something home</RoomTitle>

      {products.length === 0 ? (
        <p className="mt-6 text-gx-white/60">The shop is being stocked — check back soon.</p>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium capitalize transition ${
                  active === c
                    ? "border-gx-orange bg-gx-orange text-gx-navy-deep"
                    : "border-white/15 text-gx-white/70 hover:border-white/40"
                }`}
              >
                {c.replace(/-/g, " ")}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((product) => (
              <button
                key={product.id}
                onClick={() => setOpen(product)}
                className="group text-left"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl border border-white/10">
                  <SmartImage
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  {!product.in_stock && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                      <span className="text-xs font-semibold uppercase tracking-wide">
                        Out of stock
                      </span>
                    </div>
                  )}
                </div>
                <p className="mt-2 text-sm font-medium">{product.name}</p>
                <p className="text-sm text-gx-orange">{formatEtb(product.price_etb)}</p>
              </button>
            ))}
          </div>
        </>
      )}

      <ProductModal product={open} settings={settings} onClose={() => setOpen(null)} />
    </Room>
  );
}

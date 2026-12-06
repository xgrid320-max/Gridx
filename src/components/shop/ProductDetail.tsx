"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { SmartImage } from "@/components/ui/SmartImage";
import { GridReveal } from "@/components/ui/GridReveal";
import { formatETB } from "@/lib/format";
import { useCart } from "@/lib/cart-context";

export function ProductDetail({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();

  function handleAdd() {
    addItem({
      product_id: product.id,
      slug: product.slug,
      name: product.name,
      price_etb: product.price_etb,
      size,
      color,
      qty,
      image: product.images[0],
    });
  }

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
      <div>
        <GridReveal className="aspect-square w-full">
          <SmartImage
            src={product.images[activeImage]}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </GridReveal>
        {product.images.length > 1 && (
          <div className="mt-3 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`h-16 w-16 overflow-hidden border ${i === activeImage ? "border-orange" : "border-white/15"}`}
              >
                <SmartImage src={img} alt={`${product.name} ${i + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-orange">
          {product.in_stock ? "In Stock" : "Out of Stock"} {"//"} {product.category}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">{product.name}</h1>
        <p className="mt-4 font-mono text-xl">{formatETB(product.price_etb)}</p>
        <p className="mt-5 max-w-md text-ink-secondary">{product.description}</p>

        {product.sizes.length > 0 && (
          <div className="mt-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-secondary">Size</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`border px-4 py-2 font-mono text-xs uppercase tracking-widest transition ${
                    size === s ? "border-orange bg-orange text-navy-deep" : "border-white/15 hover:border-orange"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {product.colors.length > 0 && (
          <div className="mt-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-secondary">Color</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`border px-4 py-2 font-mono text-xs uppercase tracking-widest transition ${
                    color === c ? "border-orange bg-orange text-navy-deep" : "border-white/15 hover:border-orange"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center gap-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-ink-secondary">Qty</p>
          <div className="flex items-center border border-white/15">
            <button className="px-3 py-2 hover:text-orange" onClick={() => setQty((q) => Math.max(1, q - 1))}>
              −
            </button>
            <span className="px-3 font-mono text-sm">{qty}</span>
            <button className="px-3 py-2 hover:text-orange" onClick={() => setQty((q) => q + 1)}>
              +
            </button>
          </div>
        </div>

        <button
          onClick={handleAdd}
          disabled={!product.in_stock}
          className="mt-8 w-full border border-orange bg-orange py-3 font-mono text-xs uppercase tracking-widest text-navy-deep transition hover:bg-transparent hover:text-orange disabled:cursor-not-allowed disabled:opacity-40"
        >
          Add to Cart
        </button>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-ink-secondary">
          Delivery to Addis Ababa &amp; Nekemte · Cash on delivery or Telebirr / CBE
        </p>
      </div>
    </div>
  );
}

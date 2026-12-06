import Link from "next/link";
import type { Product } from "@/lib/types";
import { SmartImage } from "@/components/ui/SmartImage";
import { GridReveal } from "@/components/ui/GridReveal";
import { formatETB } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.slug}`} className="group block border border-white/10 bg-navy-elevated/40">
      <GridReveal className="aspect-square">
        <SmartImage
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
        {product.images[1] && (
          <SmartImage
            src={product.images[1]}
            alt={`${product.name} — back`}
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition group-hover:opacity-100"
          />
        )}
      </GridReveal>
      <div className="p-5">
        <p className="font-mono text-[10px] uppercase tracking-widest text-orange">{product.category}</p>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug">{product.name}</h3>
        <p className="mt-2 font-mono text-sm">{formatETB(product.price_etb)}</p>
      </div>
    </Link>
  );
}

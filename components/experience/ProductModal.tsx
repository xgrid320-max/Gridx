"use client";

import SmartImage from "@/components/ui/SmartImage";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/lib/supabase/types";
import type { SiteSettings } from "@/lib/supabase/types";
import { formatEtb } from "@/lib/format";

const EASE_ARCHITECTURAL = [0.16, 1, 0.3, 1] as const;

export default function ProductModal({
  product,
  settings,
  onClose,
}: {
  product: Product | null;
  settings: SiteSettings;
  onClose: () => void;
}) {
  const whatsapp = settings.whatsapp.replace(/[^\d+]/g, "");
  const orderMessage = product
    ? encodeURIComponent(`Hi GridX, I'd like to order: ${product.name}`)
    : "";

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(6% 6% 6% 6%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(6% 6% 6% 6%)" }}
            transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-gx-navy-deep no-scrollbar"
          >
            <button
              onClick={onClose}
              className="font-mono absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center border border-white/20 bg-black/50 text-gx-white/90 hover:border-gx-orange hover:text-gx-orange"
              aria-label="Close"
            >
              ✕
            </button>
            <div className="relative aspect-[16/10] w-full">
              <SmartImage
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-gx-orange">
                {product.category}
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl uppercase tracking-tight">{product.name}</h3>
                <p className="font-mono shrink-0 text-lg text-gx-orange">
                  {formatEtb(product.price_etb)}
                </p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gx-white/70 sm:text-base">
                {product.description}
              </p>

              {product.sizes.length > 0 && (
                <div className="mt-5">
                  <p className="font-mono text-xs uppercase tracking-wide text-gx-white/40">Sizes</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <span key={s} className="font-mono border border-white/15 px-3 py-1 text-xs">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {product.colors.length > 0 && (
                <div className="mt-4">
                  <p className="font-mono text-xs uppercase tracking-wide text-gx-white/40">Colors</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <span key={c} className="font-mono border border-white/15 px-3 py-1 text-xs">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {!product.in_stock ? (
                <p className="mt-6 text-sm text-gx-white/50">Currently out of stock.</p>
              ) : settings.whatsapp ? (
                <a
                  href={`https://wa.me/${whatsapp}?text=${orderMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono mt-6 inline-flex items-center justify-center border-2 border-gx-orange bg-gx-orange px-6 py-3 text-sm uppercase tracking-wide text-gx-navy-deep transition hover:bg-transparent hover:text-gx-orange"
                >
                  Order on WhatsApp
                </a>
              ) : (
                <p className="mt-6 text-sm text-gx-white/50">
                  Visit the Contact house to order this item.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

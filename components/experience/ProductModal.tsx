"use client";

import SmartImage from "@/components/ui/SmartImage";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/lib/supabase/types";
import type { SiteSettings } from "@/lib/supabase/types";
import { formatEtb } from "@/lib/format";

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
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-gx-navy-deep no-scrollbar"
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-gx-white/90 hover:bg-black/60"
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
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gx-orange">
                {product.category}
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <h3 className="text-2xl font-bold">{product.name}</h3>
                <p className="shrink-0 text-lg font-semibold text-gx-orange">
                  {formatEtb(product.price_etb)}
                </p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gx-white/70 sm:text-base">
                {product.description}
              </p>

              {product.sizes.length > 0 && (
                <div className="mt-5">
                  <p className="text-xs uppercase tracking-wide text-gx-white/40">Sizes</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <span key={s} className="rounded-full border border-white/15 px-3 py-1 text-xs">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {product.colors.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs uppercase tracking-wide text-gx-white/40">Colors</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <span key={c} className="rounded-full border border-white/15 px-3 py-1 text-xs">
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
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-gx-orange px-6 py-3 text-sm font-semibold text-gx-navy-deep transition hover:brightness-110"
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

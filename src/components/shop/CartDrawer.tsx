"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { formatETB } from "@/lib/format";
import { SmartImage } from "@/components/ui/SmartImage";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, totalEtb } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-navy-deep/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-navy-deep"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <span className="font-mono text-xs uppercase tracking-widest text-orange">Cart // {items.length} item{items.length === 1 ? "" : "s"}</span>
              <button onClick={closeCart} className="font-mono text-xs text-ink-secondary hover:text-white">
                CLOSE ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <p className="mt-10 text-center font-mono text-xs text-ink-secondary">Your cart is empty.</p>
              ) : (
                <ul className="space-y-5">
                  {items.map((item, index) => (
                    <li key={`${item.product_id}-${item.size}-${item.color}`} className="flex gap-4 border-b border-white/10 pb-5">
                      <SmartImage src={item.image} alt={item.name} className="h-20 w-20 flex-shrink-0 object-cover" />
                      <div className="flex-1">
                        <p className="font-medium leading-tight">{item.name}</p>
                        <p className="mt-1 font-mono text-[11px] text-ink-secondary">
                          {item.size} / {item.color}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center border border-white/15">
                            <button
                              className="px-2 py-1 text-xs hover:text-orange"
                              onClick={() => updateQty(index, item.qty - 1)}
                            >
                              −
                            </button>
                            <span className="px-2 font-mono text-xs">{item.qty}</span>
                            <button
                              className="px-2 py-1 text-xs hover:text-orange"
                              onClick={() => updateQty(index, item.qty + 1)}
                            >
                              +
                            </button>
                          </div>
                          <span className="font-mono text-xs">{formatETB(item.qty * item.price_etb)}</span>
                        </div>
                        <button
                          onClick={() => removeItem(index)}
                          className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-secondary hover:text-orange"
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-white/10 px-6 py-5">
                <div className="mb-4 flex items-center justify-between font-mono text-sm">
                  <span className="text-ink-secondary">Total</span>
                  <span>{formatETB(totalEtb)}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="block w-full border border-orange bg-orange py-3 text-center font-mono text-xs uppercase tracking-widest text-navy-deep transition hover:bg-transparent hover:text-orange"
                >
                  Checkout →
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

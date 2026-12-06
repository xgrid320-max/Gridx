"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { CartDrawer } from "@/components/shop/CartDrawer";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems, openCart } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-navy/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-xl font-bold tracking-tight">
          GRID<span className="text-orange">X</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-xs uppercase tracking-widest text-ink-secondary transition hover:text-orange"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={openCart}
            className="relative font-mono text-xs uppercase tracking-widest text-ink-secondary transition hover:text-orange"
            aria-label="Open cart"
          >
            Cart
            {totalItems > 0 && (
              <span className="absolute -right-3 -top-3 flex h-4 w-4 items-center justify-center bg-orange text-[9px] font-bold text-navy-deep">
                {totalItems}
              </span>
            )}
          </button>
          <button
            onClick={() => setMenuOpen(true)}
            className="font-mono text-xs uppercase tracking-widest md:hidden"
            aria-label="Open menu"
          >
            Menu
          </button>
        </div>
      </div>

      <CartDrawer />

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-navy-deep md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between px-6 py-4">
              <span className="font-display text-xl font-bold">
                GRID<span className="text-orange">X</span>
              </span>
              <button onClick={() => setMenuOpen(false)} className="font-mono text-xs uppercase tracking-widest">
                Close ✕
              </button>
            </div>
            <nav className="flex flex-1 flex-col items-start justify-center gap-6 px-8">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-4xl font-bold uppercase tracking-tight hover:text-orange"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

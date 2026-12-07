"use client";

import { useState } from "react";
import SmartImage from "@/components/ui/SmartImage";

export type AccordionItem = {
  id: string;
  image: string;
  title: string;
  meta: string;
  disabled?: boolean;
  onClick?: () => void;
};

export default function ImageAccordion({ items }: { items: AccordionItem[] }) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="flex h-[70vh] max-h-[560px] w-full gap-1 overflow-hidden border border-white/15 sm:h-[60vh]">
      {items.map((item) => {
        const active = activeId === item.id;
        return (
          <button
            key={item.id}
            onMouseEnter={() => setActiveId(item.id)}
            onFocus={() => setActiveId(item.id)}
            onClick={item.onClick}
            className="group relative h-full shrink-0 overflow-hidden text-left outline-none transition-[flex-grow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ flexGrow: active ? 6 : 1, flexBasis: 0 }}
          >
            <SmartImage
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 60vw, 25vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300"
              style={{ opacity: active ? 1 : 0.6 }}
            />
            {item.disabled && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                <span className="font-mono text-[10px] uppercase tracking-wider text-white">
                  Out of stock
                </span>
              </div>
            )}

            {/* collapsed label: vertical, edge-of-frame */}
            <div
              className="font-mono absolute inset-0 flex items-end justify-center p-3 text-[11px] uppercase tracking-[0.2em] text-white/80 transition-opacity duration-300"
              style={{
                writingMode: "vertical-rl",
                opacity: active ? 0 : 1,
              }}
            >
              {item.title}
            </div>

            {/* expanded detail */}
            <div
              className="absolute inset-x-0 bottom-0 p-5 transition-opacity duration-300"
              style={{ opacity: active ? 1 : 0 }}
            >
              <p className="font-display text-lg uppercase tracking-tight text-white sm:text-xl">
                {item.title}
              </p>
              <p className="font-mono mt-1 text-xs text-gx-orange">{item.meta}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

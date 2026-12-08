"use client";

import Image from "next/image";
import { HOUSES, type HouseKey } from "./houses";

const ITEMS: { key: HouseKey | null; label: string }[] = [
  { key: null, label: "Home" },
  ...HOUSES.map((h) => ({ key: h.key, label: h.navLabel })),
];

export default function TopNav({
  active,
  onNavigate,
  phone,
}: {
  active: HouseKey | null;
  onNavigate: (key: HouseKey | null) => void;
  phone?: string;
}) {
  return (
    <nav
      aria-label="Main menu"
      className="fixed inset-x-0 top-0 z-[55] border-b border-white/15 bg-gx-navy-deep"
    >
      <div className="flex">
        <button
          onClick={() => onNavigate(null)}
          className="relative hidden w-32 shrink-0 border-r border-white/15 sm:block"
          aria-label="GridX home"
        >
          <Image src="/images/brand/gridx-logo.png" alt="GridX" fill sizes="128px" className="object-contain p-3" />
        </button>

        <ul className="grid flex-1 grid-cols-3 gap-px bg-white/15 sm:grid-cols-6">
          {ITEMS.map((item, i) => {
            const isActive = item.key === active;
            const label = item.key === null && active !== null ? "← Home" : item.label;
            return (
              <li key={item.label} className="bg-gx-navy-deep">
                <button
                  onClick={() => onNavigate(item.key)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex h-10 w-full flex-col items-center justify-center gap-0.5 transition-colors duration-150 sm:h-12 ${
                    isActive
                      ? "bg-gx-orange text-gx-navy-deep"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  <span className={`font-mono text-[9px] leading-none ${isActive ? "opacity-70" : "text-gx-orange"}`}>
                    {String(i).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[13px] uppercase leading-none tracking-wide sm:text-sm">
                    {label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {phone && (
          <a
            href={`tel:${phone.replace(/[^\d+]/g, "")}`}
            className="group hidden shrink-0 flex-col items-start justify-center gap-0.5 border-l border-white/15 bg-gx-navy-deep px-5 transition-colors duration-150 hover:bg-gx-orange lg:flex"
          >
            <span className="font-mono text-[9px] uppercase leading-none tracking-wider text-gx-orange group-hover:text-gx-navy-deep">
              Call us
            </span>
            <span className="font-display whitespace-nowrap text-sm leading-none text-white group-hover:text-gx-navy-deep">
              {phone}
            </span>
          </a>
        )}
      </div>
    </nav>
  );
}

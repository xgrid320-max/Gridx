"use client";

import { useCallback, useRef, useState } from "react";
import { SmartImage } from "@/components/ui/SmartImage";

export function BeforeAfterSlider({
  before,
  after,
  alt,
}: {
  before: string;
  after: string;
  alt: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [percent, setPercent] = useState(50);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(100, Math.max(0, pct)));
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] w-full select-none overflow-hidden cursor-ew-resize touch-none"
      onPointerDown={(e) => {
        draggingRef.current = true;
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (draggingRef.current) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => (draggingRef.current = false)}
      onPointerLeave={() => (draggingRef.current = false)}
    >
      <SmartImage src={after} alt={`${alt} — after`} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}>
        <SmartImage src={before} alt={`${alt} — before`} className="h-full w-full object-cover" />
      </div>

      <div className="absolute inset-y-0 w-[2px] bg-orange" style={{ left: `${percent}%` }} />
      <div
        className="absolute top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-orange bg-navy-deep font-mono text-[11px]"
        style={{ left: `${percent}%` }}
      >
        ↔
      </div>

      <span className="absolute left-2 top-2 bg-navy-deep/70 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-white/80">
        Before
      </span>
      <span className="absolute right-2 top-2 bg-navy-deep/70 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-white/80">
        After
      </span>
    </div>
  );
}

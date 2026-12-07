"use client";

import { useRef, useState } from "react";
import SmartImage from "@/components/ui/SmartImage";

export default function BeforeAfterSlider({
  before,
  after,
  beforeLabel = "RAW CONCEPT",
  afterLabel = "DEPLOYED REALITY",
}: {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(50);

  function updateFromClientX(clientX: number) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.min(100, Math.max(0, next)));
  }

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full cursor-ew-resize touch-none select-none overflow-hidden border border-white/15"
      onMouseDown={(e) => updateFromClientX(e.clientX)}
      onMouseMove={(e) => {
        if (e.buttons === 1) updateFromClientX(e.clientX);
      }}
      onTouchStart={(e) => updateFromClientX(e.touches[0].clientX)}
      onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
    >
      {/* after (full) */}
      <div className="absolute inset-0">
        <SmartImage src={after} alt="After" fill sizes="(max-width: 768px) 100vw, 672px" className="object-cover" />
        <span className="font-mono absolute bottom-3 right-3 border border-white/20 bg-gx-navy-deep/80 px-2 py-1 text-[10px] uppercase tracking-wider text-gx-white/80">
          {afterLabel}
        </span>
      </div>

      {/* before (clipped) */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}>
        <SmartImage src={before} alt="Before" fill sizes="(max-width: 768px) 100vw, 672px" className="object-cover" />
        <span className="font-mono absolute bottom-3 left-3 border border-white/20 bg-gx-navy-deep/80 px-2 py-1 text-[10px] uppercase tracking-wider text-gx-white/80">
          {beforeLabel}
        </span>
      </div>

      {/* laser divider + handle */}
      <div className="pointer-events-none absolute inset-y-0 w-px bg-gx-orange" style={{ left: `${pct}%` }}>
        <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-gx-orange bg-gx-navy-deep font-mono text-[11px] text-gx-orange">
          {"<>"}
        </div>
      </div>
    </div>
  );
}

"use client";

import type { RefObject } from "react";
import type { House } from "./content";
import { housePosition } from "./content";
import { useScreenProjector } from "./useScreenProjector";

/** Projects a floating nameplate above a house every frame — see RoomContentPanel.tsx for why this isn't drei's <Html>. */
export function HouseLabelLogic({ house, domRef }: { house: House; domRef: RefObject<HTMLDivElement | null> }) {
  const [x, , z] = housePosition(house);
  const scale = house.isMain ? 1.5 : 1;
  useScreenProjector([x, 3.6 * scale, z], domRef);
  return null;
}

export function HouseLabelCard({ house, domRef }: { house: House; domRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={domRef}
      className="pointer-events-none absolute left-0 top-0 whitespace-nowrap text-center select-none"
    >
      <p
        className="border bg-navy-deep/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.25em] backdrop-blur-sm"
        style={{ borderColor: house.accent, color: house.accent }}
      >
        {house.label}
      </p>
    </div>
  );
}

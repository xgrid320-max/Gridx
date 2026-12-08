"use client";

import SmartImage from "@/components/ui/SmartImage";
import Room, { RoomEyebrow, RoomTitle } from "@/components/experience/Room";
import { useGoToHouse } from "@/components/experience/HouseNav";
import type { Service } from "@/lib/supabase/types";

export default function ServicesRooms({ services }: { services: Service[] }) {
  const goTo = useGoToHouse();

  return (
    <Room>
      <RoomEyebrow>What we do</RoomEyebrow>
      <RoomTitle>Our services</RoomTitle>
      <p className="mt-4 max-w-2xl text-base text-gx-white/75 sm:text-lg">
        Everything from designing a room to printing your business cards — done in one studio.
      </p>

      {services.length === 0 ? (
        <p className="mt-6 text-gx-white/60">Our service list is being set up — check back soon.</p>
      ) : (
        <div className="mt-8 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <article key={service.id} className="flex flex-col bg-gx-navy-deep">
              <div className="relative aspect-[16/10] overflow-hidden">
                <SmartImage
                  src={service.image_url}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-[11px] text-gx-orange">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="font-display mt-1 text-lg uppercase leading-tight tracking-tight">
                  {service.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-gx-white/70">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          onClick={() => goTo("contact")}
          className="font-mono border-2 border-gx-orange bg-gx-orange px-6 py-3 text-sm font-semibold uppercase tracking-wider text-gx-navy-deep transition hover:bg-transparent hover:text-gx-orange"
        >
          Get a quote →
        </button>
        <button
          onClick={() => goTo("projects")}
          className="font-mono border-2 border-white/30 px-6 py-3 text-sm uppercase tracking-wider text-white transition hover:border-gx-orange hover:text-gx-orange"
        >
          See our past work
        </button>
      </div>
    </Room>
  );
}

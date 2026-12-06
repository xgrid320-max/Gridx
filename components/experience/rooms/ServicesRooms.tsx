import SmartImage from "@/components/ui/SmartImage";
import Room, { RoomEyebrow, RoomTitle } from "@/components/experience/Room";
import type { Service } from "@/lib/supabase/types";

export default function ServicesRooms({ services }: { services: Service[] }) {
  if (services.length === 0) {
    return (
      <Room>
        <RoomEyebrow>Services</RoomEyebrow>
        <RoomTitle>Coming soon</RoomTitle>
        <p className="mt-4 text-gx-white/60">Our service list is being set up — check back soon.</p>
      </Room>
    );
  }

  return (
    <>
      {services.map((service, i) => (
        <Room key={service.id} tint={i % 2 === 0 ? "navy" : "deep"}>
          <div className="grid items-center gap-8 sm:grid-cols-2 sm:gap-12">
            <div className={i % 2 === 1 ? "sm:order-2" : ""}>
              <RoomEyebrow>Room {String(i + 1).padStart(2, "0")}</RoomEyebrow>
              <RoomTitle>{service.title}</RoomTitle>
              <p className="mt-4 text-base leading-relaxed text-gx-white/70 sm:text-lg">
                {service.description}
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
              <SmartImage
                src={service.image_url}
                alt={service.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Room>
      ))}
    </>
  );
}

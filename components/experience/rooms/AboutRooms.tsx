import Room, { RoomEyebrow, RoomTitle } from "@/components/experience/Room";

const STATS = [
  { value: "6+", label: "Years in business" },
  { value: "200+", label: "Projects completed" },
  { value: "4", label: "Craft disciplines" },
  { value: "1", label: "Studio, every service" },
];

export default function AboutRooms({ aboutText }: { aboutText: string }) {
  return (
    <>
      <Room>
        <RoomEyebrow>Welcome in</RoomEyebrow>
        <RoomTitle>The GridX story</RoomTitle>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-gx-white/75 sm:text-lg">
          {aboutText}
        </p>
      </Room>

      <Room tint="deep">
        <RoomEyebrow>By the numbers</RoomEyebrow>
        <RoomTitle>A small studio, a full workshop</RoomTitle>
        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
              <p className="text-3xl font-bold text-gx-orange sm:text-4xl">{s.value}</p>
              <p className="mt-2 text-xs text-gx-white/60 sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </Room>

      <Room>
        <RoomEyebrow>How we work</RoomEyebrow>
        <RoomTitle>Design it, print it, install it</RoomTitle>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-gx-white/75 sm:text-lg">
          Most studios hand you off between a designer, a printer, and an installer. GridX keeps
          it under one roof — from the first sketch of a room or a logo, through printing and
          fabrication, to the final install. Step into the other houses to see what that looks
          like.
        </p>
      </Room>
    </>
  );
}

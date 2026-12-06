import Image from "next/image";
import Room, { RoomEyebrow, RoomTitle } from "@/components/experience/Room";
import ContactForm from "./ContactForm";
import type { SiteSettings } from "@/lib/supabase/types";

const CALL_CENTER_IMAGE =
  "https://images.unsplash.com/photo-1766066014237-00645c74e9c6?auto=format&fit=crop&w=1600&q=80";

export default function ContactRooms({ settings }: { settings: SiteSettings }) {
  return (
    <>
      <section className="relative flex min-h-dvh w-full shrink-0 items-center justify-center overflow-hidden">
        <Image
          src={CALL_CENTER_IMAGE}
          alt="GridX support team"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gx-navy-deep/80" />
        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
          <RoomEyebrow>We&apos;re here</RoomEyebrow>
          <RoomTitle>Talk to a real person</RoomTitle>
          <p className="mt-4 text-gx-white/70">
            Call, message, or drop by — whichever&apos;s easiest. Scroll down to reach us directly.
          </p>
        </div>
      </section>

      <Room tint="deep">
        <RoomEyebrow>Reach us</RoomEyebrow>
        <RoomTitle>Contact details</RoomTitle>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {settings.phone && (
            <a
              href={`tel:${settings.phone.replace(/\s/g, "")}`}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-gx-orange"
            >
              <p className="text-xs uppercase tracking-wide text-gx-white/40">Phone</p>
              <p className="mt-1 text-lg font-semibold">{settings.phone}</p>
            </a>
          )}
          {settings.email && (
            <a
              href={`mailto:${settings.email}`}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-gx-orange"
            >
              <p className="text-xs uppercase tracking-wide text-gx-white/40">Email</p>
              <p className="mt-1 text-lg font-semibold">{settings.email}</p>
            </a>
          )}
          {settings.whatsapp && (
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/[^\d+]/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-gx-orange"
            >
              <p className="text-xs uppercase tracking-wide text-gx-white/40">WhatsApp</p>
              <p className="mt-1 text-lg font-semibold">{settings.whatsapp}</p>
            </a>
          )}
          {settings.address && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-wide text-gx-white/40">Address</p>
              <p className="mt-1 text-lg font-semibold">{settings.address}</p>
            </div>
          )}
        </div>

        {(settings.instagram || settings.facebook || settings.tiktok) && (
          <div className="mt-6 flex gap-4 text-sm">
            {settings.instagram && (
              <a href={settings.instagram} target="_blank" rel="noreferrer" className="text-gx-white/60 hover:text-gx-orange">
                Instagram
              </a>
            )}
            {settings.facebook && (
              <a href={settings.facebook} target="_blank" rel="noreferrer" className="text-gx-white/60 hover:text-gx-orange">
                Facebook
              </a>
            )}
            {settings.tiktok && (
              <a href={settings.tiktok} target="_blank" rel="noreferrer" className="text-gx-white/60 hover:text-gx-orange">
                TikTok
              </a>
            )}
          </div>
        )}
      </Room>

      <Room>
        <RoomEyebrow>Or write to us</RoomEyebrow>
        <RoomTitle>Send a message</RoomTitle>
        <div className="mt-6">
          <ContactForm />
        </div>
      </Room>
    </>
  );
}

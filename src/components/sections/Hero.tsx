import Link from "next/link";
import { MagneticX } from "@/components/grid/MagneticX";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 px-6 pt-20 pb-28 md:pt-28 md:pb-36">
      <MagneticX size={90} driftSeed={0} className="left-[8%] top-[18%] hidden sm:block" label="INSPECT" />
      <MagneticX size={56} driftSeed={1} className="right-[12%] top-[30%] hidden sm:block" label="GRX" />
      <MagneticX size={70} driftSeed={2} className="right-[22%] bottom-[12%] hidden md:block" label="WORK" />

      <div className="relative mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-orange">
          Creative Design &amp; Advert — Addis Ababa // Nekemte
        </p>

        <h1 className="mt-6 font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
          WE BUILD
          <br />
          BRANDS IN <span className="text-orange">LIGHT</span>,
          <br />
          INK &amp; SPACE.
        </h1>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-secondary md:text-lg">
          From the first sketch to the final installation — branding, lightboxes &amp; signage,
          banners, interior architecture and custom apparel, designed and produced end to end.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/work"
            className="border border-orange bg-orange px-7 py-3 font-mono text-xs uppercase tracking-widest text-navy-deep transition hover:bg-transparent hover:text-orange"
          >
            View Our Work ↗
          </Link>
          <Link
            href="/contact"
            className="border border-white/20 px-7 py-3 font-mono text-xs uppercase tracking-widest transition hover:border-orange hover:text-orange"
          >
            Start a Project
          </Link>
        </div>

        <p className="mt-14 font-mono text-[11px] uppercase tracking-[0.25em] text-ink-secondary">
          Branding · Lightboxes &amp; Signage · Banners · Interiors · Apparel
        </p>
      </div>
    </section>
  );
}

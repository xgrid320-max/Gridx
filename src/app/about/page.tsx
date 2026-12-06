export const metadata = { title: "About — GridX Creatives" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-orange">About GridX</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
        A creative studio built to take ideas all the way to installation.
      </h1>

      <p className="mt-8 text-ink-secondary leading-relaxed">
        GridX Creatives is a design, advertising and production studio based in Addis Ababa and
        Nekemte. We don&apos;t just hand over a file — we design it, fabricate it and install it,
        whether that&apos;s a brand identity, an illuminated shop sign, a banner for an event, a
        full interior fit-out, or printed merchandise.
      </p>
      <p className="mt-5 text-ink-secondary leading-relaxed">
        That means one studio for the whole process: branding and graphic design, commercial
        lightboxes and signage, large-format banners and print, interior architecture, and custom
        apparel — produced in-house and installed on site.
      </p>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="border border-white/10 p-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-orange">Studio</p>
          <p className="mt-2 font-display text-lg font-bold">Addis Ababa</p>
          <p className="mt-1 text-sm text-ink-secondary">Kolfe / Efoyta Marketplace, Ashewameda</p>
        </div>
        <div className="border border-white/10 p-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-orange">Studio</p>
          <p className="mt-2 font-display text-lg font-bold">Nekemte</p>
          <p className="mt-1 text-sm text-ink-secondary">Welega</p>
        </div>
      </div>
    </div>
  );
}

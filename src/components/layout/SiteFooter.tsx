import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-navy-deep">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold">
            GRID<span className="text-orange">X</span>
          </p>
          <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-secondary">
            Creative design and advert.
            <br />
            From ideas. To impact.
          </p>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-orange">Locations</p>
          <p className="mt-3 text-sm text-ink-secondary">Addis Ababa — Kolfe / Efoyta Marketplace, Ashewameda</p>
          <p className="mt-2 text-sm text-ink-secondary">Nekemte, Welega</p>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-orange">Contact</p>
          <a href="tel:+251991666915" className="mt-3 block text-sm text-ink-secondary hover:text-white">
            +251 991 666 915
          </a>
          <a href="tel:+251947485789" className="mt-2 block text-sm text-ink-secondary hover:text-white">
            +251 947 485 789
          </a>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-orange">Explore</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-ink-secondary">
            <Link href="/work" className="hover:text-white">Our Work</Link>
            <Link href="/shop" className="hover:text-white">Shop</Link>
            <Link href="/contact" className="hover:text-white">Start a Project</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-4 text-center font-mono text-[10px] text-ink-secondary">
        © 2026 GridX Creatives — Design &amp; Advertising
      </div>
    </footer>
  );
}

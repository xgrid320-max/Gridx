import Link from "next/link";

export function CTABand() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 px-6 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-orange">Got a project?</p>
      <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-5xl">
        FROM IDEAS. <br /> TO IMPACT.
      </h2>
      <p className="mx-auto mt-5 max-w-md text-sm text-ink-secondary">
        Designing identities. Building spaces. Creating visibility. Producing things that make an
        impression.
      </p>
      <Link
        href="/contact"
        className="mt-8 inline-block border border-orange bg-orange px-8 py-3 font-mono text-xs uppercase tracking-widest text-navy-deep transition hover:bg-transparent hover:text-orange"
      >
        Start a Project ↗
      </Link>
    </section>
  );
}

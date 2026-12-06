"use client";

import { motion } from "framer-motion";

const SERVICES = [
  { code: "01", title: "Graphic Design & Branding", flow: "IDEAS → IDENTITY" },
  { code: "02", title: "Lightboxes & Signage", flow: "DESIGN → VISIBILITY" },
  { code: "03", title: "Banners & Large Format Print", flow: "MESSAGE → IMPACT" },
  { code: "04", title: "Interior Architecture", flow: "SPACE → EXPERIENCE" },
  { code: "05", title: "Apparel & Merchandise", flow: "DESIGN → WEARABLE" },
  { code: "06", title: "Creative Production", flow: "CONCEPT → CREATION" },
];

export function ServicesIndex() {
  return (
    <section className="border-b border-white/10 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-orange">What We Do</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Not just graphic design — a full creative &amp; production studio.
        </h2>

        <div className="mt-12 grid grid-cols-1 border border-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.code}
              className="group border-b border-r border-white/10 p-8 transition hover:bg-navy-elevated"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 + Math.floor(i / 3) * 0.08, ease: "easeOut" }}
            >
              <span className="font-mono text-xs text-orange">{s.code}</span>
              <h3 className="mt-4 font-display text-xl font-bold leading-tight">{s.title}</h3>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-ink-secondary transition group-hover:text-orange">
                {s.flow}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

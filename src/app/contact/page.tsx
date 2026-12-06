"use client";

import { useState } from "react";
import { submitContactMessage } from "@/lib/supabase/queries";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState("Lightboxes & Signage");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    await submitContactMessage({ name, phone, service_type: serviceType, message });
    setSubmitting(false);
    setSent(true);
  }

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-16 px-6 py-20 lg:grid-cols-2">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-orange">Start a Project</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight">Let&apos;s build something.</h1>
        <p className="mt-5 text-ink-secondary">
          Call, message us on WhatsApp, or send the form — we&apos;ll get back to you.
        </p>

        <div className="mt-10 space-y-4">
          <a href="tel:+251991666915" className="block border border-white/10 p-4 hover:border-orange">
            <p className="font-mono text-[10px] uppercase tracking-widest text-orange">Call</p>
            <p className="mt-1 font-display text-lg">+251 991 666 915</p>
          </a>
          <a
            href="https://wa.me/251991666915"
            target="_blank"
            rel="noreferrer"
            className="block border border-white/10 p-4 hover:border-orange"
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-orange">WhatsApp</p>
            <p className="mt-1 font-display text-lg">Message Us ↗</p>
          </a>
          <a href="tel:+251947485789" className="block border border-white/10 p-4 hover:border-orange">
            <p className="font-mono text-[10px] uppercase tracking-widest text-orange">Call (Alt)</p>
            <p className="mt-1 font-display text-lg">+251 947 485 789</p>
          </a>
        </div>
      </div>

      <div>
        {sent ? (
          <div className="border border-orange p-8 text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-orange">Message Sent</p>
            <p className="mt-3 text-ink-secondary">We&apos;ll reach out shortly — or message us on WhatsApp for a faster reply.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-secondary">Full Name</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} className="gx-input mt-2" />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-secondary">Phone</span>
              <input required value={phone} onChange={(e) => setPhone(e.target.value)} className="gx-input mt-2" placeholder="+2519..." />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-secondary">Service</span>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="gx-input mt-2"
              >
                <option>Graphic Design &amp; Branding</option>
                <option>Lightboxes &amp; Signage</option>
                <option>Banners &amp; Printing</option>
                <option>Interior Design</option>
                <option>Apparel &amp; Merch</option>
                <option>Something Else</option>
              </select>
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-secondary">Project Details</span>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="gx-input mt-2 min-h-[120px]"
              />
            </label>
            <button
              type="submit"
              disabled={submitting}
              className="w-full border border-orange bg-orange py-4 font-mono text-xs uppercase tracking-widest text-navy-deep transition hover:bg-transparent hover:text-orange disabled:opacity-50"
            >
              {submitting ? "Sending..." : "Send Message ↗"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

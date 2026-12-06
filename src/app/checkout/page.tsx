"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatETB } from "@/lib/format";
import { submitOrder } from "@/lib/supabase/queries";
import type { Branch, DeliveryMethod, PaymentMethod } from "@/lib/types";

const GRIDX_WHATSAPP = "251991666915";

export default function CheckoutPage() {
  const { items, totalEtb, clear } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [orderCode, setOrderCode] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [branch, setBranch] = useState<Branch>("addis_ababa");
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("delivery");
  const [cityArea, setCityArea] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash_on_delivery");
  const [paymentReference, setPaymentReference] = useState("");
  const [notes, setNotes] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const { orderCode: code } = await submitOrder({
      customer_name: name,
      phone,
      branch,
      city_area: cityArea,
      address,
      delivery_method: deliveryMethod,
      payment_method: paymentMethod,
      payment_reference: paymentReference || null,
      notes: notes || null,
      items,
      total_etb: totalEtb,
    });
    setOrderCode(code);
    setSubmitting(false);
    clear();
  }

  if (items.length === 0 && !orderCode) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <p className="font-mono text-sm text-ink-secondary">Your cart is empty.</p>
        <Link href="/shop" className="mt-6 inline-block font-mono text-xs uppercase tracking-widest text-orange">
          Browse the Shop ↗
        </Link>
      </div>
    );
  }

  if (orderCode) {
    const summary = items
      .map((i) => `${i.qty}x ${i.name} (${i.size}/${i.color})`)
      .join(", ");
    const waText = encodeURIComponent(
      `Hi GridX! My order ${orderCode} — ${summary} — Total ${formatETB(totalEtb)}. Name: ${name}, Phone: ${phone}.`
    );
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-orange">Order Placed</p>
        <h1 className="mt-3 font-display text-3xl font-bold">Order {orderCode}</h1>
        <p className="mt-4 text-ink-secondary">
          Confirm your order and payment with GridX on WhatsApp — they&apos;ll verify payment and confirm delivery.
        </p>
        <a
          href={`https://wa.me/${GRIDX_WHATSAPP}?text=${waText}`}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block border border-orange bg-orange px-8 py-3 font-mono text-xs uppercase tracking-widest text-navy-deep transition hover:bg-transparent hover:text-orange"
        >
          Confirm on WhatsApp ↗
        </a>
        <div className="mt-4">
          <Link href="/shop" className="font-mono text-xs uppercase tracking-widest text-ink-secondary hover:text-white">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-orange">Checkout</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight">Delivery Details</h1>

      <div className="mt-8 border border-white/10 p-5 font-mono text-xs">
        {items.map((item) => (
          <div key={`${item.product_id}-${item.size}-${item.color}`} className="flex justify-between py-1">
            <span>
              {item.qty}x {item.name} ({item.size}/{item.color})
            </span>
            <span>{formatETB(item.qty * item.price_etb)}</span>
          </div>
        ))}
        <div className="mt-2 flex justify-between border-t border-white/10 pt-2 text-sm">
          <span>Total</span>
          <span>{formatETB(totalEtb)}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-10 space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Field label="Full Name">
            <input required value={name} onChange={(e) => setName(e.target.value)} className="gx-input" />
          </Field>
          <Field label="Phone (+251...)">
            <input required value={phone} onChange={(e) => setPhone(e.target.value)} className="gx-input" placeholder="+2519..." />
          </Field>
        </div>

        <Field label="Branch">
          <div className="flex gap-2">
            {(["addis_ababa", "nekemte"] as Branch[]).map((b) => (
              <button
                type="button"
                key={b}
                onClick={() => setBranch(b)}
                className={`flex-1 border px-4 py-3 font-mono text-xs uppercase tracking-widest ${
                  branch === b ? "border-orange bg-orange text-navy-deep" : "border-white/15 hover:border-orange"
                }`}
              >
                {b === "addis_ababa" ? "Addis Ababa" : "Nekemte"}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Delivery Method">
          <div className="flex gap-2">
            {(["delivery", "pickup"] as DeliveryMethod[]).map((d) => (
              <button
                type="button"
                key={d}
                onClick={() => setDeliveryMethod(d)}
                className={`flex-1 border px-4 py-3 font-mono text-xs uppercase tracking-widest ${
                  deliveryMethod === d ? "border-orange bg-orange text-navy-deep" : "border-white/15 hover:border-orange"
                }`}
              >
                {d === "delivery" ? "Home Delivery" : "Pickup at Branch"}
              </button>
            ))}
          </div>
        </Field>

        {deliveryMethod === "delivery" && (
          <>
            <Field label="City / Area">
              <input
                required
                value={cityArea}
                onChange={(e) => setCityArea(e.target.value)}
                className="gx-input"
                placeholder="e.g. Kolfe, Ashewameda, Bole..."
              />
            </Field>
            <Field label="Full Address">
              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="gx-input min-h-[80px]"
              />
            </Field>
          </>
        )}

        <Field label="Payment Method">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {(
              [
                { value: "cash_on_delivery", label: "Cash on Delivery" },
                { value: "telebirr", label: "Telebirr" },
                { value: "cbe", label: "CBE Transfer" },
              ] as { value: PaymentMethod; label: string }[]
            ).map((p) => (
              <button
                type="button"
                key={p.value}
                onClick={() => setPaymentMethod(p.value)}
                className={`border px-4 py-3 font-mono text-xs uppercase tracking-widest ${
                  paymentMethod === p.value ? "border-orange bg-orange text-navy-deep" : "border-white/15 hover:border-orange"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </Field>

        {paymentMethod !== "cash_on_delivery" && (
          <Field label="Transaction Reference (or send screenshot on WhatsApp after)">
            <input value={paymentReference} onChange={(e) => setPaymentReference(e.target.value)} className="gx-input" />
          </Field>
        )}

        <Field label="Notes (optional)">
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="gx-input min-h-[60px]" />
        </Field>

        <button
          type="submit"
          disabled={submitting}
          className="w-full border border-orange bg-orange py-4 font-mono text-xs uppercase tracking-widest text-navy-deep transition hover:bg-transparent hover:text-orange disabled:opacity-50"
        >
          {submitting ? "Placing Order..." : "Place Order ↗"}
        </button>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-widest text-ink-secondary">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

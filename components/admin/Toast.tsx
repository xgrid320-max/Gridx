"use client";

import { useEffect, useState } from "react";

/** "✓ Saved …" confirmation after a save/delete; fades out and strips ?saved= from the URL. */
export default function Toast({ message }: { message: string }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete("saved");
    window.history.replaceState(null, "", url.toString());
    const t = setTimeout(() => setVisible(false), 3500);
    return () => clearTimeout(t);
  }, [message]);

  if (!visible) return null;

  return (
    <div
      role="status"
      className="fixed bottom-6 right-6 z-[70] flex items-center gap-3 border border-gx-orange bg-gx-navy-deep px-5 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
    >
      <span className="flex h-6 w-6 items-center justify-center bg-gx-orange text-sm font-bold text-gx-navy-deep">
        ✓
      </span>
      <span className="text-sm text-white">{message}</span>
      <button
        onClick={() => setVisible(false)}
        className="font-mono ml-2 text-xs text-gx-white/50 hover:text-white"
        aria-label="Dismiss"
      >
        ✕
      </button>
    </div>
  );
}

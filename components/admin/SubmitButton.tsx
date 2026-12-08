"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({
  children,
  pendingText = "Saving…",
  className,
}: {
  children: React.ReactNode;
  pendingText?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={
        className ??
        "font-mono border-2 border-gx-orange bg-gx-orange px-6 py-2.5 text-sm font-semibold uppercase tracking-wider text-gx-navy-deep transition hover:bg-transparent hover:text-gx-orange disabled:cursor-wait disabled:opacity-60"
      }
    >
      {pending ? pendingText : children}
    </button>
  );
}

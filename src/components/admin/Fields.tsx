import type { ReactNode } from "react";

export function Label({ children }: { children: ReactNode }) {
  return <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-ink-secondary">{children}</p>;
}

export function Field({
  label,
  name,
  defaultValue,
  required,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  required?: boolean;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue ?? ""}
        required={required}
        placeholder={placeholder}
        className="gx-input"
      />
    </div>
  );
}

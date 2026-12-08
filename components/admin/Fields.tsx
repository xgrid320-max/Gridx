const INPUT =
  "w-full border border-white/15 bg-gx-navy px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-gx-white/30 focus:border-gx-orange focus:bg-gx-navy-deep";

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono mb-1.5 block text-[11px] uppercase tracking-wider text-gx-white/55">
      {children}
    </span>
  );
}

/** A titled group of fields inside a form, laid out on a 2-column grid. */
export function FormSection({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="border border-white/10 bg-white/[0.02]">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-baseline justify-between gap-3 border-b border-white/10 px-4 py-2.5">
        <span className="font-display text-sm uppercase tracking-wide text-white">{title}</span>
        {hint && <span className="text-[11px] text-gx-white/40">{hint}</span>}
      </div>
      <div className="grid gap-4 p-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function Field({
  label,
  name,
  defaultValue,
  type = "text",
  required,
  placeholder,
  wide,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  type?: string;
  required?: boolean;
  placeholder?: string;
  wide?: boolean;
}) {
  return (
    <label className={`block text-sm ${wide ? "sm:col-span-2" : ""}`}>
      <Label>
        {label}
        {required && <span className="text-gx-orange"> *</span>}
      </Label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className={INPUT}
      />
    </label>
  );
}

export function TextArea({
  label,
  name,
  defaultValue,
  required,
  rows = 4,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  rows?: number;
}) {
  return (
    <label className="block text-sm sm:col-span-2">
      <Label>{label}</Label>
      <textarea
        name={name}
        required={required}
        rows={rows}
        defaultValue={defaultValue}
        className={`${INPUT} resize-y leading-relaxed`}
      />
    </label>
  );
}

export function FileField({
  label,
  name,
  accept,
  multiple,
  hint,
}: {
  label: string;
  name: string;
  accept: string;
  multiple?: boolean;
  hint?: string;
}) {
  return (
    <label className="block text-sm">
      <Label>{label}</Label>
      <input
        name={name}
        type="file"
        accept={accept}
        multiple={multiple}
        className="w-full cursor-pointer border border-dashed border-white/25 bg-gx-navy px-3 py-2.5 text-xs text-gx-white/70 transition hover:border-gx-orange file:mr-3 file:cursor-pointer file:border-0 file:bg-gx-orange file:px-3 file:py-1.5 file:font-mono file:text-[11px] file:font-semibold file:uppercase file:tracking-wider file:text-gx-navy-deep"
      />
      {hint && <span className="mt-1.5 block text-[11px] text-gx-white/40">{hint}</span>}
    </label>
  );
}

export function Checkbox({
  label,
  name,
  defaultChecked,
  hint,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
  hint?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 border border-white/10 bg-gx-navy px-3 py-2.5 transition hover:border-white/25">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="mt-0.5 h-4 w-4 accent-[#f0791f]"
      />
      <span>
        <span className="block text-sm text-white">{label}</span>
        {hint && <span className="mt-0.5 block text-[11px] text-gx-white/45">{hint}</span>}
      </span>
    </label>
  );
}

/** Shows the current image in edit mode so staff see what they're replacing. */
export function CurrentImage({ src, label }: { src?: string | null; label: string }) {
  if (!src || !/^(https?:\/\/|\/)/.test(src)) return null;
  return (
    <div className="sm:col-span-2">
      <span className="font-mono mb-1.5 block text-[11px] uppercase tracking-wider text-gx-white/55">
        {label}
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of arbitrary uploaded URLs */}
      <img src={src} alt="" className="h-32 w-auto border border-white/15 object-cover" />
    </div>
  );
}

export function Field({
  label,
  name,
  defaultValue,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-xs font-medium text-gx-white/50">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm outline-none focus:border-gx-orange"
      />
    </label>
  );
}

export function TextArea({
  label,
  name,
  defaultValue,
  required,
  rows = 3,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  rows?: number;
}) {
  return (
    <label className="block text-sm sm:col-span-2">
      <span className="mb-1 block text-xs font-medium text-gx-white/50">{label}</span>
      <textarea
        name={name}
        required={required}
        rows={rows}
        defaultValue={defaultValue}
        className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm outline-none focus:border-gx-orange"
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
      <span className="mb-1 block text-xs font-medium text-gx-white/50">{label}</span>
      <input
        name={name}
        type="file"
        accept={accept}
        multiple={multiple}
        className="w-full rounded-lg border border-dashed border-white/20 bg-white/5 px-3 py-2 text-xs text-gx-white/70 file:mr-3 file:rounded-full file:border-0 file:bg-gx-orange file:px-3 file:py-1 file:text-xs file:font-semibold file:text-gx-navy-deep"
      />
      {hint && <span className="mt-1 block text-[11px] text-gx-white/35">{hint}</span>}
    </label>
  );
}

export function Checkbox({
  label,
  name,
  defaultChecked,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-gx-white/70">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="h-4 w-4 rounded border-white/20 bg-white/5 accent-[#f0791f]"
      />
      {label}
    </label>
  );
}

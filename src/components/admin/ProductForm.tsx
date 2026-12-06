import { saveProductAction } from "@/app/admin/actions";
import type { Product } from "@/lib/types";
import { Field, Label } from "./Fields";

export function ProductForm({ product }: { product?: Product }) {
  return (
    <form action={saveProductAction} className="space-y-3 border border-white/10 p-5">
      {product && <input type="hidden" name="id" value={product.id} />}
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Slug" name="slug" defaultValue={product?.slug} required placeholder="gridx-graphic-tee" />
        <Field label="Name" name="name" defaultValue={product?.name} required />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Category" name="category" defaultValue={product?.category} placeholder="t-shirts" />
        <Field label="Price (ETB)" name="price_etb" type="number" defaultValue={product?.price_etb ?? 0} required />
      </div>
      <div>
        <Label>Main photo</Label>
        <input type="file" name="imageFile" accept="image/*" className="gx-input" />
        <p className="mt-1 font-mono text-[10px] text-ink-secondary">
          Uploading adds a new photo to the front of the list below rather than replacing it — delete a line below
          to remove an old photo.
        </p>
      </div>
      <div>
        <Label>All photo URLs — one per line</Label>
        <textarea name="images" defaultValue={product?.images?.join("\n")} rows={3} className="gx-input" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Sizes (comma-separated)" name="sizes" defaultValue={product?.sizes?.join(", ")} placeholder="S, M, L, XL" />
        <Field label="Colors (comma-separated)" name="colors" defaultValue={product?.colors?.join(", ")} placeholder="Black, Navy" />
      </div>
      <div>
        <Label>Description</Label>
        <textarea name="description" defaultValue={product?.description} rows={3} required className="gx-input" />
      </div>
      <div className="flex flex-wrap gap-6 pt-1">
        <label className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
          <input type="checkbox" name="in_stock" defaultChecked={product?.in_stock ?? true} />
          In stock
        </label>
        <label className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
          <input type="checkbox" name="featured" defaultChecked={product?.featured} />
          Featured
        </label>
      </div>
      <button
        type="submit"
        className="border border-orange bg-orange px-5 py-2 font-mono text-xs uppercase tracking-widest text-navy-deep transition hover:bg-transparent hover:text-orange"
      >
        {product ? "Save Changes" : "Add Product"}
      </button>
    </form>
  );
}

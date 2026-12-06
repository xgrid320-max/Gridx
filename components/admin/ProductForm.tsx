import { saveProduct, deleteProduct } from "@/app/admin/actions";
import { Field, TextArea, Checkbox, FileField } from "./Fields";
import ConfirmSubmitButton from "./ConfirmSubmitButton";
import type { Product } from "@/lib/supabase/types";

export default function ProductForm({ product }: { product?: Product }) {
  return (
    <div className="space-y-3">
      <form action={saveProduct} className="grid gap-3 sm:grid-cols-2" encType="multipart/form-data">
        {product && <input type="hidden" name="id" value={product.id} />}
        <Field label="Name" name="name" defaultValue={product?.name} required />
        <Field label="Slug (optional, auto from name)" name="slug" defaultValue={product?.slug} />
        <Field label="Category" name="category" defaultValue={product?.category} required />
        <Field label="Price (ETB)" name="price_etb" type="number" defaultValue={product?.price_etb} required />
        <Field
          label="Image URLs (comma separated, or upload below)"
          name="images"
          defaultValue={product?.images?.join(", ")}
        />
        <FileField
          label="Upload product images"
          name="image_files"
          accept="image/*"
          multiple
          hint="Added on top of the URLs above."
        />
        <Field label="Sizes (comma separated)" name="sizes" defaultValue={product?.sizes?.join(", ")} />
        <Field label="Colors (comma separated)" name="colors" defaultValue={product?.colors?.join(", ")} />
        <TextArea label="Description" name="description" defaultValue={product?.description} />
        <div className="flex items-center gap-5 sm:col-span-2">
          <Checkbox label="In stock" name="in_stock" defaultChecked={product?.in_stock ?? true} />
          <Checkbox label="Featured" name="featured" defaultChecked={product?.featured} />
        </div>
        <button
          type="submit"
          className="w-fit rounded-full bg-gx-orange px-5 py-2 text-sm font-semibold text-gx-navy-deep hover:brightness-110 sm:col-span-2"
        >
          {product ? "Save changes" : "Add product"}
        </button>
      </form>
      {product && (
        <form action={deleteProduct}>
          <input type="hidden" name="id" value={product.id} />
          <ConfirmSubmitButton
            confirmMessage={`Delete "${product.name}"? This can't be undone.`}
            className="rounded-full border border-red-400/40 px-5 py-2 text-sm text-red-300 hover:bg-red-400/10"
          >
            Delete product
          </ConfirmSubmitButton>
        </form>
      )}
    </div>
  );
}

import { saveProduct, deleteProduct } from "@/app/admin/actions";
import { Field, TextArea, Checkbox, FormSection, CurrentImage } from "./Fields";
import SubmitButton from "./SubmitButton";
import UploadField from "./UploadField";
import { DeleteForm } from "./ProjectForm";
import type { Product } from "@/lib/supabase/types";

export default function ProductForm({ product }: { product?: Product }) {
  return (
    <div className="space-y-6">
      <form action={saveProduct} className="space-y-5">
        {product && <input type="hidden" name="id" value={product.id} />}

        <FormSection title="Basics">
          <Field label="Name" name="name" defaultValue={product?.name} required wide />
          <Field
            label="Category"
            name="category"
            defaultValue={product?.category}
            placeholder="e.g. t-shirts"
            required
          />
          <Field label="Price (ETB)" name="price_etb" type="number" defaultValue={product?.price_etb} required />
          <TextArea label="Description" name="description" defaultValue={product?.description} />
        </FormSection>

        <FormSection title="Photos" hint="Upload files or paste links">
          <CurrentImage src={product?.images?.[0]} label="Current main photo" />
          <UploadField
            label="Upload photos"
            name="images_uploaded"
            accept="image/*"
            folder="products"
            multiple
            hint="The first uploaded photo becomes the main one."
          />
          <Field
            label="…or photo links (comma separated)"
            name="images"
            defaultValue={product?.images?.join(", ")}
          />
        </FormSection>

        <FormSection title="Options" hint="Optional — comma separated">
          <Field label="Sizes" name="sizes" defaultValue={product?.sizes?.join(", ")} placeholder="S, M, L, XL" />
          <Field label="Colors" name="colors" defaultValue={product?.colors?.join(", ")} placeholder="Black, White" />
        </FormSection>

        <FormSection title="Availability">
          <Checkbox
            label="In stock"
            name="in_stock"
            defaultChecked={product?.in_stock ?? true}
            hint="Untick to show “Out of stock”."
          />
          <Checkbox
            label="Featured"
            name="featured"
            defaultChecked={product?.featured}
            hint="Shown first in the Shop."
          />
          <Field label="Web address (optional)" name="slug" defaultValue={product?.slug} placeholder="auto from name" wide />
        </FormSection>

        <SubmitButton>{product ? "Save changes" : "Add product"}</SubmitButton>
      </form>

      {product && <DeleteForm action={deleteProduct} id={product.id} name={product.name} noun="product" />}
    </div>
  );
}

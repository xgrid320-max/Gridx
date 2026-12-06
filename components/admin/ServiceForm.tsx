import { saveService, deleteService } from "@/app/admin/actions";
import { Field, TextArea, FileField } from "./Fields";
import ConfirmSubmitButton from "./ConfirmSubmitButton";
import type { Service } from "@/lib/supabase/types";

export default function ServiceForm({ service }: { service?: Service }) {
  return (
    <div className="space-y-3">
      <form action={saveService} className="grid gap-3 sm:grid-cols-2" encType="multipart/form-data">
        {service && <input type="hidden" name="id" value={service.id} />}
        <Field label="Title" name="title" defaultValue={service?.title} required />
        <Field label="Slug (optional, auto from title)" name="slug" defaultValue={service?.slug} />
        <Field label="Sort order" name="sort_order" type="number" defaultValue={service?.sort_order ?? 0} />
        <Field label="Image URL (or upload below)" name="image_url" defaultValue={service?.image_url} />
        <FileField
          label="Upload image"
          name="image_file"
          accept="image/*"
          hint="Replaces the URL above if chosen."
        />
        <TextArea label="Description" name="description" defaultValue={service?.description} />
        <button
          type="submit"
          className="w-fit rounded-full bg-gx-orange px-5 py-2 text-sm font-semibold text-gx-navy-deep hover:brightness-110 sm:col-span-2"
        >
          {service ? "Save changes" : "Add service"}
        </button>
      </form>
      {service && (
        <form action={deleteService}>
          <input type="hidden" name="id" value={service.id} />
          <ConfirmSubmitButton
            confirmMessage={`Delete "${service.title}"? This can't be undone.`}
            className="rounded-full border border-red-400/40 px-5 py-2 text-sm text-red-300 hover:bg-red-400/10"
          >
            Delete service
          </ConfirmSubmitButton>
        </form>
      )}
    </div>
  );
}

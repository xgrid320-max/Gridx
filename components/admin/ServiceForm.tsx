import { saveService, deleteService } from "@/app/admin/actions";
import { Field, TextArea, FormSection, CurrentImage } from "./Fields";
import SubmitButton from "./SubmitButton";
import UploadField from "./UploadField";
import { DeleteForm } from "./ProjectForm";
import type { Service } from "@/lib/supabase/types";

export default function ServiceForm({ service }: { service?: Service }) {
  return (
    <div className="space-y-6">
      <form action={saveService} className="space-y-5">
        {service && <input type="hidden" name="id" value={service.id} />}

        <FormSection title="Basics">
          <Field label="Title" name="title" defaultValue={service?.title} required wide />
          <Field
            label="Sort order"
            name="sort_order"
            type="number"
            defaultValue={service?.sort_order ?? 0}
          />
          <Field label="Web address (optional)" name="slug" defaultValue={service?.slug} placeholder="auto from title" />
          <TextArea label="Description" name="description" defaultValue={service?.description} />
        </FormSection>

        <FormSection title="Photo" hint="Upload a file or paste a link">
          <CurrentImage src={service?.image_url} label="Current photo" />
          <UploadField
            label="Upload photo"
            name="image_uploaded"
            accept="image/*"
            folder="services"
            hint="Replaces the link."
          />
          <Field label="…or photo link" name="image_url" defaultValue={service?.image_url} />
        </FormSection>

        <SubmitButton>{service ? "Save changes" : "Add service"}</SubmitButton>
      </form>

      {service && <DeleteForm action={deleteService} id={service.id} name={service.title} noun="service" />}
    </div>
  );
}

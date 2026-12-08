import { saveProject, deleteProject } from "@/app/admin/actions";
import { Field, TextArea, Checkbox, FormSection, CurrentImage } from "./Fields";
import ConfirmSubmitButton from "./ConfirmSubmitButton";
import SubmitButton from "./SubmitButton";
import UploadField from "./UploadField";
import type { Project } from "@/lib/supabase/types";

export default function ProjectForm({ project }: { project?: Project }) {
  return (
    <div className="space-y-6">
      <form action={saveProject} className="space-y-5">
        {project && <input type="hidden" name="id" value={project.id} />}

        <FormSection title="Basics">
          <Field label="Title" name="title" defaultValue={project?.title} required wide />
          <Field
            label="Category"
            name="category"
            defaultValue={project?.category}
            placeholder="e.g. interior design"
            required
          />
          <Field label="Location" name="location" defaultValue={project?.location} placeholder="e.g. Addis Ababa" />
          <Field label="Year" name="year" type="number" defaultValue={project?.year} />
          <Field label="Sort order" name="sort_order" type="number" defaultValue={project?.sort_order ?? 0} />
          <TextArea label="Description" name="description" defaultValue={project?.description} />
        </FormSection>

        <FormSection title="Cover & gallery" hint="Upload a file or paste a link">
          <CurrentImage src={project?.cover_image_url} label="Current cover" />
          <UploadField
            label="Upload cover image"
            name="cover_image_uploaded"
            accept="image/*"
            folder="projects"
            hint="Replaces the cover link."
          />
          <Field label="…or cover image link" name="cover_image_url" defaultValue={project?.cover_image_url} />
          <UploadField
            label="Upload gallery images"
            name="gallery_uploaded"
            accept="image/*"
            folder="projects"
            multiple
            hint="Added to the gallery links."
          />
          <Field
            label="…or gallery links (comma separated)"
            name="gallery"
            defaultValue={project?.gallery?.join(", ")}
          />
        </FormSection>

        <FormSection title="Before / after" hint="Optional — shows a drag-to-compare slider">
          <UploadField label="Upload “before” photo" name="before_image_uploaded" accept="image/*" folder="projects" />
          <UploadField label="Upload “after” photo" name="after_image_uploaded" accept="image/*" folder="projects" />
          <Field label="…or before image link" name="before_image_url" defaultValue={project?.before_image_url ?? ""} />
          <Field label="…or after image link" name="after_image_url" defaultValue={project?.after_image_url ?? ""} />
          <Checkbox
            label="Show as before / after"
            name="is_lightbox"
            defaultChecked={project?.is_lightbox}
            hint="Needs both images above."
          />
        </FormSection>

        <FormSection title="Video" hint="Optional">
          <UploadField
            label="Upload video"
            name="video_uploaded"
            accept="video/*"
            folder="projects"
            hint="Replaces the video link. Up to 50MB."
          />
          <Field label="…or video link" name="video_url" defaultValue={project?.video_url ?? ""} />
        </FormSection>

        <FormSection title="Visibility">
          <Checkbox
            label="Featured"
            name="featured"
            defaultChecked={project?.featured}
            hint="Highlight this project."
          />
          <Field label="Web address (optional)" name="slug" defaultValue={project?.slug} placeholder="auto from title" />
        </FormSection>

        <SubmitButton>{project ? "Save changes" : "Add project"}</SubmitButton>
      </form>

      {project && <DeleteForm action={deleteProject} id={project.id} name={project.title} noun="project" />}
    </div>
  );
}

export function DeleteForm({
  action,
  id,
  name,
  noun,
}: {
  action: (formData: FormData) => Promise<void>;
  id: string;
  name: string;
  noun: string;
}) {
  return (
    <form action={action} className="flex items-center justify-between gap-4 border border-red-400/25 bg-red-400/5 px-4 py-3">
      <input type="hidden" name="id" value={id} />
      <span className="text-xs text-red-200/70">Permanently remove this {noun} from the site.</span>
      <ConfirmSubmitButton
        confirmMessage={`Delete "${name}"? This can't be undone.`}
        className="font-mono shrink-0 border border-red-400/50 px-4 py-2 text-xs uppercase tracking-wider text-red-300 transition hover:bg-red-400/15"
      >
        Delete {noun}
      </ConfirmSubmitButton>
    </form>
  );
}

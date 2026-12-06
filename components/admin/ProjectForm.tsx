import { saveProject, deleteProject } from "@/app/admin/actions";
import { Field, TextArea, Checkbox, FileField } from "./Fields";
import ConfirmSubmitButton from "./ConfirmSubmitButton";
import type { Project } from "@/lib/supabase/types";

export default function ProjectForm({ project }: { project?: Project }) {
  return (
    <div className="space-y-3">
      <form action={saveProject} className="grid gap-3 sm:grid-cols-2" encType="multipart/form-data">
        {project && <input type="hidden" name="id" value={project.id} />}
        <Field label="Title" name="title" defaultValue={project?.title} required />
        <Field label="Slug (optional, auto from title)" name="slug" defaultValue={project?.slug} />
        <Field label="Category" name="category" defaultValue={project?.category} required />
        <Field label="Location" name="location" defaultValue={project?.location} />
        <Field label="Year" name="year" type="number" defaultValue={project?.year} />
        <Field label="Sort order" name="sort_order" type="number" defaultValue={project?.sort_order ?? 0} />
        <Field
          label="Cover image URL (or upload below)"
          name="cover_image_url"
          defaultValue={project?.cover_image_url}
        />
        <FileField
          label="Upload cover image"
          name="cover_image_file"
          accept="image/*"
          hint="Replaces the URL above if chosen."
        />
        <Field
          label="Gallery image URLs (comma separated)"
          name="gallery"
          defaultValue={project?.gallery?.join(", ")}
        />
        <FileField
          label="Upload gallery images"
          name="gallery_files"
          accept="image/*"
          multiple
          hint="Added on top of the URLs above."
        />
        <Field label="Before image URL (optional)" name="before_image_url" defaultValue={project?.before_image_url ?? ""} />
        <Field label="After image URL (optional)" name="after_image_url" defaultValue={project?.after_image_url ?? ""} />
        <Field label="Video URL (optional, or upload below)" name="video_url" defaultValue={project?.video_url ?? ""} />
        <FileField
          label="Upload video"
          name="video_file"
          accept="video/*"
          hint="Replaces the URL above if chosen."
        />
        <TextArea label="Description" name="description" defaultValue={project?.description} />
        <div className="flex items-center gap-5 sm:col-span-2">
          <Checkbox label="Is lightbox / before-after" name="is_lightbox" defaultChecked={project?.is_lightbox} />
          <Checkbox label="Featured" name="featured" defaultChecked={project?.featured} />
        </div>
        <button
          type="submit"
          className="w-fit rounded-full bg-gx-orange px-5 py-2 text-sm font-semibold text-gx-navy-deep hover:brightness-110 sm:col-span-2"
        >
          {project ? "Save changes" : "Add project"}
        </button>
      </form>
      {project && (
        <form action={deleteProject}>
          <input type="hidden" name="id" value={project.id} />
          <ConfirmSubmitButton
            confirmMessage={`Delete "${project.title}"? This can't be undone.`}
            className="rounded-full border border-red-400/40 px-5 py-2 text-sm text-red-300 hover:bg-red-400/10"
          >
            Delete project
          </ConfirmSubmitButton>
        </form>
      )}
    </div>
  );
}

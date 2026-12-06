import { saveProjectAction } from "@/app/admin/actions";
import type { Project } from "@/lib/types";
import { Field, Label } from "./Fields";

const CATEGORIES: Project["category"][] = ["lightboxes", "signage", "interiors", "banners", "branding", "apparel"];

export function ProjectForm({ project }: { project?: Project }) {
  return (
    <form action={saveProjectAction} className="space-y-3 border border-white/10 p-5">
      {project && <input type="hidden" name="id" value={project.id} />}
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Slug" name="slug" defaultValue={project?.slug} required placeholder="illuminated-shopfront" />
        <Field label="Title" name="title" defaultValue={project?.title} required />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <Label>Category</Label>
          <select name="category" defaultValue={project?.category ?? "branding"} className="gx-input">
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <Field label="Location" name="location" defaultValue={project?.location} placeholder="Addis Ababa" />
        <Field label="Year" name="year" type="number" defaultValue={project?.year ?? new Date().getFullYear()} />
      </div>
      <div>
        <Label>Cover photo</Label>
        <input type="file" name="coverImageFile" accept="image/*" className="gx-input" />
        <p className="mt-1 font-mono text-[10px] text-ink-secondary">
          Upload a file, or paste a URL below instead. A file upload always wins; leave the URL field as-is to keep
          the current photo.
        </p>
        <input
          type="text"
          name="cover_image_url"
          defaultValue={project?.cover_image_url}
          placeholder="placeholder://Label or https://..."
          className="gx-input mt-2"
        />
      </div>
      <div>
        <Label>Gallery — one photo URL per line, optional</Label>
        <textarea name="gallery" defaultValue={project?.gallery?.join("\n")} rows={3} className="gx-input" />
      </div>
      <div>
        <Label>Description</Label>
        <textarea name="description" defaultValue={project?.description} rows={3} required className="gx-input" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field
          label="Before photo URL (optional — adds a before/after slider)"
          name="before_image_url"
          defaultValue={project?.before_image_url ?? ""}
        />
        <Field label="After photo URL (optional)" name="after_image_url" defaultValue={project?.after_image_url ?? ""} />
      </div>
      <div className="flex flex-wrap gap-6 pt-1">
        <label className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
          <input type="checkbox" name="is_lightbox" defaultChecked={project?.is_lightbox} />
          Is a lightbox (adds day/night toggle)
        </label>
        <label className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
          <input type="checkbox" name="featured" defaultChecked={project?.featured} />
          Featured on homepage
        </label>
      </div>
      <Field label="Sort order (lower shows first)" name="sort_order" type="number" defaultValue={project?.sort_order ?? 0} />
      <button
        type="submit"
        className="border border-orange bg-orange px-5 py-2 font-mono text-xs uppercase tracking-widest text-navy-deep transition hover:bg-transparent hover:text-orange"
      >
        {project ? "Save Changes" : "Add Project"}
      </button>
    </form>
  );
}

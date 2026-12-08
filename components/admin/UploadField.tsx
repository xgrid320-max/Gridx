"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { getUploadTargets } from "@/app/admin/actions";

type Status = { kind: "idle" | "uploading" | "done" | "error"; text?: string };

/**
 * Uploads chosen files straight from the browser to Supabase Storage (via signed links),
 * then submits only the resulting URLs in hidden inputs named `name`.
 */
export default function UploadField({
  label,
  name,
  accept,
  folder,
  multiple,
  hint,
}: {
  label: string;
  name: string;
  accept: string;
  folder: "projects" | "products" | "services";
  multiple?: boolean;
  hint?: string;
}) {
  const [urls, setUrls] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const isImage = accept.startsWith("image");

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const files = Array.from(input.files ?? []);
    if (files.length === 0) return;

    // block form submission until the upload finishes
    input.setCustomValidity("Please wait — the upload is still in progress.");
    setStatus({ kind: "uploading", text: `Uploading 0 / ${files.length}…` });

    try {
      const targets = await getUploadTargets(
        folder,
        files.map((f) => ({ name: f.name }))
      );
      let finished = 0;
      const uploaded = await Promise.all(
        files.map(async (file, i) => {
          const target = targets[i];
          const { error } = await supabase.storage
            .from("media")
            .uploadToSignedUrl(target.path, target.token, file, {
              contentType: file.type || undefined,
            });
          if (error) throw new Error(`${file.name}: ${error.message}`);
          finished += 1;
          setStatus({ kind: "uploading", text: `Uploading ${finished} / ${files.length}…` });
          return target.publicUrl;
        })
      );
      setUrls((prev) => (multiple ? [...prev, ...uploaded] : uploaded));
      setStatus({
        kind: "done",
        text: `✓ Uploaded ${uploaded.length} file${uploaded.length === 1 ? "" : "s"} — press Save to keep ${
          uploaded.length === 1 ? "it" : "them"
        }`,
      });
    } catch (err) {
      setStatus({
        kind: "error",
        text: `Upload failed — ${err instanceof Error ? err.message : "please try again"}`,
      });
    } finally {
      input.setCustomValidity("");
      input.value = "";
    }
  }

  const statusColor =
    status.kind === "error"
      ? "text-red-300"
      : status.kind === "done"
        ? "text-gx-orange"
        : "text-gx-white/60";

  return (
    <div className="block text-sm">
      <label>
        <span className="font-mono mb-1.5 block text-[11px] uppercase tracking-wider text-gx-white/55">
          {label}
        </span>
        {/* not disabled while uploading: disabled inputs skip validation, which would let Save through */}
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
          className="w-full cursor-pointer border border-dashed border-white/25 bg-gx-navy px-3 py-2.5 text-xs text-gx-white/70 transition hover:border-gx-orange file:mr-3 file:cursor-pointer file:border-0 file:bg-gx-orange file:px-3 file:py-1.5 file:font-mono file:text-[11px] file:font-semibold file:uppercase file:tracking-wider file:text-gx-navy-deep"
        />
      </label>

      {status.kind === "uploading" && (
        <div className="mt-2 h-1 overflow-hidden bg-white/10">
          <div className="h-full w-1/3 animate-pulse bg-gx-orange" />
        </div>
      )}
      {status.text ? (
        <p className={`font-mono mt-1.5 text-[11px] ${statusColor}`}>{status.text}</p>
      ) : (
        hint && <p className="mt-1.5 text-[11px] text-gx-white/40">{hint}</p>
      )}

      {urls.map((url) => (
        <input key={url} type="hidden" name={name} value={url} />
      ))}

      {urls.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {urls.map((url) => (
            <div key={url} className="relative border border-white/15">
              {isImage ? (
                // eslint-disable-next-line @next/next/no-img-element -- preview of a just-uploaded file
                <img src={url} alt="" className="h-16 w-16 object-cover" />
              ) : (
                <span className="font-mono block max-w-40 truncate px-2 py-1.5 text-[10px] text-gx-white/70">
                  {url.split("/").pop()}
                </span>
              )}
              <button
                type="button"
                onClick={() => setUrls((prev) => prev.filter((u) => u !== url))}
                className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center bg-red-500 text-[10px] text-white"
                aria-label="Remove upload"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

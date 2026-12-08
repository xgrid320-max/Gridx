import "server-only";
import { supabaseAdmin } from "./admin";

export const MEDIA_BUCKET = "media";

export type UploadTarget = { path: string; token: string; publicUrl: string };

/**
 * One signed upload link per file. The browser then uploads straight to Supabase Storage,
 * so large photos/videos never pass through our server (Next.js caps action bodies at 1MB
 * and Netlify caps function requests at ~6MB).
 */
export async function createUploadTargets(
  files: { name: string }[],
  folder: string
): Promise<UploadTarget[]> {
  return Promise.all(
    files.map(async (file) => {
      const ext =
        (file.name.split(".").pop() ?? "")
          .toLowerCase()
          .replace(/[^a-z0-9]/g, "")
          .slice(0, 8) || "bin";
      const path = `${folder}/${crypto.randomUUID()}.${ext}`;
      const { data, error } = await supabaseAdmin.storage.from(MEDIA_BUCKET).createSignedUploadUrl(path);
      if (error || !data) throw new Error(`Could not prepare upload: ${error?.message ?? "unknown error"}`);
      return {
        path: data.path,
        token: data.token,
        publicUrl: supabaseAdmin.storage.from(MEDIA_BUCKET).getPublicUrl(data.path).data.publicUrl,
      };
    })
  );
}

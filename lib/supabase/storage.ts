import "server-only";
import { supabaseAdmin } from "./admin";

const BUCKET = "media";

export async function uploadMediaFile(file: File | null, folder: string): Promise<string | null> {
  if (!file || file.size === 0) return null;
  const ext = file.name.includes(".") ? file.name.split(".").pop() : "bin";
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error } = await supabaseAdmin.storage.from(BUCKET).upload(path, buffer, {
    contentType: file.type || undefined,
    upsert: true,
  });
  if (error) throw new Error(`Upload failed: ${error.message}`);

  return supabaseAdmin.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

export async function uploadMediaFiles(files: File[], folder: string): Promise<string[]> {
  const urls: string[] = [];
  for (const file of files) {
    const url = await uploadMediaFile(file, folder);
    if (url) urls.push(url);
  }
  return urls;
}

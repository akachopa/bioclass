import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export type StoredFile = { url: string; key: string };

export async function saveLocalFile(file: File, folder = "uploads"): Promise<StoredFile> {
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = path.extname(file.name) || ".bin";
  const key = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
  const dest = path.join(process.cwd(), "public", key);
  await mkdir(path.dirname(dest), { recursive: true });
  await writeFile(dest, bytes);
  return { url: `/${key}`, key };
}

export async function storeUpload(file: File): Promise<StoredFile> {
  const provider = process.env.STORAGE_PROVIDER ?? "local";
  if (provider === "local") return saveLocalFile(file);
  // S3/R2/MinIO adapters can be added without changing callers.
  return saveLocalFile(file);
}

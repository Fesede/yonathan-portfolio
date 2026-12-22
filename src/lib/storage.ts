import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

export async function saveLocalUpload(file: File) {
  await mkdir(UPLOAD_DIR, { recursive: true });

  const ext = path.extname(file.name) || (file.type.startsWith('video/') ? '.mp4' : '.jpg');
  const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;
  const filePath = path.join(UPLOAD_DIR, safeName);

  const bytes = await file.arrayBuffer();
  await writeFile(filePath, Buffer.from(bytes));

  return {
    url: `/uploads/${safeName}`,
    mediaType: file.type.startsWith('video/') ? ('VIDEO' as const) : ('IMAGE' as const),
    filename: safeName,
  };
}
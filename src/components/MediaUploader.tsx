'use client';

import { useState } from 'react';
import Link from 'next/link';

type UploadResult = {
  url: string;
  mediaType: 'IMAGE' | 'VIDEO';
  filename: string;
};

type Props = {
  label: string;
  accept?: string;
  maxSizeMB?: number;
  onUploaded: (result: UploadResult) => void;
};

export default function MediaUploader({
  label,
  accept = 'video/*,image/*',
  maxSizeMB = 100,
  onUploaded,
}: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needsLogin, setNeedsLogin] = useState(false);
  const [uploadedName, setUploadedName] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    setError(null);
    setNeedsLogin(false);

    const maxBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxBytes) {
      setError(`File exceeds the ${maxSizeMB} MB limit.`);
      input.value = '';
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json().catch(() => ({}));

      if (res.status === 401) {
        setNeedsLogin(true);
        setError('Session expired. Sign in again to upload media.');
        return;
      }

      if (!res.ok) {
        setError(data.error ?? 'Upload failed.');
        return;
      }

      setUploadedName(file.name);
      onUploaded(data as UploadResult);
    } catch {
      setError('Network error while uploading file.');
    } finally {
      setUploading(false);
      input.value = '';
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-[#fff3e6]/90">
        {label}
      </label>

      <div className="flex items-center gap-3 rounded-lg border border-dashed border-[#fff3e6]/35 bg-[#fff3e6] p-3 text-[#381932]">
        <input
          type="file"
          accept={accept}
          onChange={handleFileChange}
          disabled={uploading}
          className="block w-full text-xs text-[#381932]/80 file:mr-3 file:rounded-md file:border-0 file:bg-[#381932] file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-[#fff3e6] hover:file:bg-[#381932]/90 disabled:opacity-50"
        />
      </div>

      {uploading && (
        <p className="text-xs text-[#fff3e6]/80">Uploading file...</p>
      )}
      {uploadedName && !uploading && (
        <p className="text-xs text-emerald-300">Uploaded: {uploadedName}</p>
      )}
      {error && <p className="text-xs text-rose-300">{error}</p>}
      {needsLogin && (
        <Link
          href="/admin/login"
          className="inline-block text-xs font-semibold text-[#fff3e6] underline"
        >
          Go to Admin Sign In →
        </Link>
      )}
    </div>
  );
}
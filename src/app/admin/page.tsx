'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import MediaUploader from '@/components/MediaUploader';

type Project = {
  id: string;
  title: string;
  category: 'VIDEO' | 'PHOTO' | 'RETOUCH';
  mediaType: 'IMAGE' | 'VIDEO';
  description: string;
  mediaUrl: string;
  posterUrl?: string | null;
  createdAt: string;
};

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  details: string;
  createdAt: string;
};

export default function AdminPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'VIDEO' | 'PHOTO' | 'RETOUCH'>('VIDEO');
  const [mediaType, setMediaType] = useState<'VIDEO' | 'IMAGE'>('VIDEO');
  const [description, setDescription] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadData = async () => {
    const [projRes, msgRes] = await Promise.all([
      fetch('/api/projects?limit=30'),
      fetch('/api/contact'),
    ]);

    if (projRes.ok) {
      const json = await projRes.json();
      setProjects(json.data ?? []);
    }
    if (msgRes.ok) {
      setMessages(await msgRes.json());
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaUrl.trim()) {
      setFeedback('Please upload a file or paste a media URL first.');
      return;
    }

    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          mediaType,
          description,
          mediaUrl,
          posterUrl: posterUrl || null,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        setFeedback(err.error ?? 'Failed to save project.');
        return;
      }

      setTitle('');
      setDescription('');
      setMediaUrl('');
      setPosterUrl('');
      setFeedback('Project added successfully!');
      await loadData();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <main className="min-h-screen bg-[#060911] px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-xs text-slate-400">
              Upload new videos/photos and view client inquiries.
            </p>
          </div>
          <Link
            href="/"
            className="rounded-lg border border-slate-700 bg-[#0d1424] px-4 py-2 text-xs font-medium hover:border-blue-500"
          >
            ← Back to Portfolio
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Upload & Create Form */}
          <form
            onSubmit={handleCreate}
            className="space-y-4 rounded-2xl border border-slate-800 bg-[#0d1424] p-6"
          >
            <h2 className="text-lg font-semibold">Add New Project</h2>

            <MediaUploader
              label="Upload Video or Photo"
              onUploaded={(res) => {
                setMediaUrl(res.url);
                setMediaType(res.mediaType);
              }}
            />

            <MediaUploader
              label="Upload Poster Thumbnail (Optional, for videos)"
              accept="image/*"
              onUploaded={(res) => setPosterUrl(res.url)}
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-slate-300">Title</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Project title"
                  className="w-full rounded-lg border border-slate-700 bg-[#060911] px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-300">Category</label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as 'VIDEO' | 'PHOTO' | 'RETOUCH')
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#060911] px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                >
                  <option value="VIDEO">VIDEO</option>
                  <option value="PHOTO">PHOTO</option>
                  <option value="RETOUCH">RETOUCH</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-slate-300">
                Media URL (auto-filled after upload, or paste a direct URL)
              </label>
              <input
                required
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder="/uploads/... or https://..."
                className="w-full rounded-lg border border-slate-700 bg-[#060911] px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-slate-300">
                Description
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tools used (Premiere Pro, DaVinci Resolve, Photoshop) and brief summary"
                className="w-full rounded-lg border border-slate-700 bg-[#060911] px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Publish Project'}
            </button>

            {feedback && (
              <p className="text-xs text-blue-400">{feedback}</p>
            )}
          </form>

          {/* Contact Messages */}
          <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#0d1424] p-6">
            <h2 className="text-lg font-semibold">
              Client Inquiries ({messages.length})
            </h2>
            {messages.length === 0 ? (
              <p className="text-sm text-slate-400">No messages yet.</p>
            ) : (
              <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-xl border border-slate-800 bg-[#060911] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-sm text-slate-100">{m.name}</strong>
                      <span className="text-[11px] text-slate-500">
                        {new Date(m.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs text-blue-400">{m.email}</p>
                    <p className="mt-2 text-xs text-slate-300">{m.details}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Existing Projects */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">
            Published Projects ({projects.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0d1424] p-4"
              >
                <div>
                  <span className="text-[11px] font-semibold text-blue-400">
                    {p.category} · {p.mediaType}
                  </span>
                  <h3 className="mt-1 font-medium">{p.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                    {p.description}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="mt-4 w-fit rounded-md border border-rose-900/60 bg-rose-950/40 px-3 py-1 text-xs text-rose-400 hover:bg-rose-900/50"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
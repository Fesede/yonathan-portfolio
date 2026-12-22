'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error ?? 'Invalid credentials.');
        return;
      }

      router.replace('/admin');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fff3e6] px-6 text-[#381932]">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-[#381932]/20 bg-[#381932] p-8 text-[#fff3e6] shadow-xl"
      >
        <div>
          <h1 className="text-xl font-bold">Admin Sign In</h1>
          <p className="mt-1 text-xs text-[#fff3e6]/75">
            Enter your admin password to manage Yonathan Zeleke’s portfolio.
          </p>
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-xs font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-[#fff3e6]/25 bg-[#fff3e6] px-3.5 py-2.5 text-sm text-[#381932] focus:outline-none"
          />
        </div>

        {error && <p className="text-xs text-rose-300">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#fff3e6] py-2.5 text-sm font-semibold text-[#381932] transition hover:bg-[#fff3e6]/90 disabled:opacity-50"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </main>
  );
}
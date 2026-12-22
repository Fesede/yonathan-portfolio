'use client';

import { useState } from 'react';
import PortfolioGrid, { ProjectItem } from './PortfolioGrid';
import VideoFeed from './VideoFeed';
import StageCarousel from './StageCarousel';

type Props = {
  initialProjects: ProjectItem[];
  initialCursor: string | null;
  initialHasMore: boolean;
};

const CATEGORIES = ['ALL', 'VIDEO', 'PHOTO', 'RETOUCH'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];
type ViewMode = 'STAGE' | 'FEED' | 'GRID';

export default function PortfolioView({
  initialProjects,
  initialCursor,
  initialHasMore,
}: Props) {
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [cursor, setCursor] = useState<string | null>(initialCursor);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [category, setCategory] = useState<CategoryFilter>('ALL');
  const [viewMode, setViewMode] = useState<ViewMode>('STAGE');
  const [loading, setLoading] = useState(false);

  const handleCategoryChange = async (nextCategory: CategoryFilter) => {
    setCategory(nextCategory);
    setLoading(true);

    try {
      const query = new URLSearchParams({ limit: '10' });
      if (nextCategory !== 'ALL') query.set('category', nextCategory);

      const res = await fetch(`/api/projects?${query.toString()}`, {
        cache: 'no-store',
      });
      const json = await res.json();

      if (res.ok) {
        setProjects(json.data ?? []);
        setCursor(json.nextCursor ?? null);
        setHasMore(Boolean(json.hasMore));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = async () => {
    if (!hasMore || !cursor || loading) return;
    setLoading(true);

    try {
      const query = new URLSearchParams({ limit: '10', cursor });
      if (category !== 'ALL') query.set('category', category);

      const res = await fetch(`/api/projects?${query.toString()}`, {
        cache: 'no-store',
      });
      const json = await res.json();

      if (res.ok) {
        setProjects((prev) => [...prev, ...(json.data ?? [])]);
        setCursor(json.nextCursor ?? null);
        setHasMore(Boolean(json.hasMore));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toolbar: Category Filter + View Mode Toggle */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? 'border-[#381932] bg-[#381932] text-[#fff3e6]'
                  : 'border-[#381932]/25 bg-[#fff3e6] text-[#381932]/80 hover:border-[#381932] hover:text-[#381932]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="inline-flex w-fit rounded-lg border border-[#381932]/25 bg-[#fff3e6] p-1">
          <button
            type="button"
            onClick={() => setViewMode('STAGE')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
              viewMode === 'STAGE'
                ? 'bg-[#381932] text-[#fff3e6]'
                : 'text-[#381932]/75 hover:text-[#381932]'
            }`}
          >
            Stage
          </button>
          <button
            type="button"
            onClick={() => setViewMode('FEED')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
              viewMode === 'FEED'
                ? 'bg-[#381932] text-[#fff3e6]'
                : 'text-[#381932]/75 hover:text-[#381932]'
            }`}
          >
            Reel Feed
          </button>
          <button
            type="button"
            onClick={() => setViewMode('GRID')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
              viewMode === 'GRID'
                ? 'bg-[#381932] text-[#fff3e6]'
                : 'text-[#381932]/75 hover:text-[#381932]'
            }`}
          >
            Grid View
          </button>
        </div>
      </div>

      {/* Empty State */}
      {projects.length === 0 && !loading ? (
        <div className="rounded-2xl border border-[#381932]/20 bg-[#381932] p-12 text-center text-[#fff3e6]/80">
          No projects found in this category yet.
        </div>
      ) : viewMode === 'STAGE' ? (
        <StageCarousel items={projects} />
      ) : viewMode === 'FEED' ? (
        <VideoFeed items={projects} />
      ) : (
        <PortfolioGrid projects={projects} />
      )}

      {/* Cursor Pagination Load More */}
      {hasMore && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={loading}
            className="rounded-lg border border-[#381932] bg-[#381932] px-6 py-2.5 text-sm font-medium text-[#fff3e6] transition hover:bg-[#381932]/90 disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Load More Projects'}
          </button>
        </div>
      )}
    </div>
  );
}
'use client';

import { useState } from 'react';

export type ProjectItem = {
  id: string;
  title: string;
  category: 'VIDEO' | 'PHOTO' | 'RETOUCH';
  description: string;
  mediaUrl: string;
  mediaType: 'IMAGE' | 'VIDEO';
  posterUrl?: string | null;
};

export default function PortfolioGrid({ projects }: { projects: ProjectItem[] }) {
  const [filter, setFilter] = useState<'ALL' | 'VIDEO' | 'PHOTO' | 'RETOUCH'>('ALL');
  const [active, setActive] = useState<ProjectItem | null>(null);

  const filtered =
    filter === 'ALL' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {(['ALL', 'VIDEO', 'PHOTO', 'RETOUCH'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1.5 rounded-full text-sm border transition ${
              filter === cat
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-[#0d1424] text-slate-400 border-slate-800 hover:border-blue-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.id}
            onClick={() => setActive(project)}
            className="group cursor-pointer bg-[#0d1424] border border-slate-800 rounded-xl overflow-hidden hover:border-blue-500 transition"
          >
            <div className="relative h-48 bg-slate-950 flex items-center justify-center overflow-hidden">
              {project.mediaType === 'VIDEO' ? (
                <>
                  {project.posterUrl ? (
                    <img
                      src={project.posterUrl}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <video
                      src={project.mediaUrl}
                      preload="metadata"
                      muted
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-blue-600/90 text-white flex items-center justify-center text-lg shadow-lg">
                      ▶
                    </span>
                  </div>
                </>
              ) : (
                <img
                  src={project.mediaUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              )}
            </div>

            <div className="p-4">
              <span className="text-xs font-semibold text-blue-400 uppercase">
                {project.category}
              </span>
              <h3 className="text-lg font-medium text-slate-100 mt-1">
                {project.title}
              </h3>
              <p className="text-sm text-slate-400 mt-1 line-clamp-2">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Modal Player */}
      {active && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#0d1424] border border-slate-800 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
              <h4 className="font-semibold text-slate-100">{active.title}</h4>
              <button
                onClick={() => setActive(null)}
                className="text-slate-400 hover:text-white text-xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="bg-black flex items-center justify-center max-h-[75vh]">
              {active.mediaType === 'VIDEO' ? (
                <video
                  src={active.mediaUrl}
                  poster={active.posterUrl ?? undefined}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[75vh]"
                />
              ) : (
                <img
                  src={active.mediaUrl}
                  alt={active.title}
                  className="max-h-[75vh] w-auto object-contain"
                />
              )}
            </div>

            <div className="p-4">
              <p className="text-sm text-slate-300">{active.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
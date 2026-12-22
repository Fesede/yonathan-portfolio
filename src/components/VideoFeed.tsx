'use client';

import { useEffect, useRef, useState } from 'react';

export type FeedItem = {
  id: string;
  title: string;
  category: 'VIDEO' | 'PHOTO' | 'RETOUCH';
  description: string;
  mediaUrl: string;
  mediaType: 'IMAGE' | 'VIDEO';
  posterUrl?: string | null;
};

export default function VideoFeed({ items }: { items: FeedItem[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-feed-id]'));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.feedId;
          if (!id) continue;

          const video = videoRefs.current[id];

          if (entry.isIntersecting && entry.intersectionRatio >= 0.7) {
            setActiveId(id);

            Object.entries(videoRefs.current).forEach(([otherId, el]) => {
              if (otherId !== id && el) {
                el.pause();
              }
            });

            if (video) {
              video.muted = muted;
              video.play().catch(() => {});
            }
          } else if (video) {
            video.pause();
          }
        }
      },
      {
        root,
        threshold: [0.7],
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [items, muted]);

  const togglePlay = (id: string) => {
    const video = videoRefs.current[id];
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <div
      ref={containerRef}
      className="h-[82vh] max-w-md mx-auto overflow-y-scroll snap-y snap-mandatory rounded-2xl border border-slate-800 bg-[#060911] scrollbar-none"
    >
      {items.map((item) => (
        <section
          key={item.id}
          data-feed-id={item.id}
          className="relative h-full w-full snap-start snap-always flex items-center justify-center bg-black"
        >
          {item.mediaType === 'VIDEO' ? (
            <video
              ref={(el) => {
                videoRefs.current[item.id] = el;
              }}
              src={item.mediaUrl}
              poster={item.posterUrl ?? undefined}
              loop
              playsInline
              muted={muted}
              preload="metadata"
              onClick={() => togglePlay(item.id)}
              className="h-full w-full object-cover cursor-pointer"
            />
          ) : (
            <img
              src={item.mediaUrl}
              alt={item.title}
              className="h-full w-full object-cover"
            />
          )}

          {item.mediaType === 'VIDEO' && (
            <button
              type="button"
              onClick={() => setMuted((prev) => !prev)}
              className="absolute top-4 right-4 z-10 rounded-full bg-black/65 border border-slate-700 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm hover:border-blue-500"
            >
              {muted ? '🔇 Unmute' : '🔊 Sound On'}
            </button>
          )}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-blue-400">
              {item.category}
            </span>
            <h3 className="text-base font-semibold text-white mt-0.5">
              {item.title}
            </h3>
            <p className="text-xs text-slate-300 mt-1 line-clamp-2">
              {item.description}
            </p>
            {activeId === item.id && item.mediaType === 'VIDEO' && (
              <span className="mt-2 inline-block text-[11px] text-slate-400">
                Tap video to pause/play
              </span>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
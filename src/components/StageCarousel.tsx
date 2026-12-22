'use client';

import { useEffect, useRef, useState } from 'react';
import type { ProjectItem } from './PortfolioGrid';

type Props = {
  items: ProjectItem[];
};

export default function StageCarousel({ items }: Props) {
  const [slots, setSlots] = useState<ProjectItem[]>(() => items.slice(0, 5));
  const [muted, setMuted] = useState(true);
  const [animating, setAnimating] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const motionRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const itemsSignature = items
    .slice(0, 5)
    .map((i) => i.id)
    .join('|');

  useEffect(() => {
    setSlots(items.slice(0, 5));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemsSignature]);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const video = videoRef.current;
    if (!stage || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 }
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, [slots[0]?.id]);

  if (slots.length === 0) return null;

  const canRotate = slots.length >= 2;
  const mainItem = slots[0];
  const sideItems = slots.slice(1);

  const runHorizontalSwap = (
    mutateSlots: (prev: ProjectItem[]) => ProjectItem[],
    direction: 'left-to-right' | 'right-to-left'
  ) => {
    if (!canRotate || animating) return;

    setAnimating(true);
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);

    const el = motionRef.current;
    const exitX = direction === 'left-to-right' ? '140px' : '-140px';
    const enterX = direction === 'left-to-right' ? '-140px' : '140px';

    const finishSwap = () => {
      setSlots((prev) => mutateSlots(prev));

      if (el && typeof el.animate === 'function') {
        const enterAnim = el.animate(
          [
            { transform: `translate3d(${enterX}, 0, 0) scale(0.96)`, opacity: 0.15 },
            { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
          ],
          { duration: 300, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
        enterAnim.onfinish = () => setAnimating(false);
        enterAnim.oncancel = () => setAnimating(false);
      } else {
        setAnimating(false);
      }

      lockTimerRef.current = setTimeout(() => setAnimating(false), 450);
    };

    if (el && typeof el.animate === 'function') {
      const exitAnim = el.animate(
        [
          { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
          { transform: `translate3d(${exitX}, 0, 0) scale(0.96)`, opacity: 0.15 },
        ],
        { duration: 200, easing: 'cubic-bezier(0.4, 0, 1, 1)' }
      );
      exitAnim.onfinish = finishSwap;
      exitAnim.oncancel = finishSwap;
      lockTimerRef.current = setTimeout(finishSwap, 320);
    } else {
      finishSwap();
    }
  };

  const stepHorizontal = (dir: 'prev' | 'next') => {
    runHorizontalSwap(
      (prev) => {
        if (prev.length < 2) return prev;
        return dir === 'prev'
          ? [prev[prev.length - 1], ...prev.slice(0, -1)]
          : [...prev.slice(1), prev[0]];
      },
      dir === 'prev' ? 'left-to-right' : 'right-to-left'
    );
  };

  const swapWithSide = (targetIndex: number, side: 'left' | 'right') => {
    runHorizontalSwap(
      (prev) => {
        if (targetIndex <= 0 || targetIndex >= prev.length) return prev;
        const next = [...prev];
        [next[0], next[targetIndex]] = [next[targetIndex], next[0]];
        return next;
      },
      side === 'left' ? 'left-to-right' : 'right-to-left'
    );
  };

  const leftItems = sideItems.filter((_, i) => i % 2 === 0);
  const rightItems = sideItems.filter((_, i) => i % 2 === 1);

  const renderThumb = (item: ProjectItem, slotIndex: number, side: 'left' | 'right') => (
    <button
      key={item.id}
      type="button"
      disabled={!canRotate}
      onClick={() => swapWithSide(slotIndex, side)}
      className="group relative aspect-[9/14] max-h-56 w-full overflow-hidden rounded-xl border-2 border-[#381932]/25 bg-[#381932] text-center transition hover:scale-[1.02] hover:border-[#381932] disabled:opacity-60"
    >
      {item.mediaType === 'VIDEO' ? (
        <video
          src={item.mediaUrl}
          poster={item.posterUrl ?? undefined}
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      ) : (
        <img src={item.mediaUrl} alt={item.title} className="h-full w-full object-cover" />
      )}

      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#381932]/85 p-3 text-[#fff3e6] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <h4 className="text-sm font-bold leading-tight">{item.title}</h4>
        <p className="mt-1 text-[10px] font-medium uppercase tracking-widest text-[#fff3e6]/80">
          {item.category}
        </p>
      </div>
    </button>
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#381932]/85">
        <span>
          Center Stage: <strong className="text-[#381932]">{mainItem.title}</strong>
          {!canRotate && ' (add at least 2 projects to cycle)'}
        </span>
        <div className="relative z-10 flex gap-2">
          <button
            type="button"
            disabled={!canRotate}
            onClick={() => stepHorizontal('prev')}
            className="cursor-pointer rounded-lg border border-[#381932]/30 bg-[#fff3e6] px-3 py-1 font-semibold text-[#381932] hover:bg-[#381932] hover:text-[#fff3e6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Left
          </button>
          <button
            type="button"
            disabled={!canRotate}
            onClick={() => stepHorizontal('next')}
            className="cursor-pointer rounded-lg border border-[#381932]/30 bg-[#fff3e6] px-3 py-1 font-semibold text-[#381932] hover:bg-[#381932] hover:text-[#fff3e6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Right →
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="grid grid-cols-1 items-center gap-4 rounded-2xl border border-[#381932]/20 bg-[#fff3e6] p-4 md:grid-cols-12"
      >
        <div className="grid grid-cols-2 gap-3 md:col-span-3 md:grid-cols-1">
          {leftItems.map((item) =>
            renderThumb(item, slots.findIndex((s) => s.id === item.id), 'left')
          )}
        </div>

        <div className="group relative aspect-[9/14] max-h-[680px] w-full overflow-hidden rounded-2xl border-2 border-[#381932] bg-[#381932] shadow-xl md:col-span-6">
          <div ref={motionRef} className="h-full w-full">
            {mainItem.mediaType === 'VIDEO' ? (
              <video
                ref={videoRef}
                key={mainItem.id}
                src={mainItem.mediaUrl}
                poster={mainItem.posterUrl ?? undefined}
                autoPlay
                loop
                muted={muted}
                playsInline
                controls
                className="h-full w-full object-cover"
              />
            ) : (
              <img src={mainItem.mediaUrl} alt={mainItem.title} className="h-full w-full object-cover" />
            )}
          </div>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[#381932]/80 px-6 text-center text-[#fff3e6] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <h3 className="text-2xl font-bold">{mainItem.title}</h3>
            <p className="mt-2 text-xs font-medium uppercase tracking-widest text-[#fff3e6]/85">
              {mainItem.category}
            </p>
            {mainItem.description && (
              <p className="mt-2 line-clamp-2 max-w-xs text-xs text-[#fff3e6]/75">
                {mainItem.description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="absolute right-4 bottom-4 z-10 rounded-lg bg-[#fff3e6] px-3 py-1 text-xs font-semibold text-[#381932]"
          >
            {muted ? 'Unmute' : 'Mute'}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 md:col-span-3 md:grid-cols-1">
          {rightItems.map((item) =>
            renderThumb(item, slots.findIndex((s) => s.id === item.id), 'right')
          )}
        </div>
      </div>
    </div>
  );
}
import React from 'react';

interface CardGridSkeletonProps {
  count?: number;
  columns?: 2 | 3 | 4;
  aspect?: 'video' | 'portrait' | 'wide';
}

export function CardGridSkeleton({
  count = 6,
  columns = 3,
  aspect = 'video',
}: CardGridSkeletonProps) {
  const gridCols =
    columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : columns === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  const aspectClass =
    aspect === 'portrait'
      ? 'aspect-[3/4]'
      : aspect === 'wide'
        ? 'aspect-[16/10]'
        : 'aspect-video';

  return (
    <div className={`grid ${gridCols} gap-6 animate-pulse`} aria-busy="true" aria-label="Loading content">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-3xl overflow-hidden bg-white/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-white/10 shadow-sm flex flex-col"
        >
          <div className={`w-full ${aspectClass} bg-slate-200/90 dark:bg-slate-800/90`} />
          <div className="p-6 flex flex-col grow justify-between space-y-4">
            <div className="space-y-3">
              <div className="h-4 w-24 rounded-full bg-brand-blue/15 dark:bg-brand-blue/25" />
              <div className="h-5 w-5/6 rounded-lg bg-slate-200/90 dark:bg-slate-800/90" />
              <div className="space-y-2 pt-1">
                <div className="h-3.5 w-full rounded bg-slate-200/60 dark:bg-slate-800/60" />
                <div className="h-3.5 w-4/5 rounded bg-slate-200/60 dark:bg-slate-800/60" />
              </div>
            </div>
            <div className="pt-4 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between">
              <div className="h-4 w-24 rounded bg-slate-200/80 dark:bg-slate-800/80" />
              <div className="h-8 w-20 rounded-xl bg-brand-blue/15 dark:bg-brand-blue/25" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HorizontalListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-pulse" aria-busy="true" aria-label="Loading list">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-3xl overflow-hidden bg-white/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-white/10 shadow-sm flex flex-col sm:flex-row"
        >
          <div className="w-full sm:w-2/5 aspect-video sm:aspect-auto sm:min-h-[210px] bg-slate-200/90 dark:bg-slate-800/90 shrink-0" />
          <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="h-4 w-24 rounded-full bg-brand-blue/15 dark:bg-brand-blue/25" />
              <div className="h-5 w-5/6 rounded-lg bg-slate-200/90 dark:bg-slate-800/90" />
              <div className="h-3.5 w-full rounded bg-slate-200/60 dark:bg-slate-800/60" />
              <div className="h-3.5 w-3/4 rounded bg-slate-200/60 dark:bg-slate-800/60" />
            </div>
            <div className="pt-3 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between">
              <div className="h-4 w-28 rounded bg-slate-200/80 dark:bg-slate-800/80" />
              <div className="h-8 w-24 rounded-xl bg-brand-blue/15 dark:bg-brand-blue/25" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function DetailPageSkeleton() {
  return (
    <div className="min-h-screen pt-28 md:pt-36 pb-24 px-6 md:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto animate-pulse space-y-10" aria-busy="true" aria-label="Loading detail">
        {/* Breadcrumb / Back */}
        <div className="flex items-center gap-3">
          <div className="h-4 w-20 rounded bg-slate-200/90 dark:bg-slate-800/90" />
          <div className="h-4 w-4 rounded bg-slate-200/60 dark:bg-slate-800/60" />
          <div className="h-4 w-32 rounded bg-brand-blue/20" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <div className="h-6 w-32 rounded-full bg-brand-blue/15 dark:bg-brand-blue/25" />
              <div className="h-11 w-4/5 rounded-xl bg-slate-200/90 dark:bg-slate-800/90" />
              <div className="h-4 w-2/3 rounded bg-slate-200/70 dark:bg-slate-800/70" />
            </div>

            <div className="aspect-video w-full rounded-3xl bg-slate-200/90 dark:bg-slate-800/90" />

            <div className="space-y-3">
              <div className="h-4 w-full rounded bg-slate-200/70 dark:bg-slate-800/70" />
              <div className="h-4 w-full rounded bg-slate-200/70 dark:bg-slate-800/70" />
              <div className="h-4 w-5/6 rounded bg-slate-200/70 dark:bg-slate-800/70" />
              <div className="h-4 w-3/4 rounded bg-slate-200/60 dark:bg-slate-800/60" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-white/10 flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-xl bg-brand-blue/15 dark:bg-brand-blue/25 shrink-0" />
                  <div className="h-4 w-full rounded bg-slate-200/80 dark:bg-slate-800/80" />
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar Card */}
          <div className="lg:col-span-1">
            <div className="rounded-3xl p-8 bg-white/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-white/10 shadow-sm space-y-6">
              <div className="space-y-3">
                <div className="h-4 w-24 rounded bg-slate-200/70 dark:bg-slate-800/70" />
                <div className="h-10 w-44 rounded-xl bg-slate-200/90 dark:bg-slate-800/90" />
                <div className="h-3.5 w-32 rounded bg-slate-200/60 dark:bg-slate-800/60" />
              </div>
              <div className="h-12 w-full rounded-2xl bg-brand-blue/20 dark:bg-brand-blue/30" />
              <div className="pt-6 border-t border-slate-200/70 dark:border-white/10 space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full bg-brand-blue/20 shrink-0" />
                    <div className="h-3.5 w-3/4 rounded bg-slate-200/70 dark:bg-slate-800/70" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CatalogPageSkeleton() {
  return (
    <div className="min-h-screen pt-28 md:pt-36 pb-24 px-6 md:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12 animate-pulse" aria-busy="true" aria-label="Loading page">
        {/* Hero Block */}
        <div className="space-y-4 max-w-3xl">
          <div className="h-5 w-28 rounded-full bg-brand-blue/15 dark:bg-brand-blue/25" />
          <div className="h-12 w-3/4 rounded-xl bg-slate-200/90 dark:bg-slate-800/90" />
          <div className="space-y-2 pt-1">
            <div className="h-4 w-full rounded bg-slate-200/70 dark:bg-slate-800/70" />
            <div className="h-4 w-5/6 rounded bg-slate-200/70 dark:bg-slate-800/70" />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-9 w-24 rounded-full bg-slate-200/80 dark:bg-slate-800/80" />
          ))}
        </div>

        {/* 6-Card Grid */}
        <CardGridSkeleton count={6} columns={3} aspect="video" />
      </div>
    </div>
  );
}

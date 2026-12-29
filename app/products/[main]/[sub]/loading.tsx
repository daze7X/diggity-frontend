import React from 'react';
import { CardGridSkeleton } from '../../../../components/ui/PageSkeleton';

export default function SubCategoryLoading() {
  return (
    <div className="min-h-screen relative pb-24 selection:bg-brand-blue/20">
      {/* HERO HEADER SKELETON */}
      <div className="bg-brand-blue/95 dark:bg-slate-950 relative pt-32 pb-28 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="w-full max-w-3xl space-y-6 animate-pulse">
            <div className="flex items-center space-x-2">
              <div className="w-16 h-3 bg-white/25 rounded" />
              <div className="w-3 h-3 bg-white/15 rounded" />
              <div className="w-24 h-3 bg-white/25 rounded" />
              <div className="w-3 h-3 bg-white/15 rounded" />
              <div className="w-28 h-3 bg-white/30 rounded" />
            </div>
            <div className="w-3/4 h-12 bg-white/25 rounded-xl" />
            <div className="space-y-3 pt-1">
              <div className="w-full h-4 bg-white/20 rounded" />
              <div className="w-5/6 h-4 bg-white/20 rounded" />
            </div>
          </div>

          <div className="shrink-0 relative w-44 h-44 md:w-64 md:h-64 animate-pulse hidden md:block">
            <div className="absolute inset-0 bg-white/15 rounded-full" />
            <div className="absolute inset-4 bg-white/10 rounded-[60%_40%_30%_70%/60%_30%_70%_40%]" />
          </div>
        </div>
      </div>

      {/* MARQUEE SKELETON */}
      <div className="border-b border-slate-200/80 dark:border-white/10 bg-slate-100/70 dark:bg-slate-900/40 py-7 animate-pulse">
        <div className="max-w-7xl mx-auto px-6 flex space-x-10 overflow-hidden">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="w-32 h-9 bg-slate-200/90 dark:bg-slate-800/80 rounded-xl shrink-0" />
          ))}
        </div>
      </div>

      {/* PRODUCTS GRID SKELETON */}
      <div className="max-w-7xl mx-auto px-6 relative z-20 mt-14 mb-20">
        <CardGridSkeleton count={6} columns={3} aspect="video" />
      </div>
    </div>
  );
}

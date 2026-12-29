import React from 'react';

export default function MainCategoryLoading() {
  return (
    <div className="min-h-screen bg-brand-bg pt-28 md:pt-36 pb-24 px-6 sm:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12 animate-pulse" aria-busy="true" aria-label="Loading category">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2">
          <div className="w-16 h-3.5 bg-slate-200/90 dark:bg-slate-800/90 rounded" />
          <div className="w-3 h-3.5 bg-slate-200/60 dark:bg-slate-800/60 rounded" />
          <div className="w-28 h-3.5 bg-brand-blue/20 dark:bg-brand-blue/30 rounded" />
        </div>

        {/* Hero Heading */}
        <div className="max-w-3xl space-y-4">
          <div className="w-32 h-5 bg-brand-blue/15 dark:bg-brand-blue/25 rounded-full" />
          <div className="w-3/4 h-12 bg-slate-200/90 dark:bg-slate-800/90 rounded-xl" />
          <div className="space-y-2.5 pt-2">
            <div className="w-full h-4 bg-slate-200/70 dark:bg-slate-800/70 rounded" />
            <div className="w-4/5 h-4 bg-slate-200/70 dark:bg-slate-800/70 rounded" />
          </div>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-44 rounded-3xl bg-white/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-white/10 p-6 flex flex-col justify-between shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-brand-blue/15 dark:bg-brand-blue/25" />
                <div className="w-7 h-7 rounded-full bg-slate-200/80 dark:bg-slate-800/80" />
              </div>
              <div className="space-y-2.5 mt-4">
                <div className="w-2/3 h-5 bg-slate-200/90 dark:bg-slate-800/90 rounded-lg" />
                <div className="w-1/2 h-3.5 bg-slate-200/60 dark:bg-slate-800/60 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

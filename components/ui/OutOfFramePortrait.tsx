import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface OutOfFramePortraitProps {
  src: string;
  alt: string;
  accentTitle?: string;
  accentSubtitle?: string;
  variant?: 'single' | 'duo';
}

export default function OutOfFramePortrait({
  src,
  alt,
  accentTitle,
  accentSubtitle,
  variant = 'single',
}: OutOfFramePortraitProps) {
  return (
    <div className="relative w-full max-w-[440px] lg:max-w-[480px] mx-auto pt-14 sm:pt-16 select-none">
      {/* Stage wrapper: top & sides open for out-of-frame pop-out, bottom flush with rounded frame */}
      <div
        className="relative flex items-end justify-center"
        style={{
          clipPath: 'inset(-35% -15% 0% -15% round 0 0 2.25rem 2.25rem)',
        }}
      >
        {/* Architectural Backdrop Frame (sits below head level so subject breaks out cleanly) */}
        <div
          className={`absolute inset-x-3 bottom-0 ${
            variant === 'duo' ? 'top-[22%]' : 'top-[24%]'
          } rounded-[2.25rem] bg-gradient-to-b from-white/18 via-white/10 to-white/5 dark:from-blue-500/20 dark:via-blue-500/10 dark:to-slate-900/60 border border-white/25 dark:border-white/10 shadow-2xl pointer-events-none`}
        >
          {/* Soft internal highlight behind subject for natural rim separation */}
          <div className="absolute inset-x-8 top-6 bottom-0 rounded-t-full bg-white/10 dark:bg-blue-400/10 blur-2xl pointer-events-none" />
        </div>

        {/* Transparent Cutout Portrait — Head & Shoulders Pop Out Above Frame */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          className={`relative z-10 block object-contain object-bottom drop-shadow-[0_18px_30px_rgba(2,6,23,0.28)] ${
            variant === 'duo'
              ? 'w-[96%] max-h-[430px] sm:max-h-[460px]'
              : 'w-[76%] sm:w-[74%] max-h-[450px] sm:max-h-[480px]'
          }`}
        />
      </div>

      {/* Single Restrained Info Card (outside clip-path so shadow stays crisp) */}
      {accentTitle && (
        <div className="hidden sm:flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/80 dark:border-white/15 shadow-xl shadow-slate-950/20 absolute -left-3 bottom-7 z-20 max-w-[240px]">
          <div className="w-9 h-9 rounded-xl bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="text-left min-w-0">
            <p className="text-xs font-black text-slate-900 dark:text-white leading-tight truncate">
              {accentTitle}
            </p>
            {accentSubtitle && (
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-tight mt-0.5 truncate">
                {accentSubtitle}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

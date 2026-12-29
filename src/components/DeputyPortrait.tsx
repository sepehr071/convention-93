import { useState } from 'react';
import { User } from 'lucide-react';
import type { DeputyRecord } from '../types/historical';
import { PORTRAIT_TYPE_META } from '../utils/deputies';

interface DeputyPortraitProps {
  deputy: DeputyRecord;
  variant?: 'profile' | 'compact' | 'thumbnail' | 'medallion';
}

/**
 * Displays a deputy's archival portrait with strict visual provenance honesty:
 * - Authentic historical portrait
 * - Clearly labeled AI artistic reconstruction based on documented museum references
 * - Neutral archival placeholder stating "Portrait not reliably identified"
 */
export function DeputyPortrait({ deputy, variant = 'profile' }: DeputyPortraitProps) {
  const [imgError, setImgError] = useState(false);
  const hasImage = Boolean(deputy.portrait && deputy.portraitType !== 'unavailable' && !imgError);
  const meta = PORTRAIT_TYPE_META[hasImage ? deputy.portraitType : 'unavailable'];
  const cropScale = deputy.portraitCropScale ?? 1;

  if (variant === 'medallion') {
    if (hasImage) {
      return (
        <img
          src={deputy.portrait}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          draggable={false}
          className="w-full h-full object-cover object-top"
          style={{ transform: `scale(${cropScale * 1.06})` }}
        />
      );
    }
    return (
      <span className="flex items-center justify-center w-full h-full text-[#F5EFE4]/90">
        {deputy.certainty === 'uncertain' ? (
          <span className="text-[12px] font-bold">؟</span>
        ) : (
          <User className="w-3.5 h-3.5 opacity-85" aria-hidden="true" />
        )}
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <div
        className={`relative w-[64px] h-[84px] shrink-0 overflow-hidden rounded-[2px] border ${meta.borderClass} bg-[#1E1915] flex items-center justify-center`}
      >
        {hasImage ? (
          <img
            src={deputy.portrait}
            alt={`${deputy.nameFa} — ${deputy.nameFr}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
            style={{ transform: `scale(${cropScale})` }}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-[#9E9487] p-1 text-center">
            {deputy.certainty === 'uncertain' ? (
              <span className="text-base font-semibold">؟</span>
            ) : (
              <User className="w-6 h-6 opacity-60" aria-hidden="true" />
            )}
          </div>
        )}
      </div>
    );
  }

  if (variant === 'thumbnail') {
    return (
      <div className="relative w-11 h-14 shrink-0 overflow-hidden rounded-[2px] border border-[#B08D4F]/30 bg-[#221D18] flex items-center justify-center">
        {hasImage ? (
          <img
            src={deputy.portrait}
            alt={deputy.nameFa}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
            style={{ transform: `scale(${cropScale})` }}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-[#9E9487] p-1 text-center">
            {deputy.certainty === 'uncertain' ? (
              <span className="text-sm font-semibold">؟</span>
            ) : (
              <User className="w-4 h-4 opacity-65" aria-hidden="true" />
            )}
          </div>
        )}
      </div>
    );
  }

  // Full Profile Portrait Plate (3:4 archival frame)
  return (
    <figure className="space-y-1.5 sm:space-y-2">
      <div
        className={`relative aspect-[3/4] max-w-[128px] sm:max-w-[232px] mx-auto w-full overflow-hidden rounded-[2px] border ${meta.borderClass} bg-[#1E1915] shadow-inner`}
      >
        {hasImage ? (
          <img
            src={deputy.portrait}
            alt={`${deputy.nameFa} — ${deputy.nameFr}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
            style={{ transform: `scale(${cropScale})` }}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center px-2.5 sm:px-5 text-center bg-gradient-to-b from-[#25201B] to-[#171310]">
            {/* Refined period oval frame placeholder */}
            <svg
              viewBox="0 0 120 140"
              className="w-12 h-14 sm:w-24 sm:h-28 text-[#8D8171]/60 mb-1.5 sm:mb-3"
              aria-hidden="true"
            >
              <ellipse cx="60" cy="70" rx="52" ry="64" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="60" cy="52" r="18" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M26,112 C28,86 44,78 60,78 C76,78 92,86 94,112" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <p className="text-[10.5px] sm:text-[12.5px] font-medium text-[#D6CCBE] leading-snug">
              تصویر به‌طور قابل‌اتکا شناسایی نشده است
            </p>
            <p className="font-french text-[9.5px] sm:text-[11px] italic text-[#9C9182] mt-0.5 sm:mt-1">
              Portrait not reliably identified
            </p>
          </div>
        )}
      </div>

      {/* Explicit Provenance & Verification Caption (Zero-pill clean inline typography) */}
      <figcaption className="text-center space-y-0.5 sm:space-y-1 px-1">
        <div className="text-[10.5px] sm:text-[11.5px] font-medium">
          <span className={meta.colorClass}>{meta.labelFa}</span>
          <span className="text-[#8E8272] mx-1.5" aria-hidden="true">·</span>
          <span className="font-french italic text-[#B3A692]">{meta.labelEn}</span>
        </div>
        <p className="text-[10.5px] sm:text-[11px] text-[#A89C8A] leading-snug sm:leading-relaxed">
          {deputy.portraitSource}
        </p>
      </figcaption>
    </figure>
  );
}

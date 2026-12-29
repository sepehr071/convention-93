import { X, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { DeputyRecord, HistoricalHotspot } from '../types/historical';
import { FACTIONS, SOURCE_META } from '../data/conventionData';
import { PORTRAIT_TYPE_META } from '../utils/deputies';
import { DetailMotifIllustration } from './DetailMotifIllustration';
import { DeputyPortrait } from './DeputyPortrait';

interface InfoPanelProps {
  hotspot: HistoricalHotspot | null;
  deputy: DeputyRecord | null;
  onClose: () => void;
  onReturnOverview: () => void;
}

const CLOSE_ANIMATION_MS = 220;

export function InfoPanel({ hotspot, deputy, onClose, onReturnOverview }: InfoPanelProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [renderedHotspot, setRenderedHotspot] = useState<HistoricalHotspot | null>(hotspot);
  const [renderedDeputy, setRenderedDeputy] = useState<DeputyRecord | null>(deputy);

  useEffect(() => {
    if (hotspot || deputy) {
      setRenderedHotspot(hotspot);
      setRenderedDeputy(deputy);
      setIsClosing(false);
      setImgFailed(false);
    } else if (renderedHotspot || renderedDeputy) {
      // Trigger smooth exit transition when cleared externally (e.g., Escape key or scene switch)
      setIsClosing(true);
      const timer = window.setTimeout(() => {
        setRenderedHotspot(null);
        setRenderedDeputy(null);
        setIsClosing(false);
      }, CLOSE_ANIMATION_MS);
      return () => window.clearTimeout(timer);
    }
  }, [hotspot, deputy]);

  const activeHotspot = hotspot ?? renderedHotspot;
  const activeDeputy = deputy ?? renderedDeputy;

  if (!activeHotspot && !activeDeputy) return null;

  const isDeputy = Boolean(activeDeputy);
  const sourceType = activeDeputy ? activeDeputy.sourceType : activeHotspot!.sourceType;
  const sourceMeta = SOURCE_META[sourceType];
  const factionMeta = activeDeputy ? FACTIONS[activeDeputy.faction] : null;
  const portraitMeta = activeDeputy
    ? PORTRAIT_TYPE_META[
        activeDeputy.portrait && activeDeputy.portraitType !== 'unavailable'
          ? activeDeputy.portraitType
          : 'unavailable'
      ]
    : null;

  const handleCloseClick = () => {
    if (isClosing) return;
    setIsClosing(true);
    // Immediately return the camera smoothly while the panel fades/slides away together.
    onClose();
  };

  const handleReturnClick = () => {
    if (isClosing) return;
    setIsClosing(true);
    onReturnOverview();
  };

  return (
    <aside
      aria-label={
        activeDeputy
          ? `اطلاعات نماینده: ${activeDeputy.nameFa}`
          : `اطلاعات عنصر: ${activeHotspot!.titleFa}`
      }
      data-closing={isClosing ? 'true' : 'false'}
      style={{
        transition: `opacity ${CLOSE_ANIMATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${CLOSE_ANIMATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`,
      }}
      className={`fixed z-40 bottom-[66px] left-3 right-3 h-[35vh] supports-[height:100dvh]:h-[35dvh] max-h-[45vh] supports-[height:100dvh]:max-h-[45dvh] min-[901px]:left-auto min-[901px]:right-3 min-[901px]:top-20 min-[901px]:bottom-20 min-[901px]:h-auto min-[901px]:max-h-none min-[901px]:w-[376px] flex flex-col bg-[#1D1814]/96 backdrop-blur-md border border-[#B08D4F]/35 shadow-2xl rounded-md min-[901px]:rounded-sm overflow-hidden overscroll-none motion-reduce:transition-none ${
        isClosing
          ? 'opacity-0 translate-y-4 min-[901px]:translate-y-0 min-[901px]:translate-x-5 pointer-events-none'
          : 'opacity-100 translate-y-0 min-[901px]:translate-x-0'
      }`}
    >
      {/* Fixed Compact Header (title + close button always visible while content scrolls) */}
      <div className="shrink-0 touch-none border-b border-[#B08D4F]/20">
        {/* Compact single-row header for screens <= 900px */}
        <div className="flex min-[901px]:hidden items-center justify-between gap-2 px-3 py-1.5">
          <h2 className="font-editorial text-[17px] font-bold text-[#F6F0E6] leading-tight truncate min-w-0 flex-1">
            {activeDeputy ? activeDeputy.nameFa : activeHotspot!.titleFa}
          </h2>
          <button
            type="button"
            onClick={handleCloseClick}
            aria-label="بستن و بازگشت به نمای قبلی"
            className="flex items-center justify-center w-8 h-8 -ml-1 text-[#D8CCB8] hover:text-[#F6F0E6] hover:bg-[#F2EDE4]/10 active:bg-[#F2EDE4]/15 rounded-sm transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#B08D4F]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Desktop header (preserved verbatim > 900px) */}
        <div className="hidden min-[901px]:flex items-start justify-between gap-3 px-5 pt-4 pb-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#C8BBA6] mb-1">
              <span className={sourceMeta.colorClass}>
                {activeDeputy
                  ? activeDeputy.certainty === 'documented'
                    ? 'مستند تاریخی'
                    : activeDeputy.certainty === 'literary'
                      ? 'برگرفته از متن ادبی'
                      : 'نامشخص در منبع'
                  : sourceMeta.labelFa}
              </span>
              {factionMeta && (
                <>
                  <span aria-hidden="true">·</span>
                  <span style={{ color: factionMeta.color }}>{factionMeta.nameFa}</span>
                </>
              )}
            </div>
            <h2 className="font-editorial text-xl font-bold text-[#F6F0E6] leading-snug">
              {activeDeputy ? activeDeputy.nameFa : activeHotspot!.titleFa}
            </h2>
            <p className="font-french text-sm italic text-[#BFB29C] mt-0.5 text-right">
              {activeDeputy ? activeDeputy.nameFr : activeHotspot!.titleFr}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCloseClick}
            aria-label="بستن و بازگشت به نمای قبلی"
            className="p-2 -ml-1 text-[#C8BBA6] hover:text-[#F6F0E6] hover:bg-[#F2EDE4]/10 rounded-sm transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#B08D4F]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Vertically Scrollable Content Area (strictly isolated from scene pan/scroll) */}
      <div className="panel-scroll flex-1 min-h-0 overflow-y-auto touch-pan-y overscroll-contain p-3 min-[901px]:px-5 min-[901px]:py-4 space-y-2 min-[901px]:space-y-4 text-[14px] min-[901px]:text-[13.5px] leading-[1.6] min-[901px]:leading-[1.85] text-[#E6DDD0]">
        {/* --- COMPACT HORIZONTAL THUMBNAIL + META ROW (<= 900px) --- */}
        {isDeputy && activeDeputy && portraitMeta && (
          <div className="flex min-[901px]:hidden items-start gap-2.5 pb-2 border-b border-[#F2EDE4]/10">
            <DeputyPortrait deputy={activeDeputy} variant="compact" />
            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="font-french text-[12.5px] italic text-[#C4B8A4] text-right truncate">
                {activeDeputy.nameFr}
              </p>
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11.5px] leading-snug">
                <span className={sourceMeta.colorClass}>
                  {activeDeputy.certainty === 'documented'
                    ? 'مستند تاریخی'
                    : activeDeputy.certainty === 'literary'
                      ? 'متن ادبی'
                      : 'نامشخص'}
                </span>
                {factionMeta && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span style={{ color: factionMeta.color }}>{factionMeta.nameFa}</span>
                  </>
                )}
              </div>
              <p className="text-[12px] text-[#C8BBA6] leading-snug">
                {activeDeputy.roleTitle} · {activeDeputy.seatingLocation}
              </p>
              <p className={`text-[11px] leading-snug ${portraitMeta.colorClass}`}>
                {portraitMeta.labelFa}
              </p>
            </div>
          </div>
        )}

        {!isDeputy && activeHotspot && (
          <div className="flex min-[901px]:hidden items-start gap-2.5 pb-2 border-b border-[#F2EDE4]/10">
            <div className="w-[76px] h-[50px] shrink-0 overflow-hidden rounded-[2px] border border-[#B08D4F]/25 bg-[#15120F]">
              {activeHotspot.detailImage && !imgFailed ? (
                <img
                  src={activeHotspot.detailImage}
                  alt={activeHotspot.titleFa}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <DetailMotifIllustration motif={activeHotspot.detailMotif || 'altar'} />
              )}
            </div>
            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="font-french text-[12.5px] italic text-[#C4B8A4] text-right truncate">
                {activeHotspot.titleFr}
              </p>
              <p className={`text-[11.5px] leading-snug ${sourceMeta.colorClass}`}>
                {sourceMeta.labelFa}
              </p>
              {activeHotspot.detailCaption && (
                <p className="text-[11.5px] text-[#B5A892] leading-snug line-clamp-2">
                  {activeHotspot.detailCaption}
                </p>
              )}
            </div>
          </div>
        )}

        {/* --- DESKTOP FULL MEDIA PLATES (preserved verbatim > 900px) --- */}
        {isDeputy && activeDeputy && (
          <div className="hidden min-[901px]:block pb-2 border-b border-[#F2EDE4]/10">
            <DeputyPortrait deputy={activeDeputy} variant="profile" />
          </div>
        )}

        {!isDeputy && activeHotspot && (
          <figure className="hidden min-[901px]:block space-y-1.5">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#B08D4F]/25 bg-[#15120F]">
              {activeHotspot.detailImage && !imgFailed ? (
                <img
                  src={activeHotspot.detailImage}
                  alt={activeHotspot.titleFa}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <DetailMotifIllustration motif={activeHotspot.detailMotif || 'altar'} />
              )}
            </div>
            {activeHotspot.detailCaption && (
              <figcaption className="text-[11.5px] text-[#B5A892]">
                {activeHotspot.detailCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Deputy Seating & Role Metadata Grid (Desktop only; compact row shown inline above on <= 900px) */}
        {activeDeputy && factionMeta && (
          <dl className="hidden min-[901px]:block pb-3 border-b border-[#F2EDE4]/10 text-[12.5px] space-y-2">
            <div className="flex items-start justify-between gap-3">
              <dt className="text-[#A89A84] shrink-0">سمت و حوزه</dt>
              <dd className="text-[#F2EDE4] text-left">{activeDeputy.roleTitle}</dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-[#A89A84] shrink-0">موقعیت در تالار</dt>
              <dd className="text-[#F2EDE4] text-left">{activeDeputy.seatingLocation}</dd>
            </div>
          </dl>
        )}

        {/* Main Biography / Summary */}
        <section>
          {isDeputy && (
            <h3 className="text-[16px] min-[901px]:text-[12px] font-medium text-[#DFC48A] mb-0.5 min-[901px]:mb-1">
              زندگی‌نامهٔ کوتاه تاریخی
            </h3>
          )}
          <p className="text-[#F2EDE4]">
            {activeDeputy ? activeDeputy.shortBio : activeHotspot!.summary}
          </p>
        </section>

        {/* Role in Convention Debates */}
        <section className="pt-2 min-[901px]:pt-3 border-t border-[#F2EDE4]/10">
          <h3 className="text-[16px] min-[901px]:text-[12px] font-medium text-[#D8B87A] mb-0.5 min-[901px]:mb-1">
            {isDeputy ? 'نقش در مباحثات و نشست‌های کنوانسیون' : 'نقش و جایگاه در کنوانسیون'}
          </h3>
          <p className="text-[#DDD4C5]">
            {activeDeputy ? activeDeputy.roleInConvention : activeHotspot!.role}
          </p>
        </section>

        {/* Victor Hugo Literary Description */}
        <section className="pt-2 min-[901px]:pt-3 border-t border-[#F2EDE4]/10">
          <h3 className="text-[16px] min-[901px]:text-[12px] font-medium text-[#D8B87A] mb-0.5 min-[901px]:mb-1">
            در روایت ویکتور هوگو (کتاب سوم نودوسه)
          </h3>
          <p className="text-[#DDD4C5]">
            {activeDeputy ? activeDeputy.hugoContext : activeHotspot!.hugoDescription}
          </p>
        </section>

        {/* Historical Verification / Clarification */}
        <section className="pt-2 min-[901px]:pt-3 border-t border-[#F2EDE4]/10">
          <h3 className="text-[16px] min-[901px]:text-[12px] font-medium text-[#9EC0DA] mb-0.5 min-[901px]:mb-1">
            توضیح و تفکیک تاریخی
          </h3>
          <p className="text-[#D4CEC3]">
            {activeDeputy ? activeDeputy.historicalNote : activeHotspot!.historicalNote}
          </p>
          {activeHotspot?.reconstructionNote && (
            <p className="mt-1.5 min-[901px]:mt-2 text-[12.5px] min-[901px]:text-[12px] text-[#B8AC99]">
              یادداشت بازسازی: {activeHotspot.reconstructionNote}
            </p>
          )}
          {activeDeputy?.portraitSource && (
            <p className="min-[901px]:hidden mt-1.5 text-[12px] text-[#A89C8A] leading-snug">
              منبع تصویر: {activeDeputy.portraitSource}
            </p>
          )}
        </section>

        {/* Compact bottom return link inside scroll area for screens <= 900px */}
        <div className="flex min-[901px]:hidden pt-2 pb-0.5 border-t border-[#F2EDE4]/10 items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleReturnClick}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] font-medium text-[#F2EDE4] bg-[#B08D4F]/20 active:bg-[#B08D4F]/35 border border-[#B08D4F]/40 rounded-sm whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>بازگشت به نمای کلی</span>
          </button>
          <span className="text-[11px] text-[#9E917E] truncate">{sourceMeta.labelFr}</span>
        </div>
      </div>

      {/* Desktop Footer Action (preserved verbatim > 900px) */}
      <div className="hidden min-[901px]:flex px-5 py-3 border-t border-[#B08D4F]/20 bg-[#17130F]/85 items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={handleReturnClick}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-[12.5px] font-medium text-[#F2EDE4] bg-[#B08D4F]/20 hover:bg-[#B08D4F]/35 border border-[#B08D4F]/40 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B08D4F]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>بازگشت به نمای کلی</span>
        </button>
        <span className="text-[11px] text-[#9E917E] truncate">
          {sourceMeta.labelFr}
        </span>
      </div>
    </aside>
  );
}

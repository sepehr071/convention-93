import { useState } from 'react';
import { LOCATIONS } from '../data/conventionData';
import type {
  CameraState,
  HistoricalHotspot,
  LocationId,
  ScenePoint,
} from '../types/historical';
import { SceneViewport } from './SceneViewport';
import { HotspotPin } from './HotspotPin';
import type { ViewportMetrics } from '../utils/camera';

interface LocationsSceneProps {
  camera: CameraState;
  onCameraChange: (next: CameraState) => void;
  activeLocationId: LocationId;
  onLocationChange: (id: LocationId) => void;
  showHotspots: boolean;
  selectedHotspotId: string | null;
  onSelectHotspot: (hotspot: HistoricalHotspot, point: ScenePoint) => void;
  onUserInteract: () => void;
  onMetricsChange?: (metrics: ViewportMetrics) => void;
}

/**
 * Distinct historical exploration of the Convention's two separate locations:
 * 1. Salle du Manège (Sept 1792 - May 1793)
 * 2. Salle des Machines at the Palais des Tuileries (May 1793 onward)
 */
export function LocationsScene({
  camera,
  onCameraChange,
  activeLocationId,
  onLocationChange,
  showHotspots,
  selectedHotspotId,
  onSelectHotspot,
  onUserInteract,
  onMetricsChange,
}: LocationsSceneProps) {
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const [cardDismissed, setCardDismissed] = useState(false);
  const current = LOCATIONS.find((l) => l.id === activeLocationId) || LOCATIONS[0];

  const handleSelectLocation = (id: LocationId) => {
    setCardDismissed(false);
    onLocationChange(id);
  };

  return (
    <div className="relative w-full h-full bg-[#15120F]">
      {/* Location Switcher Segmented Control */}
      <div className="fixed top-24 md:top-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 p-1 bg-[#1B1612]/90 backdrop-blur-md border border-[#B08D4F]/30 rounded-sm">
        {LOCATIONS.map((loc) => {
          const active = loc.id === activeLocationId;
          return (
            <button
              key={loc.id}
              type="button"
              onClick={() => handleSelectLocation(loc.id)}
              aria-pressed={active}
              className={`px-3.5 py-1.5 text-[12.5px] whitespace-nowrap shrink-0 rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#B08D4F] ${
                active
                  ? 'bg-[#B08D4F]/30 text-[#FAF4E8] font-medium'
                  : 'text-[#BDB09B] hover:text-[#F2EDE4]'
              }`}
            >
              {loc.nameFa}
            </button>
          );
        })}
      </div>

      <SceneViewport
        camera={camera}
        onCameraChange={onCameraChange}
        onUserInteract={onUserInteract}
        onMetricsChange={onMetricsChange}
        ariaLabel={`مکان تاریخی: ${current.nameFa}`}
        testId="locations-viewport"
      >
        {({ bgOffset }) => (
          <div className="relative w-full h-full flex items-center justify-center overflow-visible">
            <div
              data-scene-stage="true"
              className="relative aspect-[16/9] min-h-full max-w-none shrink-0"
              style={{
                width: 'max(100%, 177.78vh)',
                transform: `translate3d(${bgOffset.x}px, ${bgOffset.y}px, 0)`,
                transition: 'transform 180ms ease-out',
              }}
            >
              {LOCATIONS.map((loc) => (
                <div
                  key={loc.id}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    loc.id === activeLocationId ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  {!imgFailed[loc.id] ? (
                    <img
                      src={loc.image}
                      alt={`${loc.nameFa} — ${loc.nameFr}`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed((prev) => ({ ...prev, [loc.id]: true }))}
                      draggable={false}
                      className="w-full h-full object-cover scale-[1.06]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-b from-[#332A22] to-[#1A1612]" />
                  )}
                </div>
              ))}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 50%, transparent 56%, rgba(16,13,10,0.44) 100%)',
                }}
              />

              {showHotspots && (
                <div className="absolute inset-0 z-20">
                  {current.hotspots.map((spot) => (
                    <HotspotPin
                      key={spot.id}
                      hotspot={spot}
                      position={spot.position}
                      active={selectedHotspotId === spot.id}
                      dimmed={Boolean(selectedHotspotId && selectedHotspotId !== spot.id)}
                      zoom={camera.zoom}
                      onClick={onSelectHotspot}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </SceneViewport>

      {/* Reopen button on <= 900px if user closed the architectural comparison sheet */}
      {!selectedHotspotId && cardDismissed && (
        <button
          type="button"
          onClick={() => setCardDismissed(false)}
          className="min-[901px]:hidden fixed bottom-[66px] right-3 z-20 px-3 py-1.5 text-[12px] font-medium bg-[#1C1713]/92 backdrop-blur-md border border-[#B08D4F]/35 text-[#F6F0E6] rounded-sm shadow-lg"
        >
          مقایسهٔ دو مکان
        </button>
      )}

      {/* Architectural Comparison Card: compact 35dvh bottom sheet <= 900px, right-side card > 900px */}
      {!selectedHotspotId && !cardDismissed && (
        <aside
          aria-label="مقایسهٔ معماری دو مکان تاریخی"
          className="fixed z-20 bottom-[66px] left-3 right-3 h-[35vh] supports-[height:100dvh]:h-[35dvh] max-h-[45vh] supports-[height:100dvh]:max-h-[45dvh] min-[901px]:left-auto min-[901px]:right-6 min-[901px]:bottom-16 min-[901px]:h-auto min-[901px]:max-h-none min-[901px]:w-[340px] flex flex-col bg-[#1C1713]/92 backdrop-blur-md border border-[#B08D4F]/30 rounded-md min-[901px]:rounded-sm text-right shadow-xl overflow-hidden overscroll-none"
        >
          {/* Compact fixed header for <= 900px */}
          <div className="flex min-[901px]:hidden items-center justify-between gap-2 px-3 py-1.5 border-b border-[#B08D4F]/20 shrink-0 touch-none">
            <div className="min-w-0 flex items-baseline gap-2 truncate">
              <h2 className="font-editorial text-[16px] font-bold text-[#F6F0E6] truncate">
                {current.nameFa}
              </h2>
              <span className="text-[11px] text-[#D8B87A] shrink-0">{current.period}</span>
            </div>
            <button
              type="button"
              onClick={() => setCardDismissed(true)}
              aria-label="بستن مقایسهٔ دو مکان"
              className="flex items-center justify-center w-8 h-8 -ml-1 text-[#C8BBA6] hover:text-[#F6F0E6] hover:bg-[#F2EDE4]/10 rounded-sm shrink-0"
            >
              <span aria-hidden="true" className="text-lg leading-none">×</span>
            </button>
          </div>

          {/* Scrollable content body */}
          <div className="panel-scroll flex-1 min-h-0 overflow-y-auto touch-pan-y overscroll-contain p-3 min-[901px]:p-4 space-y-2 min-[901px]:space-y-0">
            {/* Desktop header (> 900px preserved verbatim) */}
            <div className="hidden min-[901px]:block">
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#C8BBA6] mb-1">
                <span className="text-[#D8B87A]">{current.period}</span>
                <span className="font-french italic">{current.nameFr}</span>
              </div>
              <h2 className="font-editorial text-lg font-bold text-[#F6F0E6]">
                {current.nameFa}
              </h2>
            </div>

            {/* Compact horizontal French subtitle on <= 900px */}
            <p className="min-[901px]:hidden font-french italic text-[12px] text-[#BFB29C] text-right">
              {current.nameFr}
            </p>

            {/* Compact Horizontal Selectable Location Cards (<= 900px) & Desktop Plan Boxes (> 900px) */}
            <div className="min-[901px]:hidden grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSelectLocation('manege')}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-sm border text-right transition-colors ${
                  activeLocationId === 'manege'
                    ? 'border-[#C8A15A]/75 bg-[#B08D4F]/18 text-[#F6F0E6]'
                    : 'border-[#F2EDE4]/12 text-[#BDB09B] hover:border-[#B08D4F]/35'
                }`}
              >
                <svg viewBox="0 0 80 34" className="w-10 h-4 shrink-0" aria-hidden="true">
                  <rect x="6" y="6" width="68" height="22" fill="none" stroke="currentColor" strokeWidth="2" />
                  <line x1="16" y1="13" x2="64" y2="13" stroke="#C8A15A" strokeWidth="1.6" />
                  <line x1="16" y1="21" x2="64" y2="21" stroke="#C8A15A" strokeWidth="1.6" />
                </svg>
                <span className="text-[12px] font-medium whitespace-nowrap truncate">پلان باریک مانژ</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectLocation('tuileries')}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-sm border text-right transition-colors ${
                  activeLocationId === 'tuileries'
                    ? 'border-[#C8A15A]/75 bg-[#B08D4F]/18 text-[#F6F0E6]'
                    : 'border-[#F2EDE4]/12 text-[#BDB09B] hover:border-[#B08D4F]/35'
                }`}
              >
                <svg viewBox="0 0 80 34" className="w-10 h-4 shrink-0" aria-hidden="true">
                  <path d="M 12 26 A 28 20 0 0 1 68 26" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M 20 26 A 20 14 0 0 1 60 26" fill="none" stroke="#C8A15A" strokeWidth="1.6" />
                  <rect x="34" y="23" width="12" height="5" fill="#C8A15A" />
                </svg>
                <span className="text-[12px] font-medium whitespace-nowrap truncate">نیم‌دایرهٔ تویلری</span>
              </button>
            </div>

            <p className="text-[14px] min-[901px]:text-[12px] text-[#DDD3C3] leading-[1.6] min-[901px]:leading-relaxed min-[901px]:mt-1.5">
              {current.architectureSummary}
            </p>

            {/* Desktop Plan Silhouette Comparison (> 900px preserved verbatim) */}
            <div className="hidden min-[901px]:grid mt-3 pt-2.5 border-t border-[#F2EDE4]/10 grid-cols-2 gap-3 text-[11px] text-[#B8AC99]">
              <button
                type="button"
                onClick={() => handleSelectLocation('manege')}
                className={`p-2 rounded-sm border text-center transition-colors ${
                  activeLocationId === 'manege'
                    ? 'border-[#C8A15A]/70 bg-[#B08D4F]/15 text-[#F6F0E6]'
                    : 'border-[#F2EDE4]/10 hover:border-[#B08D4F]/35'
                }`}
              >
                <svg viewBox="0 0 80 34" className="w-full h-7 mb-1" aria-hidden="true">
                  <rect x="6" y="6" width="68" height="22" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  <line x1="16" y1="13" x2="64" y2="13" stroke="#C8A15A" strokeWidth="1" />
                  <line x1="16" y1="21" x2="64" y2="21" stroke="#C8A15A" strokeWidth="1" />
                </svg>
                <span>پلان باریک مانژ</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectLocation('tuileries')}
                className={`p-2 rounded-sm border text-center transition-colors ${
                  activeLocationId === 'tuileries'
                    ? 'border-[#C8A15A]/70 bg-[#B08D4F]/15 text-[#F6F0E6]'
                    : 'border-[#F2EDE4]/10 hover:border-[#B08D4F]/35'
                }`}
              >
                <svg viewBox="0 0 80 34" className="w-full h-7 mb-1" aria-hidden="true">
                  <path d="M 12 26 A 28 20 0 0 1 68 26" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M 20 26 A 20 14 0 0 1 60 26" fill="none" stroke="#C8A15A" strokeWidth="1" />
                  <rect x="34" y="23" width="12" height="5" fill="#C8A15A" />
                </svg>
                <span>نیم‌دایرهٔ تویلری</span>
              </button>
            </div>
            <p className="text-[12.5px] min-[901px]:text-[10.5px] text-[#A89A84] min-[901px]:mt-2 leading-relaxed">
              این دو ساختمان از نظر تاریخی جداگانه بودند و تالار مانژ پیش از مه ۱۷۹۳ میزبان کنوانسیون بود.
            </p>
          </div>
        </aside>
      )}
    </div>
  );
}

import type { HistoricalHotspot, ScenePoint } from '../types/historical';

interface HotspotPinProps {
  hotspot: HistoricalHotspot;
  position: ScenePoint;
  active: boolean;
  onClick: (hotspot: HistoricalHotspot, position: ScenePoint) => void;
  nightMode?: boolean;
  zoom?: number;
  dimmed?: boolean;
}

/**
 * Refined museum-style hotspot marker with hairline brass ring and readable hover label.
 * Counter-scales against parent camera zoom so pins stay delicate and crisp at close-up zoom.
 */
export function HotspotPin({
  hotspot,
  position,
  active,
  onClick,
  nightMode = false,
  zoom = 1,
  dimmed = false,
}: HotspotPinProps) {
  const accentColor = nightMode ? '#8FC5EA' : '#D4AF6A';
  const invScale = 1 / Math.max(zoom, 1);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick(hotspot, position);
      }}
      aria-label={`${hotspot.titleFa} — ${hotspot.titleFr}`}
      aria-pressed={active}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: `translate(-50%, -50%) scale(${invScale.toFixed(4)})`,
      }}
      className={`group absolute z-20 flex items-center justify-center w-9 h-9 rounded-full focus-visible:outline-2 focus-visible:outline-[#D4AF6A] transition-opacity duration-300 ${
        active
          ? 'opacity-100 z-30'
          : dimmed
            ? 'opacity-30 hover:opacity-95'
            : 'opacity-100'
      }`}
    >
      {/* Subtle breathing outer halo */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-full border transition-transform duration-300 ${
          active
            ? 'opacity-95 scale-125'
            : 'animate-ring opacity-60 group-hover:opacity-100 group-hover:scale-110'
        }`}
        style={{
          borderColor: accentColor,
          boxShadow: active ? `0 0 18px ${accentColor}77` : 'none',
        }}
      />

      {/* Inner reticle medallion */}
      <span
        aria-hidden="true"
        className="relative flex items-center justify-center w-5 h-5 rounded-full border bg-[#16120E]/82 backdrop-blur-[2px] shadow-md transition-transform duration-150 group-hover:scale-110"
        style={{
          borderColor: active ? '#FBF6EC' : accentColor,
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full transition-colors"
          style={{
            backgroundColor: active ? '#FBF6EC' : accentColor,
          }}
        />
      </span>

      {/* Hover caption (hidden when active because the InfoPanel displays the full title) */}
      {!active && (
        <span className="pointer-events-none absolute top-full mt-2 px-2.5 py-1 text-[11.5px] font-medium whitespace-nowrap rounded-sm border bg-[#17130F]/92 text-[#F5EFE4] border-[#B08D4F]/35 shadow-lg opacity-0 translate-y-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100">
          {hotspot.titleFa}
        </span>
      )}
    </button>
  );
}

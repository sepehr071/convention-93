import { X } from 'lucide-react';
import type { DeputyRecord, HistoricalHotspot, LocationId, SceneId, ScenePoint } from '../types/historical';
import { DEPUTIES, FACTIONS, HALL_HOTSPOTS, LOCATIONS, SUMMIT_HOTSPOTS } from '../data/conventionData';
import { seatPolarToXY } from '../utils/camera';

interface DirectoryDrawerProps {
  open: boolean;
  activeScene: SceneId;
  activeLocationId: LocationId;
  onClose: () => void;
  onSelectHotspot: (hotspot: HistoricalHotspot, point: ScenePoint) => void;
  onSelectDeputy: (deputy: DeputyRecord, point: ScenePoint) => void;
  isNight: boolean;
}

export function DirectoryDrawer({
  open,
  activeScene,
  activeLocationId,
  onClose,
  onSelectHotspot,
  onSelectDeputy,
  isNight,
}: DirectoryDrawerProps) {
  if (!open) return null;

  const hotspots =
    activeScene === 'hall'
      ? HALL_HOTSPOTS
      : activeScene === 'summit'
        ? SUMMIT_HOTSPOTS
        : activeScene === 'locations'
          ? (LOCATIONS.find((l) => l.id === activeLocationId) || LOCATIONS[0]).hotspots
          : [];

  return (
    <aside
      aria-label="فهرست عناصر قابل کاوش"
      className="fixed bottom-[66px] left-3 right-3 h-[35vh] supports-[height:100dvh]:h-[35dvh] max-h-[45vh] supports-[height:100dvh]:max-h-[45dvh] min-[901px]:top-16 min-[901px]:left-4 min-[901px]:right-auto min-[901px]:bottom-20 min-[901px]:h-auto min-[901px]:w-[300px] min-[901px]:max-w-[90vw] min-[901px]:max-h-none z-40 flex flex-col bg-[#1B1612]/95 backdrop-blur-md border border-[#B08D4F]/30 rounded-md min-[901px]:rounded-sm shadow-2xl overflow-hidden"
    >
      <div className="flex items-center justify-between px-3 min-[901px]:px-4 py-1.5 min-[901px]:py-3 border-b border-[#B08D4F]/20 shrink-0 touch-none">
        <h2 className="font-editorial text-[16px] min-[901px]:text-lg font-bold text-[#F6F0E6]">
          فهرست کاوش این صحنه
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن فهرست"
          className="flex items-center justify-center w-8 h-8 min-[901px]:w-auto min-[901px]:h-auto min-[901px]:p-1.5 -ml-1 text-[#C8BBA6] hover:text-[#F6F0E6] rounded-sm transition-colors shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="panel-scroll overflow-y-auto touch-pan-y overscroll-contain px-3 py-2 divide-y divide-[#F2EDE4]/8">
        {activeScene === 'deputies' ? (
          DEPUTIES.map((dep) => {
            const pt = seatPolarToXY(dep.angleDeg, dep.tier);
            const pctPoint: ScenePoint = {
              x: (pt.x / 1000) * 100,
              y: (pt.y / 620) * 100,
            };
            const fMeta = FACTIONS[dep.faction];
            return (
              <button
                key={dep.id}
                type="button"
                onClick={() => {
                  onSelectDeputy(dep, pctPoint);
                  onClose();
                }}
                className="w-full text-right px-2 py-2.5 hover:bg-[#B08D4F]/12 rounded-sm transition-colors"
              >
                <div className="text-[13px] font-medium text-[#F2EDE4]">
                  {dep.nameFa}
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#B5A892] mt-0.5">
                  <span style={{ color: fMeta.color }}>{fMeta.nameFa}</span>
                  <span className="font-french italic truncate">{dep.nameFr}</span>
                </div>
              </button>
            );
          })
        ) : (
          hotspots.map((spot) => {
            const pos =
              activeScene === 'hall' && isNight && spot.nightPosition
                ? spot.nightPosition
                : spot.position;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  onSelectHotspot(spot, pos);
                  onClose();
                }}
                className="w-full text-right px-2 py-2.5 hover:bg-[#B08D4F]/12 rounded-sm transition-colors"
              >
                <div className="text-[13px] font-medium text-[#F2EDE4]">
                  {spot.titleFa}
                </div>
                <div className="font-french text-[11.5px] italic text-[#AFA28E] mt-0.5 text-right">
                  {spot.titleFr}
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}

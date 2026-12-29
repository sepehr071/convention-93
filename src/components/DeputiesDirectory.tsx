import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { DeputyRecord, FactionId, ScenePoint } from '../types/historical';
import { DEPUTIES, FACTIONS } from '../data/conventionData';
import { countDeputiesByFaction, filterDeputies } from '../utils/deputies';
import { seatPolarToXY } from '../utils/camera';
import { DeputyPortrait } from './DeputyPortrait';

interface DeputiesDirectoryProps {
  open: boolean;
  onClose: () => void;
  selectedDeputyId: string | null;
  onSelectDeputy: (deputy: DeputyRecord, point: ScenePoint) => void;
  activeFactionFilter: FactionId | 'all';
  onFactionFilterChange: (filter: FactionId | 'all') => void;
}

const GROUP_FILTERS: { id: FactionId | 'all'; label: string }[] = [
  { id: 'all', label: 'همه' },
  { id: 'montagnards', label: 'مونتان‌یارها' },
  { id: 'plain', label: 'دشت' },
  { id: 'girondins', label: 'ژیروندن‌ها' },
  { id: 'uncertain', label: 'نامشخص' },
];

export function DeputiesDirectory({
  open,
  onClose,
  selectedDeputyId,
  onSelectDeputy,
  activeFactionFilter,
  onFactionFilterChange,
}: DeputiesDirectoryProps) {
  const [query, setQuery] = useState('');

  const counts = useMemo(() => countDeputiesByFaction(DEPUTIES), []);
  const filtered = useMemo(
    () => filterDeputies(DEPUTIES, query, activeFactionFilter),
    [query, activeFactionFilter]
  );

  if (!open) return null;

  return (
    <aside
      aria-label="فهرست جستجوپذیر نمایندگان کنوانسیون ملی"
      className={`fixed z-35 bottom-[66px] left-3 right-3 h-[35vh] supports-[height:100dvh]:h-[35dvh] max-h-[45vh] supports-[height:100dvh]:max-h-[45dvh] min-[901px]:top-16 min-[901px]:bottom-20 min-[901px]:left-4 min-[901px]:right-auto min-[901px]:h-auto min-[901px]:w-[312px] min-[901px]:max-w-[90vw] min-[901px]:max-h-none flex-col bg-[#1B1612]/94 backdrop-blur-md border border-[#B08D4F]/30 rounded-md min-[901px]:rounded-sm shadow-2xl overflow-hidden ${
        selectedDeputyId ? 'hidden min-[901px]:flex' : 'flex'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 px-3 min-[901px]:px-4 py-1.5 min-[901px]:pt-3.5 min-[901px]:pb-2.5 border-b border-[#B08D4F]/20 shrink-0 touch-none">
        <div className="flex min-[901px]:block items-baseline gap-2 min-w-0">
          <h2 className="font-editorial text-[16px] min-[901px]:text-lg font-bold text-[#F6F0E6] leading-tight truncate">
            فهرست نمایندگان
          </h2>
          <p className="text-[11px] text-[#AFA28E] tabular-nums shrink-0 min-[901px]:mt-0.5">
            {filtered.length} از {DEPUTIES.length} مدخل
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن فهرست نمایندگان"
          className="flex items-center justify-center w-8 h-8 min-[901px]:w-auto min-[901px]:h-auto min-[901px]:p-1.5 -ml-1 text-[#C8BBA6] hover:text-[#F6F0E6] hover:bg-[#F2EDE4]/10 rounded-sm transition-colors shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Search Field */}
      <div className="px-3 min-[901px]:px-3.5 py-2 min-[901px]:pt-3 min-[901px]:pb-2 space-y-1.5 min-[901px]:space-y-2 border-b border-[#F2EDE4]/10 shrink-0">
        <div className="relative flex items-center">
          <Search
            className="w-3.5 h-3.5 text-[#A89A84] absolute right-2.5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجوی نام فارسی یا فرانسوی..."
            aria-label="جستجوی نام نماینده"
            className="w-full pr-8 pl-2.5 py-1.5 text-[12.5px] bg-[#14100D] text-[#F2EDE4] placeholder:text-[#8E8271] border border-[#B08D4F]/25 rounded-sm focus-visible:outline-2 focus-visible:outline-[#B08D4F]"
          />
        </div>

        {/* Compact Political Group Filter Tabs */}
        <div className="flex flex-wrap gap-1" role="group" aria-label="فیلتر بر اساس جناح سیاسی">
          {GROUP_FILTERS.map((opt) => {
            const active = activeFactionFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => onFactionFilterChange(opt.id)}
                className={`px-2 py-1 text-[11px] rounded-sm transition-colors whitespace-nowrap tabular-nums ${
                  active
                    ? 'bg-[#B08D4F]/30 text-[#FAF4E8] font-medium'
                    : 'bg-[#F2EDE4]/5 text-[#B5A892] hover:text-[#F2EDE4]'
                }`}
              >
                {opt.label} ({counts[opt.id]})
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Deputy List */}
      <div className="panel-scroll flex-1 overflow-y-auto touch-pan-y overscroll-contain px-2 py-2 space-y-1">
        {filtered.length === 0 ? (
          <div className="px-4 py-8 text-center text-[12.5px] text-[#A89A84]">
            هیچ نماینده‌ای با این عبارت یافت نشد.
          </div>
        ) : (
          filtered.map((deputy) => {
            const faction = FACTIONS[deputy.faction];
            const active = selectedDeputyId === deputy.id;
            const pt = seatPolarToXY(deputy.angleDeg, deputy.tier);
            const pctPoint: ScenePoint = {
              x: (pt.x / 1000) * 100,
              y: (pt.y / 620) * 100,
            };

            return (
              <button
                key={deputy.id}
                type="button"
                onClick={() => onSelectDeputy(deputy, pctPoint)}
                aria-pressed={active}
                className={`w-full flex items-center gap-3 p-2 text-right rounded-sm border transition-colors ${
                  active
                    ? 'bg-[#B08D4F]/22 border-[#C8A15A]/55'
                    : 'border-transparent hover:bg-[#F2EDE4]/7 hover:border-[#B08D4F]/20'
                }`}
              >
                <DeputyPortrait deputy={deputy} variant="thumbnail" />

                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-medium text-[#F5EFE4] truncate">
                    {deputy.nameFa}
                  </div>
                  <div className="font-french text-[11.5px] italic text-[#B3A692] truncate text-right">
                    {deputy.nameFr}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-1.5 text-[10.5px] mt-0.5">
                    <span style={{ color: faction.color }}>
                      {faction.id === 'montagnards'
                        ? 'مونتان‌یار'
                        : faction.id === 'girondins'
                          ? 'ژیروندن'
                          : faction.id === 'plain'
                            ? 'دشت'
                            : 'نامشخص'}
                    </span>
                    <span className="text-[#786D5F]" aria-hidden="true">·</span>
                    <span className="text-[#9E9281]">
                      {deputy.portraitType === 'reconstruction'
                        ? 'بازسازی هنری'
                        : 'بدون تصویر'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}

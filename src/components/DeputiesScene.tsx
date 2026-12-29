import { useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { DEPUTIES, FACTIONS, SCENE_IMAGES } from '../data/conventionData';
import type { CameraState, DeputyRecord, FactionId, ScenePoint } from '../types/historical';
import { seatPolarToXY, type ViewportMetrics } from '../utils/camera';
import { SceneViewport } from './SceneViewport';
import { DeputiesDirectory } from './DeputiesDirectory';
import { DeputyPortrait } from './DeputyPortrait';

interface DeputiesSceneProps {
  camera: CameraState;
  onCameraChange: (next: CameraState) => void;
  selectedDeputyId: string | null;
  onSelectDeputy: (deputy: DeputyRecord, point: ScenePoint) => void;
  onUserInteract: () => void;
  onMetricsChange?: (metrics: ViewportMetrics) => void;
}

const FILTER_OPTIONS: { id: FactionId | 'all'; label: string }[] = [
  { id: 'all', label: 'همهٔ جناح‌ها' },
  { id: 'montagnards', label: 'مونتان‌یارها (چپ رئیس)' },
  { id: 'plain', label: 'دشت (میانه)' },
  { id: 'girondins', label: 'ژیروندن‌ها (راست رئیس)' },
];

/**
 * Generates deterministic seated crowd figure coordinates across the 19-bench semicircle
 * so refreshes never randomize assembly placement.
 */
function buildCrowdSeats(): { x: number; y: number; faction: FactionId; tier: number }[] {
  const seats: { x: number; y: number; faction: FactionId; tier: number }[] = [];
  for (let tier = 0; tier < 5; tier++) {
    const count = 18 + tier * 5;
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const angle = 8 + t * 164;
      if (Math.abs(angle - 90) < 3.4) continue;
      const faction: FactionId =
        angle < 72 ? 'montagnards' : angle > 108 ? 'girondins' : 'plain';
      const pt = seatPolarToXY(angle, tier);
      seats.push({ x: pt.x, y: pt.y, faction, tier });
    }
  }
  return seats;
}

export function DeputiesScene({
  camera,
  onCameraChange,
  selectedDeputyId,
  onSelectDeputy,
  onUserInteract,
  onMetricsChange,
}: DeputiesSceneProps) {
  const [filter, setFilter] = useState<FactionId | 'all'>('all');
  const [directoryOpen, setDirectoryOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1100 : true
  );
  const crowdSeats = useMemo(() => buildCrowdSeats(), []);

  return (
    <div className="relative w-full h-full bg-[#171310] overflow-hidden">
      {/* Persistent dimmed Convention hall backdrop so mobile panning never reveals empty edges */}
      <img
        src={SCENE_IMAGES.hallNight}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-22 scale-105"
      />
      {/* Subtle Segmented Political Faction Filter + Directory Toggle */}
      <div className="fixed top-24 md:top-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 p-1 bg-[#1A1511]/92 backdrop-blur-md border border-[#B08D4F]/28 rounded-sm max-w-[95vw] overflow-x-auto">
        <button
          type="button"
          onClick={() => setDirectoryOpen((v) => !v)}
          aria-expanded={directoryOpen}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] whitespace-nowrap shrink-0 rounded-sm transition-colors border focus-visible:outline-2 focus-visible:outline-[#B08D4F] ${
            directoryOpen
              ? 'bg-[#B08D4F]/25 text-[#FAF4E8] border-[#B08D4F]/55 font-medium'
              : 'bg-transparent text-[#DFC48A] border-[#B08D4F]/30 hover:bg-[#B08D4F]/15'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>فهرست و جستجو</span>
        </button>

        <span aria-hidden="true" className="w-px h-4 bg-[#B08D4F]/25 mx-0.5 shrink-0" />

        {FILTER_OPTIONS.map((opt) => {
          const active = filter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              aria-pressed={active}
              className={`px-3 py-1.5 text-[12px] whitespace-nowrap shrink-0 rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#B08D4F] ${
                active
                  ? 'bg-[#B08D4F]/30 text-[#FAF4E8] font-medium'
                  : 'text-[#BDB09B] hover:text-[#F2EDE4]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Collapsible Searchable Directory docked on the left */}
      <DeputiesDirectory
        open={directoryOpen}
        onClose={() => setDirectoryOpen(false)}
        selectedDeputyId={selectedDeputyId}
        onSelectDeputy={onSelectDeputy}
        activeFactionFilter={filter}
        onFactionFilterChange={setFilter}
      />

      <SceneViewport
        camera={camera}
        onCameraChange={onCameraChange}
        onUserInteract={onUserInteract}
        onMetricsChange={onMetricsChange}
        ariaLabel="چیدمان نمایندگان و گروه‌های سیاسی در نیم‌دایرهٔ کنوانسیون ملی"
        testId="deputies-viewport"
      >
        {({ midOffset }) => (
          <div className="relative w-full h-full flex items-center justify-center overflow-visible">
            <div
              data-scene-stage="true"
              className="relative w-full min-w-[1000px] md:min-w-0 max-w-[1060px] shrink-0 aspect-[1000/620] px-2 sm:px-6"
              style={{
                transform: `translate3d(${midOffset.x}px, ${midOffset.y}px, 0)`,
                transition: 'transform 180ms ease-out',
              }}
            >
              <svg
                viewBox="0 0 1000 620"
                className="w-full h-full"
                role="img"
                aria-label="نمودار نیم‌دایره‌ای جایگاه نمایندگان کنوانسیون ملی"
              >
                <defs>
                  <radialGradient id="floorGlow" cx="50%" cy="28%" r="65%">
                    <stop offset="0%" stopColor="#B08D4F" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#171310" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <rect width="1000" height="620" fill="url(#floorGlow)" />

                {/* Political Zone Sector Arcs */}
                <path
                  d="M 678 162 A 178 128 0 0 1 555 284 L 622 496 A 390 320 0 0 0 888 162 Z"
                  fill={FACTIONS.montagnards.color}
                  fillOpacity={filter === 'all' || filter === 'montagnards' ? 0.14 : 0.03}
                  stroke={FACTIONS.montagnards.color}
                  strokeOpacity="0.34"
                  strokeWidth="1"
                />

                <path
                  d="M 555 284 A 178 128 0 0 1 445 284 L 378 496 A 390 320 0 0 0 622 496 Z"
                  fill={FACTIONS.plain.color}
                  fillOpacity={filter === 'all' || filter === 'plain' ? 0.12 : 0.03}
                  stroke={FACTIONS.plain.color}
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />

                <path
                  d="M 445 284 A 178 128 0 0 1 322 162 L 112 162 A 390 320 0 0 0 378 496 Z"
                  fill={FACTIONS.girondins.color}
                  fillOpacity={filter === 'all' || filter === 'girondins' ? 0.14 : 0.03}
                  stroke={FACTIONS.girondins.color}
                  strokeOpacity="0.34"
                  strokeWidth="1"
                />

                {/* 19 Subtle Semicircular Bench Tiers (echoing Hugo's Book Three) */}
                {Array.from({ length: 19 }).map((_, idx) => {
                  const rx = 165 + idx * 12.2;
                  const ry = 114 + idx * 11.4;
                  return (
                    <path
                      key={idx}
                      d={`M ${500 - rx} 162 A ${rx} ${ry} 0 0 0 ${500 + rx} 162`}
                      fill="none"
                      stroke="#D8C8AB"
                      strokeWidth={idx % 4 === 0 ? 1 : 0.55}
                      strokeOpacity={idx % 4 === 0 ? 0.25 : 0.13}
                    />
                  );
                })}

                {/* Central aisle corridor */}
                <line x1="500" y1="274" x2="500" y2="540" stroke="#171310" strokeWidth="18" />
                <line
                  x1="500"
                  y1="274"
                  x2="500"
                  y2="540"
                  stroke="#B08D4F"
                  strokeOpacity="0.2"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* Seated assembly silhouettes */}
                {crowdSeats.map((s, idx) => {
                  const dimmed = filter !== 'all' && filter !== s.faction;
                  return (
                    <circle
                      key={idx}
                      cx={s.x}
                      cy={s.y}
                      r={2.8}
                      fill={FACTIONS[s.faction].color}
                      fillOpacity={dimmed ? 0.1 : 0.36}
                    />
                  );
                })}

                {/* Presidential Area & Tribune (Top Center facing South) */}
                <g transform="translate(500, 118)">
                  <rect
                    x="-102"
                    y="-26"
                    width="204"
                    height="58"
                    rx="2"
                    fill="#2A211A"
                    stroke="#B08D4F"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="-54"
                    y="34"
                    width="108"
                    height="24"
                    rx="2"
                    fill="#362A20"
                    stroke="#B08D4F"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  <text
                    x="0"
                    y="0"
                    textAnchor="middle"
                    fill="#F5EEE2"
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="Vazirmatn, sans-serif"
                  >
                    رئیس کنوانسیون
                  </text>
                  <text
                    x="0"
                    y="18"
                    textAnchor="middle"
                    fill="#BFB19A"
                    fontSize="10.5"
                    fontFamily="Vazirmatn, Georgia, serif"
                  >
                    Président (face à l’assemblée)
                  </text>
                  <text
                    x="0"
                    y="50"
                    textAnchor="middle"
                    fill="#D8B87A"
                    fontSize="11.5"
                    fontFamily="Vazirmatn, sans-serif"
                  >
                    تریبون خطابه
                  </text>
                </g>

                {/* Directional Orientation Labels */}
                <text
                  x="815"
                  y="114"
                  textAnchor="middle"
                  fill="#DF8F87"
                  fontSize="15"
                  fontWeight="700"
                  fontFamily="Vazirmatn, sans-serif"
                >
                  مونتان‌یارها (کوهستان)
                </text>
                <text
                  x="815"
                  y="135"
                  textAnchor="middle"
                  fill="#C8B4AA"
                  fontSize="11"
                  fontFamily="Vazirmatn, sans-serif"
                >
                  سمت چپ رئیس · راست تصویر
                </text>

                <text
                  x="185"
                  y="114"
                  textAnchor="middle"
                  fill="#8EBAE0"
                  fontSize="15"
                  fontWeight="700"
                  fontFamily="Vazirmatn, sans-serif"
                >
                  ژیروندن‌ها
                </text>
                <text
                  x="185"
                  y="135"
                  textAnchor="middle"
                  fill="#AABAC8"
                  fontSize="11"
                  fontFamily="Vazirmatn, sans-serif"
                >
                  سمت راست رئیس · چپ تصویر
                </text>

                <text
                  x="500"
                  y="562"
                  textAnchor="middle"
                  fill="#D8C29B"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="Vazirmatn, sans-serif"
                >
                  دشت / مرداب (La Plaine / Le Marais)
                </text>
                <text
                  x="500"
                  y="582"
                  textAnchor="middle"
                  fill="#A99F90"
                  fontSize="11"
                  fontFamily="Vazirmatn, sans-serif"
                >
                  ۱۹ ردیف نیمکت نیم‌دایره — روی هر نماینده کلیک کنید تا پرونده و تصویر باز شود
                </text>
              </svg>

              {/* Clickable Individual Deputy Portrait Medallions */}
              <div className="absolute inset-0">
                {DEPUTIES.map((deputy) => {
                  const pt = seatPolarToXY(deputy.angleDeg, deputy.tier);
                  const pctPoint: ScenePoint = {
                    x: (pt.x / 1000) * 100,
                    y: (pt.y / 620) * 100,
                  };
                  const active = selectedDeputyId === deputy.id;
                  const dimmed =
                    (filter !== 'all' &&
                      deputy.faction !== filter &&
                      deputy.faction !== 'uncertain') ||
                    Boolean(selectedDeputyId && selectedDeputyId !== deputy.id);
                  const fColor = FACTIONS[deputy.faction].color;
                  const hasPortrait = Boolean(
                    deputy.portrait && deputy.portraitType !== 'unavailable'
                  );
                  const invScale = 1 / Math.max(camera.zoom, 1);

                  return (
                    <button
                      key={deputy.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectDeputy(deputy, pctPoint);
                      }}
                      aria-label={`${deputy.nameFa} — ${deputy.nameFr}`}
                      aria-pressed={active}
                      style={{
                        left: `${pctPoint.x}%`,
                        top: `${pctPoint.y}%`,
                        transform: `translate(-50%, -50%) scale(${invScale.toFixed(4)})`,
                      }}
                      className={`group absolute z-20 flex flex-col items-center focus-visible:outline-2 focus-visible:outline-[#D8B87A] transition-opacity duration-200 ${
                        active
                          ? 'opacity-100 z-30'
                          : dimmed
                            ? 'opacity-30 hover:opacity-95'
                            : 'opacity-100'
                      }`}
                    >
                      <span
                        className={`relative overflow-hidden flex items-center justify-center rounded-full shadow-lg transition-transform duration-200 ${
                          hasPortrait
                            ? active
                              ? 'w-12 h-12 border-2 border-[#FBF6EC] scale-115'
                              : 'w-10 h-10 border-2 group-hover:scale-115'
                            : active
                              ? 'w-8 h-8 border-2 border-[#FBF6EC] scale-115'
                              : deputy.certainty === 'uncertain'
                                ? 'w-7 h-7 border-2 border-dashed border-[#B7AFA3] group-hover:scale-110'
                                : 'w-7 h-7 border-[1.5px] border-[#EFE7D8]/85 group-hover:scale-115'
                        }`}
                        style={{
                          backgroundColor: hasPortrait ? '#241E19' : fColor,
                          borderColor: active ? '#FBF6EC' : fColor,
                          boxShadow: active ? `0 0 22px ${fColor}` : '0 2px 10px rgba(0,0,0,0.45)',
                        }}
                      >
                        <DeputyPortrait deputy={deputy} variant="medallion" />
                      </span>

                      <span
                        className={`mt-1 px-1.5 py-0.5 text-[10.5px] whitespace-nowrap rounded-sm border bg-[#16120E]/92 text-[#F5EEE2] shadow transition-all ${
                          active
                            ? 'border-[#D8B87A]/80 font-medium'
                            : 'border-[#B08D4F]/25 opacity-90 group-hover:opacity-100'
                        }`}
                      >
                        {deputy.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </SceneViewport>
    </div>
  );
}

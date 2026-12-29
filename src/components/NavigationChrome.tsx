import { Sun, Moon, RotateCcw, Plus, Minus, Eye, EyeOff, List } from 'lucide-react';
import type { LightingMode, SceneId } from '../types/historical';

interface NavigationChromeProps {
  activeScene: SceneId;
  onSceneChange: (scene: SceneId) => void;
  lightingMode: LightingMode;
  onLightingChange: (mode: LightingMode) => void;
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetOverview: () => void;
  showHotspots: boolean;
  onToggleHotspots: () => void;
  onToggleDirectory: () => void;
  directoryOpen: boolean;
}

const SCENE_TABS: { id: SceneId; label: string }[] = [
  { id: 'hall', label: 'تالار کنوانسیون' },
  { id: 'deputies', label: 'نمایندگان' },
  { id: 'locations', label: 'دو مکان' },
  { id: 'summit', label: 'قلهٔ تاریخ' },
];

export function NavigationChrome({
  activeScene,
  onSceneChange,
  lightingMode,
  onLightingChange,
  zoom,
  onZoomIn,
  onZoomOut,
  onResetOverview,
  showHotspots,
  onToggleHotspots,
  onToggleDirectory,
  directoryOpen,
}: NavigationChromeProps) {
  return (
    <>
      {/* Minimal Museum Top Bar (3 concise zones, single row) */}
      <header className="fixed top-0 inset-x-0 z-30 h-14 px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8 bg-gradient-to-b from-[#14110E]/92 via-[#14110E]/72 to-transparent pointer-events-none">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => {
            onSceneChange('hall');
            onResetOverview();
          }}
          className="pointer-events-auto font-editorial text-lg sm:text-xl font-bold text-[#F6F0E6] tracking-normal whitespace-nowrap shrink-0 hover:text-[#DFC48A] transition-colors focus-visible:outline-2 focus-visible:outline-[#B08D4F]"
        >
          کنوانسیون ملی — نودوسه
        </button>

        {/* Zone 2: Four Interconnected Scenes */}
        <nav
          aria-label="صحنه‌های اصلی کاوش"
          className="pointer-events-auto hidden md:flex items-center gap-6 text-[13.5px]"
        >
          {SCENE_TABS.map((tab) => {
            const active = activeScene === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onSceneChange(tab.id)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#B08D4F] ${
                  active
                    ? 'text-[#F6F0E6] font-medium'
                    : 'text-[#C4B8A4] hover:text-[#F2EDE4]'
                }`}
              >
                {tab.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="block h-[1.5px] bg-[#C8A15A] absolute bottom-0 inset-x-0"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Index Directory Action */}
        <div className="pointer-events-auto flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleDirectory}
            aria-expanded={directoryOpen}
            aria-label="فهرست عناصر و راهنما"
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-[12.5px] border rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B08D4F] ${
              directoryOpen
                ? 'bg-[#B08D4F]/25 text-[#F6F0E6] border-[#B08D4F]/60'
                : 'bg-[#1D1814]/80 text-[#E6DDD0] border-[#B08D4F]/30 hover:border-[#B08D4F]/60'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">فهرست کاوش</span>
          </button>
        </div>
      </header>

      {/* Mobile Scene Switcher Row (compact, stays well within 15% mobile height) */}
      <nav
        aria-label="ناوبری صحنه‌ها در موبایل"
        className="md:hidden fixed top-14 inset-x-0 z-30 flex items-center justify-around gap-1 px-2 py-1.5 bg-[#14110E]/82 backdrop-blur-sm border-b border-[#B08D4F]/18"
      >
        {SCENE_TABS.map((tab) => {
          const active = activeScene === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSceneChange(tab.id)}
              className={`px-2 py-1 text-[11.5px] whitespace-nowrap shrink-0 rounded-sm transition-colors ${
                active
                  ? 'text-[#F6F0E6] bg-[#B08D4F]/25 font-medium'
                  : 'text-[#BDB19C]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Quiet Bottom Exploration Controls */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 max-w-[96vw] flex items-center gap-1 sm:gap-1.5 px-2 py-1.5 bg-[#1B1612]/88 backdrop-blur-md border border-[#B08D4F]/28 rounded-sm shadow-xl">
        {/* Return to Overview */}
        <button
          type="button"
          onClick={onResetOverview}
          aria-label="بازگشت به نمای کلی"
          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-[12px] text-[#F2EDE4] hover:bg-[#B08D4F]/20 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B08D4F]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">بازگشت به نمای کلی</span>
        </button>

        <span aria-hidden="true" className="w-px h-5 bg-[#B08D4F]/25" />

        {/* Zoom Controls */}
        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={onZoomOut}
            disabled={zoom <= 1.01}
            aria-label="دورنمایی"
            className="p-1.5 text-[#E6DDD0] hover:bg-[#F2EDE4]/10 disabled:opacity-35 rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#B08D4F]"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="px-1.5 text-[11.5px] text-[#C8BBA6] tabular-nums min-w-[40px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={onZoomIn}
            disabled={zoom >= 3.19}
            aria-label="بزرگ‌نمایی"
            className="p-1.5 text-[#E6DDD0] hover:bg-[#F2EDE4]/10 disabled:opacity-35 rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#B08D4F]"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Toggle Hotspots */}
        <span aria-hidden="true" className="w-px h-5 bg-[#B08D4F]/25" />
        <button
          type="button"
          onClick={onToggleHotspots}
          aria-pressed={showHotspots}
          aria-label={showHotspots ? 'پنهان کردن نشانگرهای تعاملی' : 'نمایش نشانگرهای تعاملی'}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] text-[#E6DDD0] hover:bg-[#F2EDE4]/10 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B08D4F]"
        >
          {showHotspots ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span className="hidden md:inline">{showHotspots ? 'نشانگرها' : 'نمای خام'}</span>
        </button>

        {/* Day / Night Lighting Switch (Visible in Convention Hall scene) */}
        {activeScene === 'hall' && (
          <>
            <span aria-hidden="true" className="w-px h-5 bg-[#B08D4F]/25" />
            <div className="flex items-center bg-[#120F0C]/70 p-0.5 rounded-sm shrink-0">
              <button
                type="button"
                onClick={() => onLightingChange('day')}
                aria-pressed={lightingMode === 'day'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B08D4F] ${
                  lightingMode === 'day'
                    ? 'bg-[#B08D4F]/30 text-[#FBF6EC] font-medium'
                    : 'text-[#B5A892] hover:text-[#F2EDE4]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>روز</span>
              </button>
              <button
                type="button"
                onClick={() => onLightingChange('night')}
                aria-pressed={lightingMode === 'night'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B08D4F] ${
                  lightingMode === 'night'
                    ? 'bg-[#3A5F7D]/45 text-[#E8F4FC] font-medium'
                    : 'text-[#B5A892] hover:text-[#F2EDE4]'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>شب</span>
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

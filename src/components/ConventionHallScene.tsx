import { useState } from 'react';
import { HALL_HOTSPOTS, SCENE_IMAGES } from '../data/conventionData';
import type {
  CameraState,
  HistoricalHotspot,
  LightingMode,
  ScenePoint,
} from '../types/historical';
import { SceneViewport } from './SceneViewport';
import { HotspotPin } from './HotspotPin';
import type { ViewportMetrics } from '../utils/camera';

interface ConventionHallSceneProps {
  camera: CameraState;
  onCameraChange: (next: CameraState) => void;
  lightingMode: LightingMode;
  showHotspots: boolean;
  selectedHotspotId: string | null;
  onSelectHotspot: (hotspot: HistoricalHotspot, point: ScenePoint) => void;
  onUserInteract: () => void;
  onMetricsChange?: (metrics: ViewportMetrics) => void;
  showIntroCaption: boolean;
}

/**
 * Primary establishing shot of the National Convention hall (Salle des Machines, Tuileries).
 * Uses layered parallax depth:
 * 1. Base architectural painting layer (Day & Night crossfaded smoothly)
 * 2. Atmospheric daylight rays / blueish night torchlight glow layer
 * 3. Swaying subtle tricolour drape accent & architectural vignette
 * 4. Interactive hotspots locked to exact 16:9 image stage coordinates
 * 5. Foreground classical framing pilasters (strongest parallax depth)
 */
export function ConventionHallScene({
  camera,
  onCameraChange,
  lightingMode,
  showHotspots,
  selectedHotspotId,
  onSelectHotspot,
  onUserInteract,
  onMetricsChange,
  showIntroCaption,
}: ConventionHallSceneProps) {
  const [dayError, setDayError] = useState(false);
  const [nightError, setNightError] = useState(false);
  const isNight = lightingMode === 'night';

  return (
    <SceneViewport
      camera={camera}
      onCameraChange={onCameraChange}
      onUserInteract={onUserInteract}
      onMetricsChange={onMetricsChange}
      ariaLabel="تالار کنوانسیون ملی — نمای سه‌رخ گسترده"
      testId="convention-hall-viewport"
    >
      {({ bgOffset, midOffset, fgOffset }) => (
        <div className="relative w-full h-full flex items-center justify-center bg-[#14110E] overflow-visible">
          {/* Aspect-locked 16:9 architectural stage so hotspots never drift off painted details */}
          <div
            data-scene-stage="true"
            className="relative w-full aspect-[16/9] min-h-full max-w-none shrink-0"
            style={{
              width: 'max(100%, 177.78vh)',
              transform: `translate3d(${bgOffset.x}px, ${bgOffset.y}px, 0)`,
              transition: 'transform 180ms ease-out',
            }}
          >
            {/* Layer 1A: Daytime Architectural Painting */}
            {!dayError ? (
              <img
                src={SCENE_IMAGES.hallDay}
                alt="نمای روزانهٔ تالار کنوانسیون ملی در کاخ تویلری، بازسازی بر اساس کتاب سوم رمان نودوسه"
                referrerPolicy="no-referrer"
                onError={() => setDayError(true)}
                draggable={false}
                className={`absolute inset-0 w-full h-full object-cover scale-[1.06] transition-opacity duration-700 ${
                  isNight ? 'opacity-0' : 'opacity-100'
                }`}
              />
            ) : (
              <div
                className={`absolute inset-0 bg-gradient-to-b from-[#3A3128] via-[#2A231C] to-[#1A1612] transition-opacity duration-700 ${
                  isNight ? 'opacity-0' : 'opacity-100'
                }`}
              />
            )}

            {/* Layer 1B: Nighttime Blueish-Torch Architectural Painting */}
            {!nightError ? (
              <img
                src={SCENE_IMAGES.hallNight}
                alt="نمای شبانهٔ تالار کنوانسیون ملی با مشعل‌های آبی‌رنگ"
                referrerPolicy="no-referrer"
                onError={() => setNightError(true)}
                draggable={false}
                className={`absolute inset-0 w-full h-full object-cover scale-[1.06] transition-opacity duration-700 ${
                  isNight ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ) : (
              <div
                className={`absolute inset-0 bg-gradient-to-b from-[#17212B] via-[#12161B] to-[#0D0E11] transition-opacity duration-700 ${
                  isNight ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}

            {/* Layer 2: Atmospheric Light Shafts (Day) & Flickering Blueish Torch Glows (Night) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                transform: `translate3d(${midOffset.x - bgOffset.x}px, ${midOffset.y - bgOffset.y}px, 0)`,
                transition: 'transform 180ms ease-out',
              }}
            >
              {/* Soft Parisian daylight diagonal wash */}
              <div
                className={`absolute inset-0 transition-opacity duration-700 ${
                  isNight ? 'opacity-0' : 'opacity-100'
                }`}
                style={{
                  background:
                    'linear-gradient(125deg, rgba(246, 236, 214, 0.14) 0%, rgba(246, 236, 214, 0.04) 36%, transparent 62%), linear-gradient(235deg, rgba(246, 236, 214, 0.1) 0%, transparent 45%)',
                }}
              />

              {/* Subtle flickering pale-blue torchlight aura layer in Night Mode */}
              {isNight && (
                <div className="absolute inset-0">
                  {[
                    { x: 18, y: 36 },
                    { x: 32, y: 31 },
                    { x: 46, y: 29 },
                    { x: 92, y: 34 },
                    { x: 89, y: 47 },
                  ].map((t, idx) => (
                    <span
                      key={idx}
                      className="animate-torch absolute -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full"
                      style={{
                        left: `${t.x}%`,
                        top: `${t.y}%`,
                        animationDelay: `${idx * 0.5}s`,
                        background:
                          'radial-gradient(circle, rgba(130,192,235,0.22) 0%, rgba(65,120,165,0.08) 45%, transparent 72%)',
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Subtle edge vignette keeping focus on central chamber without darkening architecture */}
              <div
                className="absolute inset-0"
                style={{
                  background: isNight
                    ? 'radial-gradient(ellipse at 54% 48%, transparent 52%, rgba(10,12,16,0.52) 100%)'
                    : 'radial-gradient(ellipse at 50% 48%, transparent 58%, rgba(24,19,14,0.34) 100%)',
                }}
              />
            </div>

            {/* Layer 3: Subtle Foreground Architectural Frame (strongest parallax depth) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1600 900"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
              style={{
                transform: `translate3d(${fgOffset.x - bgOffset.x}px, ${fgOffset.y - bgOffset.y}px, 0)`,
                transition: 'transform 180ms ease-out',
              }}
            >
              <defs>
                <linearGradient id="fgShadowL" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0E0B09" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#0E0B09" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="fgShadowR" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#0E0B09" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#0E0B09" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Soft outer framing edge columns suggesting viewer standing in upper gallery */}
              <rect x="0" y="0" width="90" height="900" fill="url(#fgShadowL)" />
              <rect x="1510" y="0" width="90" height="900" fill="url(#fgShadowR)" />
              {/* Whisper-thin architectural brass border */}
              <line x1="0" y1="896" x2="1600" y2="896" stroke="#B08D4F" strokeOpacity="0.16" strokeWidth="2" />
            </svg>

            {/* Layer 4: Interactive Hotspots locked to active painting perspective */}
            {showHotspots && (
              <div className="absolute inset-0 z-20">
                {HALL_HOTSPOTS.map((spot) => {
                  const pos = isNight && spot.nightPosition ? spot.nightPosition : spot.position;
                  return (
                    <HotspotPin
                      key={spot.id}
                      hotspot={spot}
                      position={pos}
                      active={selectedHotspotId === spot.id}
                      dimmed={Boolean(selectedHotspotId && selectedHotspotId !== spot.id)}
                      zoom={camera.zoom}
                      onClick={onSelectHotspot}
                      nightMode={isNight}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* Quiet Unobtrusive Establishing Caption (fades gracefully once exploring) */}
          {showIntroCaption && camera.zoom < 1.05 && !selectedHotspotId && (
            <div className="pointer-events-none fixed bottom-[66px] min-[901px]:bottom-16 right-3 left-3 min-[901px]:right-6 min-[901px]:left-auto min-[901px]:max-w-[340px] z-20 text-right bg-[#181410]/86 backdrop-blur-md p-3 min-[901px]:p-5 rounded-md min-[901px]:rounded-sm border border-[#B08D4F]/28 shadow-xl">
              <p className="text-[11px] text-[#D8B87A] mb-0.5 min-[901px]:mb-1">
                تالار ماشین‌ها، کاخ تویلری · مه ۱۷۹۳
              </p>
              <h1 className="font-editorial text-[17px] min-[901px]:text-[26px] font-bold text-[#F8F2E8] leading-snug">
                تالار کنوانسیون ملی
              </h1>
              <p className="text-[14px] min-[901px]:text-[12.5px] text-[#DDD3C3] leading-[1.55] min-[901px]:leading-relaxed mt-0.5 min-[901px]:mt-1">
                برای کاوش معماری، تریبون، مجسمه‌ها و پرچم‌ها روی نشانگرها کلیک کنید یا با چرخ ماوس نزدیک‌تر شوید.
              </p>
            </div>
          )}
        </div>
      )}
    </SceneViewport>
  );
}

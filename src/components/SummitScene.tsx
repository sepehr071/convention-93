import { useState } from 'react';
import { SCENE_IMAGES, SUMMIT_HOTSPOTS } from '../data/conventionData';
import type { CameraState, HistoricalHotspot, ScenePoint } from '../types/historical';
import { SceneViewport } from './SceneViewport';
import { HotspotPin } from './HotspotPin';
import type { ViewportMetrics } from '../utils/camera';

interface SummitSceneProps {
  camera: CameraState;
  onCameraChange: (next: CameraState) => void;
  showHotspots: boolean;
  selectedHotspotId: string | null;
  onSelectHotspot: (hotspot: HistoricalHotspot, point: ScenePoint) => void;
  onEnterHall: () => void;
  onUserInteract: () => void;
  onMetricsChange?: (metrics: ViewportMetrics) => void;
}

/**
 * Victor Hugo's opening metaphor from Book Three of Ninety-Three:
 * The National Convention as an immense summit rising through the clouds of history.
 */
export function SummitScene({
  camera,
  onCameraChange,
  showHotspots,
  selectedHotspotId,
  onSelectHotspot,
  onEnterHall,
  onUserInteract,
  onMetricsChange,
}: SummitSceneProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative w-full h-full bg-[#1B1F23]">
      <SceneViewport
        camera={camera}
        onCameraChange={onCameraChange}
        onUserInteract={onUserInteract}
        onMetricsChange={onMetricsChange}
        ariaLabel="قلهٔ تاریخ — استعارهٔ ویکتور هوگو از کنوانسیون ملی"
        testId="summit-viewport"
      >
        {({ bgOffset, fgOffset }) => (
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
              {!imgFailed ? (
                <img
                  src={SCENE_IMAGES.summit}
                  alt="قلهٔ تاریخ — حکاکی الهام‌گرفته از استعارهٔ ویکتور هوگو"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  draggable={false}
                  className="w-full h-full object-cover scale-[1.11]"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-b from-[#495159] via-[#2C3136] to-[#1A1D20]" />
              )}

              {/* Drifting engraved mist layers (compositor-only transforms) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] overflow-hidden"
                style={{
                  transform: `translate3d(${fgOffset.x - bgOffset.x}px, ${fgOffset.y - bgOffset.y}px, 0)`,
                  transition: 'transform 180ms ease-out',
                }}
              >
                <div
                  className="animate-drift-slow absolute inset-x-[-10%] bottom-0 h-full opacity-35"
                  style={{
                    background:
                      'radial-gradient(ellipse at 30% 70%, rgba(236,231,222,0.55) 0%, transparent 62%), radial-gradient(ellipse at 72% 85%, rgba(226,220,210,0.42) 0%, transparent 58%)',
                  }}
                />
                <div
                  className="animate-drift-reverse absolute inset-x-[-10%] bottom-[-8%] h-[85%] opacity-28"
                  style={{
                    background:
                      'radial-gradient(ellipse at 55% 65%, rgba(215,212,206,0.5) 0%, transparent 55%)',
                  }}
                />
              </div>

              {/* Quiet dark gradient for foreground typography legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(19,21,23,0.72) 0%, rgba(19,21,23,0.12) 45%, rgba(19,21,23,0.35) 100%)',
                }}
              />

              {showHotspots && (
                <div className="absolute inset-0 z-20">
                  {SUMMIT_HOTSPOTS.map((spot) => (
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

      {/* Restrained Literary Framing & Enter Hall CTA */}
      {!selectedHotspotId && (
        <div className="fixed bottom-[66px] min-[901px]:bottom-16 right-3 left-3 min-[901px]:right-6 min-[901px]:left-auto min-[901px]:max-w-md z-20 text-right bg-[#181B1E]/86 backdrop-blur-md border border-[#C8BBA6]/28 p-3 min-[901px]:p-5 rounded-md min-[901px]:rounded-sm shadow-xl">
          <p className="text-[11px] text-[#D8B87A] mb-0.5 min-[901px]:mb-1">
            استعارهٔ آغازین کتاب سوم · ویکتور هوگو
          </p>
          <h1 className="font-editorial text-[17px] min-[901px]:text-2xl font-bold text-[#F6F0E6] leading-snug">
            کنوانسیون به‌مثابهٔ قلهٔ تاریخ
          </h1>
          <p className="text-[14px] min-[901px]:text-[12.5px] text-[#DBD4C8] leading-[1.55] min-[901px]:leading-relaxed mt-0.5 min-[901px]:mt-2">
            هوگو پیش از گشودن درهای تالار، از ما می‌خواهد از دوردست به این مقطع همچون کوهی سر به ابر بنگریم؛ سپس وارد صحن واقعی تالار شویم.
          </p>
          <button
            type="button"
            onClick={onEnterHall}
            className="mt-2 min-[901px]:mt-3.5 px-3 min-[901px]:px-4 py-1.5 min-[901px]:py-2 text-[12.5px] font-medium bg-[#B08D4F]/28 hover:bg-[#B08D4F]/42 text-[#FAF4E8] border border-[#C8A15A]/55 rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#D8B87A]"
          >
            ورود به تالار کنوانسیون
          </button>
        </div>
      )}
    </div>
  );
}

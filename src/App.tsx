import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  CameraState,
  DeputyRecord,
  HistoricalHotspot,
  LightingMode,
  LocationId,
  SceneId,
  ScenePoint,
} from './types/historical';
import {
  clampCamera,
  computeFocusCamera,
  OVERVIEW_CAMERA,
  type ViewportMetrics,
} from './utils/camera';
import { ConventionHallScene } from './components/ConventionHallScene';
import { DeputiesScene } from './components/DeputiesScene';
import { LocationsScene } from './components/LocationsScene';
import { SummitScene } from './components/SummitScene';
import { InfoPanel } from './components/InfoPanel';
import { NavigationChrome } from './components/NavigationChrome';
import { DirectoryDrawer } from './components/DirectoryDrawer';

function getInitialScene(): SceneId {
  if (typeof window === 'undefined') return 'hall';
  const param = new URLSearchParams(window.location.search).get('scene');
  if (param === 'summit' || param === 'locations' || param === 'deputies' || param === 'hall') {
    return param;
  }
  return 'hall';
}

export default function App() {
  const [activeScene, setActiveScene] = useState<SceneId>(getInitialScene);
  const [lightingMode, setLightingMode] = useState<LightingMode>('day');
  const [activeLocationId, setActiveLocationId] = useState<LocationId>('manege');
  const [camera, setCamera] = useState<CameraState>(OVERVIEW_CAMERA);
  const [selectedHotspot, setSelectedHotspot] = useState<HistoricalHotspot | null>(null);
  const [selectedDeputy, setSelectedDeputy] = useState<DeputyRecord | null>(null);
  const [showHotspots, setShowHotspots] = useState(true);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Remembers the parent/overview camera position prior to opening a zoomed-in detail view,
  // so clicking × returns directly to that view even if the user switched between multiple items.
  const previousCameraRef = useRef<CameraState>(OVERVIEW_CAMERA);
  const sceneMetricsRef = useRef<ViewportMetrics | undefined>(undefined);
  const hasActiveDetail = Boolean(selectedHotspot || selectedDeputy);

  const handleMetricsChange = useCallback((next: ViewportMetrics) => {
    sceneMetricsRef.current = next;
  }, []);

  const handleResetOverview = useCallback(() => {
    previousCameraRef.current = OVERVIEW_CAMERA;
    setCamera(OVERVIEW_CAMERA);
    setSelectedHotspot(null);
    setSelectedDeputy(null);
  }, []);

  const handleSceneChange = useCallback((scene: SceneId) => {
    setActiveScene(scene);
    previousCameraRef.current = OVERVIEW_CAMERA;
    setCamera(OVERVIEW_CAMERA);
    setSelectedHotspot(null);
    setSelectedDeputy(null);
    setDirectoryOpen(false);
  }, []);

  const handleSelectHotspot = useCallback(
    (hotspot: HistoricalHotspot, point: ScenePoint) => {
      setHasInteracted(true);
      if (!hasActiveDetail) {
        previousCameraRef.current = camera;
      }
      setSelectedDeputy(null);
      setSelectedHotspot(hotspot);
      // Offset slightly to the left on desktop RTL (> 900px) so the right-docked info panel leaves the focused element clearly visible.
      const isDesktop = typeof window !== 'undefined' && window.innerWidth > 900;
      const panelOffset = isDesktop ? -12 : 0;
      setCamera(computeFocusCamera(point, hotspot.focusZoom, panelOffset, sceneMetricsRef.current));
    },
    [camera, hasActiveDetail]
  );

  const handleSelectDeputy = useCallback(
    (deputy: DeputyRecord, point: ScenePoint) => {
      setHasInteracted(true);
      if (!hasActiveDetail) {
        previousCameraRef.current = camera;
      }
      setSelectedHotspot(null);
      setSelectedDeputy(deputy);
      const isWideDesktop = typeof window !== 'undefined' && window.innerWidth >= 1100;
      const isDesktop = typeof window !== 'undefined' && window.innerWidth > 900;
      const panelOffset = isWideDesktop ? -2 : isDesktop ? -11 : 0;
      setCamera(computeFocusCamera(point, 1.9, panelOffset, sceneMetricsRef.current));
    },
    [camera, hasActiveDetail]
  );

  const handleLocationChange = useCallback((id: LocationId) => {
    setActiveLocationId(id);
    previousCameraRef.current = OVERVIEW_CAMERA;
    setSelectedHotspot(null);
    setCamera(OVERVIEW_CAMERA);
  }, []);

  const handleZoomIn = useCallback(() => {
    setHasInteracted(true);
    setCamera((prev) => clampCamera({ ...prev, zoom: prev.zoom + 0.35 }, sceneMetricsRef.current));
  }, []);

  const handleZoomOut = useCallback(() => {
    setCamera((prev) => clampCamera({ ...prev, zoom: prev.zoom - 0.35 }, sceneMetricsRef.current));
  }, []);

  // Complete close-and-return: dismisses the active detail view and smoothly restores
  // the previous overview or parent camera without altering unrelated scene state.
  const handleClosePanel = useCallback(() => {
    setSelectedHotspot(null);
    setSelectedDeputy(null);
    setCamera(clampCamera(previousCameraRef.current, sceneMetricsRef.current));
  }, []);

  // Keyboard shortcuts: Escape closes active detail/panel and returns to previous view, +/- zoom
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (directoryOpen) {
          setDirectoryOpen(false);
        } else if (selectedHotspot || selectedDeputy) {
          handleClosePanel();
        }
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-') {
        handleZoomOut();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [directoryOpen, selectedHotspot, selectedDeputy, handleClosePanel, handleZoomIn, handleZoomOut]);

  return (
    <main
      className="relative w-screen h-screen supports-[height:100dvh]:h-[100dvh] overflow-hidden overscroll-none bg-[#181512] text-[#F2EDE4]"
      data-scene={activeScene}
      data-lighting={lightingMode}
    >
      <NavigationChrome
        activeScene={activeScene}
        onSceneChange={handleSceneChange}
        lightingMode={lightingMode}
        onLightingChange={(mode) => {
          setLightingMode(mode);
          setCamera(OVERVIEW_CAMERA);
          setSelectedHotspot(null);
        }}
        zoom={camera.zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onResetOverview={handleResetOverview}
        showHotspots={showHotspots}
        onToggleHotspots={() => setShowHotspots((v) => !v)}
        onToggleDirectory={() => setDirectoryOpen((v) => !v)}
        directoryOpen={directoryOpen}
      />

      {/* Active Historical Scene */}
      {activeScene === 'hall' && (
        <ConventionHallScene
          camera={camera}
          onCameraChange={setCamera}
          lightingMode={lightingMode}
          showHotspots={showHotspots}
          selectedHotspotId={selectedHotspot?.id ?? null}
          onSelectHotspot={handleSelectHotspot}
          onUserInteract={() => setHasInteracted(true)}
          onMetricsChange={handleMetricsChange}
          showIntroCaption={!hasInteracted}
        />
      )}

      {activeScene === 'deputies' && (
        <DeputiesScene
          camera={camera}
          onCameraChange={setCamera}
          selectedDeputyId={selectedDeputy?.id ?? null}
          onSelectDeputy={handleSelectDeputy}
          onUserInteract={() => setHasInteracted(true)}
          onMetricsChange={handleMetricsChange}
        />
      )}

      {activeScene === 'locations' && (
        <LocationsScene
          camera={camera}
          onCameraChange={setCamera}
          activeLocationId={activeLocationId}
          onLocationChange={handleLocationChange}
          showHotspots={showHotspots}
          selectedHotspotId={selectedHotspot?.id ?? null}
          onSelectHotspot={handleSelectHotspot}
          onUserInteract={() => setHasInteracted(true)}
          onMetricsChange={handleMetricsChange}
        />
      )}

      {activeScene === 'summit' && (
        <SummitScene
          camera={camera}
          onCameraChange={setCamera}
          showHotspots={showHotspots}
          selectedHotspotId={selectedHotspot?.id ?? null}
          onSelectHotspot={handleSelectHotspot}
          onEnterHall={() => handleSceneChange('hall')}
          onUserInteract={() => setHasInteracted(true)}
          onMetricsChange={handleMetricsChange}
        />
      )}

      <DirectoryDrawer
        open={directoryOpen}
        activeScene={activeScene}
        activeLocationId={activeLocationId}
        onClose={() => setDirectoryOpen(false)}
        onSelectHotspot={handleSelectHotspot}
        onSelectDeputy={handleSelectDeputy}
        isNight={lightingMode === 'night'}
      />

      <InfoPanel
        hotspot={selectedHotspot}
        deputy={selectedDeputy}
        onClose={handleClosePanel}
        onReturnOverview={handleResetOverview}
      />
    </main>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import type { CameraState, ScenePoint } from '../types/historical';
import {
  canPanAtZoom,
  clampCamera,
  computeParallaxOffset,
  getPanBounds,
  pinchCamera,
  zoomAroundPoint,
  type ViewportMetrics,
} from '../utils/camera';

interface SceneViewportProps {
  camera: CameraState;
  onCameraChange: (next: CameraState) => void;
  onUserInteract?: () => void;
  onMetricsChange?: (metrics: ViewportMetrics) => void;
  /** Optional subtle foreground/background parallax consumer */
  children: (parallax: {
    bgOffset: { x: number; y: number };
    midOffset: { x: number; y: number };
    fgOffset: { x: number; y: number };
  }) => React.ReactNode;
  ariaLabel: string;
  testId?: string;
}

interface TrackedPointer {
  x: number;
  y: number;
  pointerType: string;
}

interface DragGesture {
  pointerId: number;
  pointerType: string;
  startX: number;
  startY: number;
  startPanX: number;
  startPanY: number;
  startZoom: number;
  moved: boolean;
  captured: boolean;
}

interface PinchGesture {
  startDistance: number;
  startMidPx: { x: number; y: number };
  startCamera: CameraState;
}

function measureStageMetrics(container: HTMLElement | null): ViewportMetrics {
  if (!container) {
    return { viewportWidth: 1, viewportHeight: 1, contentWidth: 1, contentHeight: 1 };
  }
  const viewportWidth = container.clientWidth || 1;
  const viewportHeight = container.clientHeight || 1;
  const stage = container.querySelector<HTMLElement>('[data-scene-stage="true"]');
  if (!stage) {
    return {
      viewportWidth,
      viewportHeight,
      contentWidth: viewportWidth,
      contentHeight: viewportHeight,
    };
  }
  // Use unscaled layout dimensions (offsetWidth/offsetHeight) so CSS scale(zoom) never skews bounds.
  const contentWidth = Math.max(stage.offsetWidth || viewportWidth, viewportWidth);
  const contentHeight = Math.max(stage.offsetHeight || viewportHeight, viewportHeight);
  return { viewportWidth, viewportHeight, contentWidth, contentHeight };
}

function getTwoPointerMetrics(
  pointers: Map<number, TrackedPointer>,
  rect: DOMRect
): { distance: number; midPx: { x: number; y: number } } | null {
  const iter = pointers.values();
  const a = iter.next().value;
  const b = iter.next().value;
  if (!a || !b) return null;

  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const distance = Math.hypot(dx, dy);
  const midX = (a.x + b.x) / 2 - rect.left - rect.width / 2;
  const midY = (a.y + b.y) / 2 - rect.top - rect.height / 2;
  return { distance, midPx: { x: midX, y: midY } };
}

/**
 * Interactive layered camera viewport providing:
 * - Subtle mouse-based multi-layer parallax (disabled on touch for steady gestures)
 * - Smooth one-finger touch & mouse click-and-drag panning across the FULL stage boundaries
 * - Two-finger pinch-to-zoom anchored between the user's fingers with simultaneous pan
 * - Clean tap-vs-drag disambiguation so dragging over hotspots never activates them
 * - Pointer-anchored desktop wheel zoom
 * - Smooth CSS compositor transition for programmatic focus/reset moves
 */
export function SceneViewport({
  camera,
  onCameraChange,
  onUserInteract,
  onMetricsChange,
  children,
  ariaLabel,
  testId,
}: SceneViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<CameraState>(camera);
  cameraRef.current = camera;

  const metricsRef = useRef<ViewportMetrics>({
    viewportWidth: 1,
    viewportHeight: 1,
    contentWidth: 1,
    contentHeight: 1,
  });

  const activePointersRef = useRef<Map<number, TrackedPointer>>(new Map());
  const dragRef = useRef<DragGesture | null>(null);
  const pinchRef = useRef<PinchGesture | null>(null);
  const suppressNextClickRef = useRef(false);

  const [isInteracting, setIsInteracting] = useState(false);
  const [pointerNorm, setPointerNorm] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [metrics, setMetrics] = useState<ViewportMetrics>(metricsRef.current);

  const syncMetrics = useRef(() => {
    const next = measureStageMetrics(containerRef.current);
    const prev = metricsRef.current;
    const changed =
      Math.abs(next.viewportWidth - prev.viewportWidth) > 0.5 ||
      Math.abs(next.viewportHeight - prev.viewportHeight) > 0.5 ||
      Math.abs(next.contentWidth - prev.contentWidth) > 0.5 ||
      Math.abs(next.contentHeight - prev.contentHeight) > 0.5;
    if (changed) {
      metricsRef.current = next;
      setMetrics(next);
      onMetricsChange?.(next);
      const clamped = clampCamera(cameraRef.current, next);
      if (
        Math.abs(clamped.panX - cameraRef.current.panX) > 0.01 ||
        Math.abs(clamped.panY - cameraRef.current.panY) > 0.01 ||
        Math.abs(clamped.zoom - cameraRef.current.zoom) > 0.001
      ) {
        onCameraChange(clamped);
      }
    }
  });

  useEffect(() => {
    syncMetrics.current = () => {
      const next = measureStageMetrics(containerRef.current);
      const prev = metricsRef.current;
      const changed =
        Math.abs(next.viewportWidth - prev.viewportWidth) > 0.5 ||
        Math.abs(next.viewportHeight - prev.viewportHeight) > 0.5 ||
        Math.abs(next.contentWidth - prev.contentWidth) > 0.5 ||
        Math.abs(next.contentHeight - prev.contentHeight) > 0.5;
      if (changed) {
        metricsRef.current = next;
        setMetrics(next);
        onMetricsChange?.(next);
        const clamped = clampCamera(cameraRef.current, next);
        if (
          Math.abs(clamped.panX - cameraRef.current.panX) > 0.01 ||
          Math.abs(clamped.panY - cameraRef.current.panY) > 0.01 ||
          Math.abs(clamped.zoom - cameraRef.current.zoom) > 0.001
        ) {
          onCameraChange(clamped);
        }
      }
    };
  }, [onCameraChange, onMetricsChange]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const update = () => syncMetrics.current();
    update();
    const rafId = window.requestAnimationFrame(update);

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    if (observer) {
      observer.observe(container);
      const stage = container.querySelector<HTMLElement>('[data-scene-stage="true"]');
      if (stage) observer.observe(stage);
    }

    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  const beginSingleDragFromPointer = (pointerId: number, pointer: TrackedPointer) => {
    dragRef.current = {
      pointerId,
      pointerType: pointer.pointerType,
      startX: pointer.x,
      startY: pointer.y,
      startPanX: cameraRef.current.panX,
      startPanY: cameraRef.current.panY,
      startZoom: cameraRef.current.zoom,
      moved: false,
      captured: false,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    // Refresh stage metrics before gesture calculations in case content switched.
    syncMetrics.current();

    suppressNextClickRef.current = false;
    activePointersRef.current.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
      pointerType: e.pointerType,
    });

    if (e.pointerType === 'touch') {
      setPointerNorm({ x: 0, y: 0 });
    }

    if (activePointersRef.current.size === 1) {
      beginSingleDragFromPointer(e.pointerId, {
        x: e.clientX,
        y: e.clientY,
        pointerType: e.pointerType,
      });
    } else if (activePointersRef.current.size >= 2) {
      // Enter two-finger pinch-to-zoom mode.
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const two = getTwoPointerMetrics(activePointersRef.current, rect);
      if (!two || two.distance < 1) return;

      dragRef.current = null;
      suppressNextClickRef.current = true;
      pinchRef.current = {
        startDistance: two.distance,
        startMidPx: two.midPx,
        startCamera: { ...cameraRef.current },
      };
      setIsInteracting(true);
      onUserInteract?.();

      // Ensure both pointers remain tracked even if fingers drift offscreen.
      try {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
      } catch {
        // Ignore capture errors on synthetic events.
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    // Apply subtle parallax only for mouse hover, never for touch drag.
    if (e.pointerType !== 'touch') {
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setPointerNorm({ x: nx, y: ny });
    }

    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, {
        x: e.clientX,
        y: e.clientY,
        pointerType: e.pointerType,
      });
    }

    // Two-finger pinch-to-zoom + simultaneous two-finger pan
    if (pinchRef.current && activePointersRef.current.size >= 2) {
      const two = getTwoPointerMetrics(activePointersRef.current, rect);
      if (!two || two.distance < 1) return;
      const nextCam = pinchCamera(
        pinchRef.current.startCamera,
        pinchRef.current.startDistance,
        two.distance,
        pinchRef.current.startMidPx,
        two.midPx,
        metricsRef.current
      );
      cameraRef.current = nextCam;
      onCameraChange(nextCam);
      return;
    }

    // One-finger pan or mouse drag
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const dxPx = e.clientX - drag.startX;
    const dyPx = e.clientY - drag.startY;
    const threshold = drag.pointerType === 'touch' ? 8 : 4;

    if (!drag.moved) {
      if (Math.hypot(dxPx, dyPx) < threshold) return;
      drag.moved = true;
      suppressNextClickRef.current = true;
      setIsInteracting(true);
      onUserInteract?.();
      // Capture only once a drag is confirmed so quick taps still click buttons inside the scene.
      if (!drag.captured) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.captured = true;
        } catch {
          // Ignore capture errors on synthetic events.
        }
      }
    }

    const m = metricsRef.current;
    if (!canPanAtZoom(drag.startZoom, m)) return;

    const dxPct = (dxPx / (m.viewportWidth * drag.startZoom)) * 100;
    const dyPct = (dyPx / (m.viewportHeight * drag.startZoom)) * 100;
    const nextCam = clampCamera(
      {
        zoom: drag.startZoom,
        panX: drag.startPanX + dxPct,
        panY: drag.startPanY + dyPct,
      },
      m
    );
    cameraRef.current = nextCam;
    onCameraChange(nextCam);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    activePointersRef.current.delete(e.pointerId);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors on synthetic events.
    }

    if (pinchRef.current) {
      if (activePointersRef.current.size < 2) {
        pinchRef.current = null;
        if (activePointersRef.current.size === 1) {
          // Smoothly transition remaining finger into single-finger pan without jumping.
          const [remainingId, remainingPtr] = Array.from(activePointersRef.current.entries())[0];
          beginSingleDragFromPointer(remainingId, remainingPtr);
          if (dragRef.current) dragRef.current.moved = true;
        } else {
          dragRef.current = null;
          setIsInteracting(false);
        }
      }
      return;
    }

    if (dragRef.current && dragRef.current.pointerId === e.pointerId) {
      dragRef.current = null;
      setIsInteracting(false);
    }

    // Clear click suppression slightly after pointerup so the synthetic click event is caught if one fires.
    if (suppressNextClickRef.current && activePointersRef.current.size === 0) {
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 60);
    }
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressNextClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressNextClickRef.current = false;
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') {
      setPointerNorm({ x: 0, y: 0 });
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    syncMetrics.current();

    const pointerPercent: ScenePoint = {
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    };
    const deltaZoom = e.deltaY < 0 ? 0.24 : -0.24;
    onUserInteract?.();
    onCameraChange(zoomAroundPoint(cameraRef.current, deltaZoom, pointerPercent, metricsRef.current));
  };

  // Subtle depth parallax scaled down when zoomed far in so pins remain razor steady.
  const parallaxDamping = camera.zoom > 1.8 ? 0.45 : 1;
  const bgOffset = computeParallaxOffset(pointerNorm, -0.35 * parallaxDamping, 18);
  const midOffset = computeParallaxOffset(pointerNorm, 0.2 * parallaxDamping, 16);
  const fgOffset = computeParallaxOffset(pointerNorm, 0.85 * parallaxDamping, 18);

  const pannable = canPanAtZoom(camera.zoom, metrics);
  const bounds = getPanBounds(camera.zoom, metrics);

  const transformStyle: React.CSSProperties = {
    transform: `scale(${camera.zoom}) translate3d(${camera.panX}%, ${camera.panY}%, 0)`,
    transition: isInteracting
      ? 'none'
      : 'transform 720ms cubic-bezier(0.16, 1, 0.3, 1)',
    willChange: 'transform',
  };

  return (
    <div
      ref={containerRef}
      data-testid={testId}
      data-camera-zoom={camera.zoom.toFixed(3)}
      data-camera-pan-x={camera.panX.toFixed(2)}
      data-camera-pan-y={camera.panY.toFixed(2)}
      data-max-pan-x={bounds.maxX.toFixed(2)}
      data-max-pan-y={bounds.maxY.toFixed(2)}
      role="region"
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onPointerLeave={handlePointerLeave}
      onClickCapture={handleClickCapture}
      onWheel={handleWheel}
      className={`relative w-full h-full overflow-hidden select-none touch-none overscroll-none ${
        pannable
          ? isInteracting
            ? 'cursor-grabbing'
            : 'cursor-grab'
          : 'cursor-default'
      }`}
    >
      <div className="relative w-full h-full" style={transformStyle}>
        {children({ bgOffset, midOffset, fgOffset })}
      </div>
    </div>
  );
}

import type { CameraState, ScenePoint } from '../types/historical';

export interface ViewportMetrics {
  viewportWidth: number;
  viewportHeight: number;
  contentWidth: number;
  contentHeight: number;
}

export const OVERVIEW_CAMERA: CameraState = {
  panX: 0,
  panY: 0,
  zoom: 1,
};

export const MIN_ZOOM = 1;
export const MAX_ZOOM = 3.2;

/**
 * Clamps a numeric value between min and max inclusive.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Computes maximum safe pan offsets (in % of viewport width/height, inside `scale(zoom)`)
 * for the given zoom level and optional rendered stage metrics so users can reach every
 * edge of an oversized scene (such as a 16:9 painting on a portrait mobile screen)
 * without ever revealing empty background space.
 */
export function getPanBounds(
  zoom: number,
  metrics?: ViewportMetrics
): { maxX: number; maxY: number } {
  const safeZoom = clamp(zoom, MIN_ZOOM, MAX_ZOOM);

  if (
    !metrics ||
    metrics.viewportWidth <= 0 ||
    metrics.viewportHeight <= 0 ||
    metrics.contentWidth <= 0 ||
    metrics.contentHeight <= 0
  ) {
    const fallback = ((safeZoom - 1) / (2 * safeZoom)) * 100;
    return { maxX: fallback, maxY: fallback };
  }

  const { viewportWidth, viewportHeight, contentWidth, contentHeight } = metrics;
  const maxX =
    contentWidth * safeZoom > viewportWidth
      ? ((contentWidth * safeZoom - viewportWidth) / (2 * viewportWidth * safeZoom)) * 100
      : 0;
  const maxY =
    contentHeight * safeZoom > viewportHeight
      ? ((contentHeight * safeZoom - viewportHeight) / (2 * viewportHeight * safeZoom)) * 100
      : 0;

  return { maxX, maxY };
}

/**
 * Returns a clamped camera state guaranteed to keep the scene filling the viewport
 * along every reachable edge.
 */
export function clampCamera(camera: CameraState, metrics?: ViewportMetrics): CameraState {
  const zoom = clamp(camera.zoom, MIN_ZOOM, MAX_ZOOM);
  const { maxX, maxY } = getPanBounds(zoom, metrics);
  return {
    zoom,
    panX: clamp(camera.panX, -maxX, maxX) || 0,
    panY: clamp(camera.panY, -maxY, maxY) || 0,
  };
}

/**
 * Computes the camera target that centers a specific scene point (0..100% of the stage)
 * at the requested zoom level, optionally biased slightly left/right to leave
 * breathing room for an open contextual information panel.
 */
export function computeFocusCamera(
  point: ScenePoint,
  targetZoom: number,
  panelSideOffsetPercent = 0,
  metrics?: ViewportMetrics
): CameraState {
  const zoom = clamp(targetZoom, MIN_ZOOM, MAX_ZOOM);
  const ratioX =
    metrics && metrics.viewportWidth > 0 && metrics.contentWidth > 0
      ? metrics.contentWidth / metrics.viewportWidth
      : 1;
  const ratioY =
    metrics && metrics.viewportHeight > 0 && metrics.contentHeight > 0
      ? metrics.contentHeight / metrics.viewportHeight
      : 1;

  // Shift stage point to viewport center, converting stage % into viewport %.
  const rawPanX = (50 - point.x) * ratioX + panelSideOffsetPercent / zoom;
  const rawPanY = (50 - point.y) * ratioY;
  return clampCamera(
    {
      panX: rawPanX,
      panY: rawPanY,
      zoom,
    },
    metrics
  );
}

/**
 * Applies a wheel zoom step anchored around a normalized pointer position (0..100% of viewport).
 */
export function zoomAroundPoint(
  current: CameraState,
  deltaZoom: number,
  pointerPercent: ScenePoint,
  metrics?: ViewportMetrics
): CameraState {
  const nextZoom = clamp(current.zoom + deltaZoom, MIN_ZOOM, MAX_ZOOM);
  if (Math.abs(nextZoom - current.zoom) < 0.0001) {
    return clampCamera(current, metrics);
  }

  const zoomRatio = nextZoom / current.zoom;
  const offsetFromCenterX = pointerPercent.x - 50;
  const offsetFromCenterY = pointerPercent.y - 50;

  const adjustedPanX =
    current.panX - (offsetFromCenterX * (zoomRatio - 1)) / nextZoom;
  const adjustedPanY =
    current.panY - (offsetFromCenterY * (zoomRatio - 1)) / nextZoom;

  return clampCamera(
    {
      panX: adjustedPanX,
      panY: adjustedPanY,
      zoom: nextZoom,
    },
    metrics
  );
}

/**
 * Computes the next camera state for a two-finger pinch gesture given the
 * initial camera, initial/current finger distances, and initial/current midpoints
 * expressed in CSS pixels relative to the viewport center.
 * Preserves the exact world point beneath the fingers while supporting simultaneous pan.
 */
export function pinchCamera(
  startCamera: CameraState,
  startDistancePx: number,
  currentDistancePx: number,
  startMidPx: { x: number; y: number },
  currentMidPx: { x: number; y: number },
  metrics: ViewportMetrics
): CameraState {
  if (
    startDistancePx <= 0 ||
    currentDistancePx <= 0 ||
    metrics.viewportWidth <= 0 ||
    metrics.viewportHeight <= 0
  ) {
    return clampCamera(startCamera, metrics);
  }

  const scaleFactor = currentDistancePx / startDistancePx;
  const nextZoom = clamp(startCamera.zoom * scaleFactor, MIN_ZOOM, MAX_ZOOM);

  const nextPanX =
    startCamera.panX +
    (100 / metrics.viewportWidth) *
      (currentMidPx.x / nextZoom - startMidPx.x / startCamera.zoom);
  const nextPanY =
    startCamera.panY +
    (100 / metrics.viewportHeight) *
      (currentMidPx.y / nextZoom - startMidPx.y / startCamera.zoom);

  return clampCamera(
    {
      zoom: nextZoom,
      panX: nextPanX,
      panY: nextPanY,
    },
    metrics
  );
}

/**
 * Returns whether a viewport+stage pair has pannable overflow at the given zoom level.
 */
export function canPanAtZoom(zoom: number, metrics?: ViewportMetrics): boolean {
  const { maxX, maxY } = getPanBounds(zoom, metrics);
  return maxX > 0.01 || maxY > 0.01;
}

/**
 * Computes a subtle depth parallax translation (in pixels) for a named scene layer.
 * `depthFactor` is negative for distant background, 0 for focal plane, positive for foreground.
 */
export function computeParallaxOffset(
  pointerNormalized: { x: number; y: number },
  depthFactor: number,
  maxDisplacementPx = 18
): { x: number; y: number } {
  const nx = clamp(pointerNormalized.x, -1, 1);
  const ny = clamp(pointerNormalized.y, -1, 1);
  return {
    x: Number((-nx * depthFactor * maxDisplacementPx).toFixed(2)),
    y: Number((-ny * depthFactor * maxDisplacementPx).toFixed(2)),
  };
}

/**
 * Converts polar seating coordinates inside the semicircular Convention hemicycle
 * (SVG viewBox 0..1000 x 0..640) into planar XY points.
 * `angleDeg = 0` is on the President's LEFT (Montagnards), facing the assembly;
 * `angleDeg = 180` is on the President's RIGHT (Girondins).
 * Because the president sits at top-center looking south (downwards toward the viewer),
 * President's LEFT is on the VIEWER'S RIGHT side (angle 0 -> +X side).
 */
export function seatPolarToXY(
  angleDeg: number,
  tier: number,
  centerX = 500,
  centerY = 162,
  baseRadiusX = 185,
  baseRadiusY = 132,
  tierStepX = 48,
  tierStepY = 44
): { x: number; y: number } {
  const safeAngle = clamp(angleDeg, 4, 176);
  const rad = (safeAngle * Math.PI) / 180;
  const rx = baseRadiusX + tier * tierStepX;
  const ry = baseRadiusY + tier * tierStepY;
  // cos(0) = +1 (viewer's right = president's left = Montagnards)
  // cos(180) = -1 (viewer's left = president's right = Girondins)
  return {
    x: Number((centerX + rx * Math.cos(rad)).toFixed(1)),
    y: Number((centerY + ry * Math.sin(rad)).toFixed(1)),
  };
}

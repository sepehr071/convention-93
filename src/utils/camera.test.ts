import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canPanAtZoom,
  clamp,
  clampCamera,
  computeFocusCamera,
  computeParallaxOffset,
  getPanBounds,
  OVERVIEW_CAMERA,
  pinchCamera,
  seatPolarToXY,
  zoomAroundPoint,
  type ViewportMetrics,
} from './camera';

const MOBILE_HALL_METRICS: ViewportMetrics = {
  viewportWidth: 390,
  viewportHeight: 844,
  contentWidth: 1500,
  contentHeight: 844,
};

test('clamp constrains values inside inclusive bounds', () => {
  assert.equal(clamp(5, 1, 10), 5);
  assert.equal(clamp(-2, 1, 10), 1);
  assert.equal(clamp(42, 1, 10), 10);
});

test('getPanBounds returns zero pan at overview zoom 1 when content matches viewport', () => {
  const bounds = getPanBounds(1);
  assert.equal(bounds.maxX, 0);
  assert.equal(bounds.maxY, 0);
});

test('getPanBounds allows reaching exact left and right edges of oversized mobile scene at zoom 1', () => {
  const bounds = getPanBounds(1, MOBILE_HALL_METRICS);
  // Half overflow = (1500 - 390) / 2 = 555px -> 555 / 390 * 100 = 142.3077%
  assert.ok(Math.abs(bounds.maxX - (555 / 390) * 100) < 0.001);
  assert.equal(bounds.maxY, 0);
  assert.equal(canPanAtZoom(1, MOBILE_HALL_METRICS), true);
});

test('getPanBounds enables all four directions when zoomed in on mobile', () => {
  const bounds = getPanBounds(2, MOBILE_HALL_METRICS);
  const expectedMaxX = ((1500 * 2 - 390) / (2 * 390 * 2)) * 100;
  const expectedMaxY = ((844 * 2 - 844) / (2 * 844 * 2)) * 100;
  assert.ok(Math.abs(bounds.maxX - expectedMaxX) < 0.001);
  assert.ok(Math.abs(bounds.maxY - expectedMaxY) < 0.001);
});

test('clampCamera restricts zoom and pan safely inside viewport', () => {
  const clamped = clampCamera({ panX: 90, panY: -90, zoom: 5 });
  assert.equal(clamped.zoom, 3.2);
  const expected = getPanBounds(3.2);
  assert.equal(clamped.panX, expected.maxX);
  assert.equal(clamped.panY, -expected.maxY);

  const mobileClamped = clampCamera({ panX: 999, panY: -999, zoom: 1 }, MOBILE_HALL_METRICS);
  assert.ok(Math.abs(mobileClamped.panX - (555 / 390) * 100) < 0.001);
  assert.equal(mobileClamped.panY, 0);
});

test('computeFocusCamera pans smoothly toward target hotspot including on oversized mobile stage', () => {
  const focused = computeFocusCamera({ x: 75, y: 50 }, 2.5);
  assert.equal(focused.zoom, 2.5);
  assert.ok(focused.panX < 0, 'Target to right of center should pan scene left');
  assert.equal(focused.panY, 0);

  // Far-left hotspot on mobile should push panX strongly positive within bounds
  const mobileLeft = computeFocusCamera({ x: 18, y: 40 }, 2, 0, MOBILE_HALL_METRICS);
  assert.ok(mobileLeft.panX > 100, 'Far-left hotspot on mobile requires large positive panX');
  assert.ok(mobileLeft.panX <= getPanBounds(2, MOBILE_HALL_METRICS).maxX);
  assert.ok(mobileLeft.panY > 0, 'Upper hotspot on mobile should shift scene down');
});

test('zoomAroundPoint keeps overview locked cleanly when zooming out', () => {
  const out = zoomAroundPoint(OVERVIEW_CAMERA, -0.5, { x: 20, y: 30 });
  assert.deepEqual(out, OVERVIEW_CAMERA);

  const zoomed = zoomAroundPoint(OVERVIEW_CAMERA, 1, { x: 70, y: 50 });
  assert.equal(zoomed.zoom, 2);
  assert.ok(zoomed.panX < 0, 'Zooming in on right side should shift panX negative');
});

test('pinchCamera preserves focal point beneath fingers while zooming and panning', () => {
  const startCam = { panX: 0, panY: 0, zoom: 1 };
  const startMid = { x: 100, y: -80 };
  const next = pinchCamera(startCam, 120, 240, startMid, startMid, MOBILE_HALL_METRICS);
  assert.equal(next.zoom, 2);

  // Check world point under startMid stays at screen offset startMid
  const wx = startMid.x / startCam.zoom - (startCam.panX / 100) * MOBILE_HALL_METRICS.viewportWidth;
  const screenXAfter = (wx + (next.panX / 100) * MOBILE_HALL_METRICS.viewportWidth) * next.zoom;
  const wy = startMid.y / startCam.zoom - (startCam.panY / 100) * MOBILE_HALL_METRICS.viewportHeight;
  const screenYAfter = (wy + (next.panY / 100) * MOBILE_HALL_METRICS.viewportHeight) * next.zoom;

  assert.ok(Math.abs(screenXAfter - startMid.x) < 0.01);
  assert.ok(Math.abs(screenYAfter - startMid.y) < 0.01);

  // Pinching out clamps cleanly back to overview zoom 1
  const out = pinchCamera({ panX: 40, panY: 20, zoom: 1.5 }, 200, 60, { x: 0, y: 0 }, { x: 0, y: 0 }, MOBILE_HALL_METRICS);
  assert.equal(out.zoom, 1);
  assert.equal(out.panY, 0);
});

test('computeParallaxOffset differentiates background and foreground depth', () => {
  const bg = computeParallaxOffset({ x: 1, y: 0 }, -0.35, 20);
  const fg = computeParallaxOffset({ x: 1, y: 0 }, 0.85, 20);
  assert.equal(bg.x, 7);
  assert.equal(fg.x, -17);
  assert.ok(Math.abs(fg.x) > Math.abs(bg.x));
});

test('seatPolarToXY puts Montagnards (left of president) on viewer right and Girondins on viewer left', () => {
  const montagnard = seatPolarToXY(30, 3);
  const plain = seatPolarToXY(90, 2);
  const girondin = seatPolarToXY(150, 3);
  assert.ok(montagnard.x > 500, 'President left (Montagnards) renders on viewer right');
  assert.equal(plain.x, 500);
  assert.ok(girondin.x < 500, 'President right (Girondins) renders on viewer left');
});

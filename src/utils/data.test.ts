import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEPUTIES,
  FACTIONS,
  HALL_HOTSPOTS,
  LOCATIONS,
  SOURCE_META,
  SUMMIT_HOTSPOTS,
} from '../data/conventionData';

test('all hall hotspots have unique IDs and coordinates within 0..100', () => {
  const ids = new Set<string>();
  for (const spot of HALL_HOTSPOTS) {
    assert.ok(!ids.has(spot.id), `Duplicate hotspot id: ${spot.id}`);
    ids.add(spot.id);
    assert.ok(spot.position.x >= 0 && spot.position.x <= 100);
    assert.ok(spot.position.y >= 0 && spot.position.y <= 100);
    if (spot.nightPosition) {
      assert.ok(spot.nightPosition.x >= 0 && spot.nightPosition.x <= 100);
      assert.ok(spot.nightPosition.y >= 0 && spot.nightPosition.y <= 100);
    }
    assert.ok(spot.focusZoom >= 1 && spot.focusZoom <= 3.2);
    assert.ok(SOURCE_META[spot.sourceType], `Invalid sourceType: ${spot.sourceType}`);
  }
});

test('all summit and location hotspots have valid coordinates and source labels', () => {
  const all = [...SUMMIT_HOTSPOTS, ...LOCATIONS.flatMap((loc) => loc.hotspots)];
  for (const spot of all) {
    assert.ok(spot.position.x >= 0 && spot.position.x <= 100);
    assert.ok(spot.position.y >= 0 && spot.position.y <= 100);
    assert.ok(SOURCE_META[spot.sourceType]);
  }
});

test('Salle du Manège and Salle des Machines at Tuileries are distinct locations', () => {
  assert.equal(LOCATIONS.length, 2);
  const ids = LOCATIONS.map((l) => l.id);
  assert.ok(ids.includes('manege'));
  assert.ok(ids.includes('tuileries'));
  assert.notEqual(LOCATIONS[0].image, LOCATIONS[1].image);
});

test('deputy seating places Montagnards and Girondins on opposite sides of president', () => {
  const montagnards = DEPUTIES.filter((d) => d.faction === 'montagnards');
  const girondins = DEPUTIES.filter((d) => d.faction === 'girondins');
  const uncertain = DEPUTIES.filter((d) => d.certainty === 'uncertain');

  assert.ok(montagnards.length >= 5);
  assert.ok(girondins.length >= 4);
  assert.ok(uncertain.length >= 1, 'Should explicitly preserve uncertain identity note');

  for (const m of montagnards) {
    assert.ok(m.angleDeg < 75, `${m.nameFr} must sit on president's left`);
    assert.ok(FACTIONS[m.faction]);
  }
  for (const g of girondins) {
    assert.ok(g.angleDeg > 105, `${g.nameFr} must sit on president's right`);
    assert.ok(FACTIONS[g.faction]);
  }
});

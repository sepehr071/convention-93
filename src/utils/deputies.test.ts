import test from 'node:test';
import assert from 'node:assert/strict';
import { DEPUTIES } from '../data/conventionData';
import { countDeputiesByFaction, filterDeputies, PORTRAIT_TYPE_META } from './deputies';

test('filterDeputies searches Persian and French names cleanly', () => {
  const byFa = filterDeputies(DEPUTIES, 'روبسپیر', 'all');
  assert.equal(byFa.length, 1);
  assert.equal(byFa[0].id, 'robespierre');

  const byFr = filterDeputies(DEPUTIES, 'vergniaud', 'all');
  assert.equal(byFr.length, 1);
  assert.equal(byFr[0].id, 'vergniaud');

  const byCaseFr = filterDeputies(DEPUTIES, 'SAINT-JUST', 'montagnards');
  assert.equal(byCaseFr.length, 1);
  assert.equal(byCaseFr[0].id, 'saint-just');

  const mismatch = filterDeputies(DEPUTIES, 'روبسپیر', 'girondins');
  assert.equal(mismatch.length, 0);
});

test('countDeputiesByFaction totals match array length', () => {
  const counts = countDeputiesByFaction(DEPUTIES);
  assert.equal(
    counts.montagnards + counts.girondins + counts.plain + counts.uncertain,
    counts.all
  );
  assert.ok(counts.montagnards >= 6);
  assert.ok(counts.girondins >= 5);
  assert.ok(counts.plain >= 4);
});

test('portrait provenance and type labels are strictly consistent', () => {
  let reconstructedCount = 0;
  for (const dep of DEPUTIES) {
    assert.ok(PORTRAIT_TYPE_META[dep.portraitType]);
    assert.ok(dep.portraitSource.trim().length > 0, `${dep.id} missing portraitSource`);
    assert.ok(dep.seatingLocation.trim().length > 0, `${dep.id} missing seatingLocation`);
    assert.ok(dep.roleInConvention.trim().length > 0, `${dep.id} missing roleInConvention`);

    if (dep.portraitType === 'unavailable') {
      assert.equal(dep.portrait, undefined, `${dep.id} marked unavailable should not carry an image`);
    } else {
      assert.ok(dep.portrait && dep.portrait.startsWith('./src/assets/images/'), `${dep.id} needs local portrait asset`);
      reconstructedCount += 1;
    }
  }
  assert.equal(reconstructedCount, 6);
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {nodeCurves, sieveShifts} from '../docs/node-sieve.js';

test('the two twisted models have one plane singular point per bad prime', () => {
  const [source, target] = nodeCurves;
  assert.deepEqual([source.a2, source.a4, target.a2, target.a4], [-33, 24, -15, 54]);
  const points = curve => curve.conditions.map(({p, x, y, count}) => [p, x, y, count]);
  assert.deepEqual(points(source), [[2, 0, 0, 6], [3, 0, 0, 2], [5, 2, 4, 6]]);
  assert.deepEqual(points(target), [[2, 0, 0, 2], [3, 0, 0, 6], [5, 3, 1, 2]]);
  for (const {a2, a4, conditions} of nodeCurves) {
    const c4 = (1 + 4*a2)**2 - 48*a4;
    for (const {p} of conditions) assert.notEqual(c4 % p, 0);
  }
});

test('all combinations of toggles impose one congruence per selected prime', () => {
  for (const curve of nodeCurves) {
    for (let mask = 0; mask < 8; mask++) {
      const selected = [2, 3, 5].filter((_, i) => mask & (1 << i));
      const {period, values} = sieveShifts(curve, selected);
      assert.equal(period, selected.reduce((n, p) => n*p, 1));
      assert.equal(values.length * period, 30);
      for (const {p, x} of curve.conditions) {
        if (selected.includes(p)) assert.ok(values.every(m => (m+x) % p === 0));
      }
    }
  }
});

test('pulling back the target optimum misses the nearest source lift by one step', () => {
  const [source, target] = nodeCurves;
  assert.ok(Math.abs(source.ideal + 5.230653287354229) < 1e-12);
  assert.ok(Math.abs(3*target.ideal - source.ideal + 12) < 1e-12);
  const a = sieveShifts(source);
  const b = sieveShifts(target);
  assert.deepEqual([a.values, b.values], [[18], [12]]);
  assert.deepEqual([a.nearest, b.nearest], [-12, -18]);
  assert.equal(12 + 3*b.nearest, a.nearest - a.period);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {jetReading, jetRouteValue, jetIterations, divisionReading} from '../docs/jet-probe.js';

test('all 35 lifts give the independent row images and first differences', () => {
  const images = [2, 31, 25, 19, 48];
  const initial = [0, 3, 4, 5, 1];
  const zeros = [];
  for (let a = 2; a <= 6; a++) {
    for (let j = 0; j < 7; j++) {
      const t = a + 7*j;
      const row = jetReading(t);
      assert.deepEqual([row.t, row.a, row.j], [t, a, j]);
      assert.equal(row.image, images[a - 2]);
      assert.equal(row.delta, (initial[a - 2] + j) % 7);
      assert.equal((t + 42*row.delta) % 49, row.image);
      assert.ok(Number.isInteger(row.ks) && row.ks >= 0 && row.ks < 7);
      assert.equal(Math.abs((2*a*(1 - a)*row.ks + row.delta) % 7), 0);
      if (row.delta === 0) zeros.push(t);
    }
  }
  assert.deepEqual(zeros, images);
  assert.deepEqual(jetReading(5), {t: 5, a: 5, j: 0, image: 19, delta: 5, ks: 1});
});

test('share links reduce ordinary integer representatives and reject boundary classes', () => {
  assert.equal(jetRouteValue('t=31'), 31);
  assert.equal(jetRouteValue('t=80'), 31);
  assert.equal(jetRouteValue('t=-1'), 48);
  assert.equal(jetRouteValue('t=' + (49n * 10n**40n + 31n)), 31);
  for (const input of [undefined, '', 't=0', 't=1', 't=-6', 't=7', 't=3/128', 't=5.2']) {
    assert.equal(jetRouteValue(input), 5);
  }
  for (const t of [-1, 0, 8, 49, 2.5]) assert.throws(() => jetReading(t), RangeError);
});

test('iteration recovers the digits of both independent PARI/GP logarithms', () => {
  for (const [a,b,expected] of [[3,128,2392], [1,9,754]]) {
    const steps = jetIterations(a,b);
    assert.equal(steps.length, 5);
    steps.forEach(({value, digit, modulus}, n) => {
      assert.equal(modulus, 7**(n+1));
      assert.equal(value, expected % modulus);
      assert.equal(digit, Math.floor(expected / (7**n)) % 7);
    });
  }
  for (const [a,b] of [[2,1], [1,2], [-1,1]]) {
    assert.ok(jetIterations(a,b).every(({value}) => value === 0));
  }
  for (let t = 2; t < 49; t++) {
    if (t % 7 < 2) continue;
    assert.equal(jetIterations(t,1)[0].digit, jetReading(t).delta);
  }
});

test('all thirds and ninths return at their precise residue degrees', () => {
  for (let f = 1; f <= 9; f++) {
    const {shift, thirds, ninths} = divisionReading(f);
    assert.equal(shift, [1,2,0][(f-1) % 3]);
    assert.equal(thirds, [3,6,9].includes(f) ? 9 : 0);
    assert.equal(ninths, f === 9 ? 81 : 0);
  }
});

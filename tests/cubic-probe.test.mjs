import test from 'node:test';
import assert from 'node:assert/strict';
import {cubicReading, markedTwist} from '../docs/cubic-probe.js';

test('all cubic twists have the independently counted projective points and traces', () => {
  const totals = [9, 12, 3, 3, 12, 9];
  const traces = [-1, -4, 5, 5, -4, -1];
  for (let m = 1; m <= 6; m++) {
    const {points, total, trace} = cubicReading(m);
    assert.equal(total, totals[m-1]);
    assert.equal(trace, traces[m-1]);
    assert.equal(new Set(points.map(p => p.join(','))).size, total - 1);
    for (const [x, w] of points) {
      assert.ok(x >= 0 && x <= 6 && w >= 0 && w <= 6);
      assert.equal(m*w**3 % 7, ((x*(1-x) % 7) + 7) % 7);
    }
  }
  for (const bad of [0, 7, -1, 1.5, '2']) assert.throws(() => cubicReading(bad), RangeError);
});

test('the deck unit preserves the curve and its inverse restores seventh powering', () => {
  for (let m = 1; m <= 6; m++) {
    const {points, multiplier, inverse} = cubicReading(m);
    assert.equal(multiplier, [1, 4, 2, 2, 4, 1][m-1]);
    assert.equal(multiplier*inverse % 7, 1);
    for (const [x,w] of points) {
      const lifted = multiplier*w**7 % 7;
      assert.equal(x**7 % 7, x);
      assert.equal(inverse*lifted % 7, w);
      assert.ok(points.some(([a,b]) => a === x && b === lifted));
    }
  }
});

test('the marked point determines the twist and a unique correction', () => {
  for (const t of [2, 3, 4, 5, 6]) {
    const m = markedTwist(t);
    const {points, multiplier, inverse} = cubicReading(m);
    assert.ok(points.some(([x,w]) => x === t && w === 1));
    assert.deepEqual([1,2,4].filter(factor => factor*multiplier%7 === 1), [inverse]);
    for (const [x,w] of points) {
      assert.equal((x*(1-x))**2*w*inverse % 7, w**7 % 7);
    }
  }
  for (const t of [0, 1, 7, 3.5, '4']) assert.throws(() => markedTwist(t), RangeError);
});

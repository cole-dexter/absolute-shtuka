import {test} from 'node:test';
import assert from 'node:assert/strict';
import {monodromyMatrices, periodRatio, transport} from '../docs/legendre.js';

test('chronological transport closes on both basis cycles and detects order', () => {
  for (const vector of [[1, 0], [0, 1]]) {
    assert.deepEqual(transport(vector, ['zero', 'one', 'infinity']), vector);
  }
  assert.deepEqual(transport([0, 1], ['zero', 'one']), [2, -3]);
  assert.deepEqual(transport([0, 1], ['one', 'zero']), [2, 1]);
  for (const [[a, b], [c, d]] of Object.values(monodromyMatrices)) {
    assert.equal(a * d - b * c, 1);
  }
});

test('the product trace recovers the intersection of two vanishing cycles', () => {
  // With first vanishing cycle (1,0) and second (p,q), the intersection is q.
  for (const [p, q] of [[1, 0], [0, 1], [1, 2], [2, -3]]) {
    const twist = ([a,b]) => {
      const intersection = p*b - q*a;
      return [a + 2*intersection*p, b + 2*intersection*q];
    };
    const trace = twist(transport([1, 0], ['zero']))[0] +
                  twist(transport([0, 1], ['zero']))[1];
    assert.equal(trace, 2 - 4*q*q);
  }
  const infinity = monodromyMatrices.infinity;
  assert.equal(infinity[0][0] + infinity[1][1], -2);
});

test('period ratios agree with the square lattice, reciprocal symmetry and a known value', () => {
  assert.equal(periodRatio(0.5), 1);
  for (const lambda of [3/128, 1/9, 0.25, 0.5]) {
    assert.ok(Math.abs(periodRatio(lambda) * periodRatio(1 - lambda) - 1) < 1e-14);
  }
  // At lambda = (sqrt(2)-1)^4 the rectangular lattice has tau = 2i (Landen).
  assert.ok(Math.abs(periodRatio((Math.SQRT2 - 1)**4) - 2) < 1e-13);
  assert.ok(Number.isFinite(periodRatio(Number.MIN_VALUE)));
  for (const singular of [0, 1, -0.5, Infinity, NaN]) {
    assert.throws(() => periodRatio(singular), RangeError);
  }
});

test('unsupported coordinates and loop names fail before rounding', () => {
  assert.throws(() => transport([0, 0.5], ['one']), RangeError);
  assert.throws(() => transport([Number.MAX_SAFE_INTEGER, 4], ['zero']), RangeError);
  assert.throws(() => transport([1, 0], ['missing']), RangeError);
});

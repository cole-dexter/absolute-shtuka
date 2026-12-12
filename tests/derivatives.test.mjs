import assert from 'node:assert/strict';
import test from 'node:test';
import {derivativeRow} from '../docs/derivatives.js';

test('the fixed-frame divisor matches the integer derivatives of every displayed order', () => {
  const rows = [[1n], [0n, 1n]];
  for (let a = 2; a < 50; a++) {
    const prev = rows[a-2];
    rows.push(Array.from({length: a+1}, (_, j) =>
      BigInt(j*(j-1))*(prev[j-2] ?? 0n) + BigInt(12*j*(2*j+1))*(prev[j+1] ?? 0n)));
  }
  for (const [a, row] of rows.entries()) {
    const divisor = 5n ** BigInt(derivativeRow(a).fixed);
    assert.ok(row.every(x => x % divisor === 0n));
    assert.ok(row.some(x => x % (5n*divisor) !== 0n));
  }
});

test('the two ranks first diverge at order 29 and reach 30 and 25', () => {
  const extra = [];
  for (let i = 0; i < 50; i++) {
    const {adds} = derivativeRow(i);
    assert.equal(adds[1], i < 25);
    if (adds[0] !== adds[1]) extra.push(i);
  }
  assert.deepEqual(extra, [29, 34, 39, 44, 49]);
  assert.deepEqual(derivativeRow(29), {fixed: 6, compatible: 5, adds: [true, false]});
  for (const i of [-1, 50, 0.5, NaN]) assert.throws(() => derivativeRow(i), RangeError);
});

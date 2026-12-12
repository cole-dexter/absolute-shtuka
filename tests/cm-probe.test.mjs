import test from 'node:test';
import assert from 'node:assert/strict';
import {cmPointOrder, cmRouteValue, cmTorsion} from '../docs/cm-probe.js';

test('CM torsion distinguishes cube classes, including fractional cube witnesses', () => {
  assert.deepEqual(cmTorsion(16n), {columns: 9, rows: 3, count: 27, criterion: 'b/16', witness: '1'});
  assert.deepEqual(cmTorsion(1n), {columns: 6, rows: 2, count: 12, criterion: 'b', witness: '1'});
  assert.equal(cmTorsion(576n).count, 3);
  assert.equal(cmTorsion(2n).witness, '1/2');
  assert.equal(cmTorsion(-2n).witness, '-1/2');
  assert.equal(cmTorsion(-54n).witness, '-3/2');
  assert.equal(cmTorsion(-64n).witness, '-4');
  const large = 10n**35n + 17n;
  for (const sign of [-1n, 1n]) {
    for (const factor of [1n, 16n, 576n]) {
      const b = sign*factor*large**3n;
      assert.equal(cmTorsion(b).count, cmTorsion(factor).count);
    }
  }
  assert.throws(() => cmTorsion(0n), RangeError);
});

test('dots display one identity and the correct element orders in each group', () => {
  for (const [b, expected] of [[1n, {1:1, 2:3, 3:2, 6:6}], [16n, {1:1, 3:8, 9:18}], [576n, {1:1, 3:2}]]) {
    const {columns, rows, count} = cmTorsion(b);
    assert.equal(columns*rows, count);
    const orders = {};
    for (let y = 0; y < rows; y++) for (let x = 0; x < columns; x++) {
      const order = cmPointOrder(x, y, columns, rows);
      orders[order] = (orders[order] ?? 0) + 1;
    }
    assert.deepEqual(orders, expected);
  }
});

test('share links preserve arbitrary signed integer coefficients', () => {
  assert.equal(cmRouteValue('b=-002'), -2n);
  assert.equal(cmRouteValue('b=−2'), -2n);
  assert.equal(cmRouteValue('b=9007199254740993'), 9007199254740993n);
  for (const query of [undefined, '', 'b=', 'b=0', 'b=6.5', 'b=1/8', 'b=0x10', 'b=oops']) {
    assert.equal(cmRouteValue(query), 16n);
  }
});

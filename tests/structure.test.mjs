import {test} from 'node:test';
import assert from 'node:assert/strict';
import structureModel from '../docs/structure-model.js';

const {groups, calculate, mark} = structureModel;

test('each plotted shift returns the input and each quotient kills the entire transfer', () => {
  for (const [group, {polynomials}] of Object.entries(groups)) {
    for (const prime of Object.keys(polynomials)) {
      const p = Number(prime);
      for (let r=1; r<=3; ++r) {
        const {c, d, content, minimum, quotient, transfer} = calculate(group, p, r);
        assert.equal(transfer.length, d+r);
        assert.equal(quotient.length, r);
        assert.ok(transfer.flat().every(Number.isSafeInteger));
        assert.equal(minimum / content, p ** r);
        assert.ok(c.every((n,i) => (n * p**i) % (p*content) === 0));
        assert.equal(Math.abs(c[0])/p, content);
        for (let j=0; j<d; ++j) {
          for (let i=0; i<d; ++i)
            assert.equal(transfer[r+i][j], i === j ? minimum : 0);
          for (const row of quotient)
            assert.equal(row.reduce((sum, n, k) => sum + n * transfer[k][j], 0), 0);
        }
      }
    }
  }
});

test('Jacobian and torus have distinct kernel measurements at the same prime', () => {
  const a = calculate('surface', 5, 1);
  assert.deepEqual(a.transfer[0], [5, -5, 1, -1]);
  assert.equal(5 ** a.pointExponent, 25);
  assert.equal(5 ** a.lengthExponent, 625);
  const t = calculate('torus', 5, 1);
  assert.equal(5 ** t.pointExponent, 1);
  assert.equal(5 ** t.lengthExponent, 25);
});

test('the second torus digit recovers the mark after adjoining 31', () => {
  assert.deepEqual(mark(false, 1), [[0,0,1]]);
  assert.deepEqual(mark(true, 1), [[0,0,0]]);
  const single = mark(false, 2);
  const mixed = mark(true, 2);
  assert.deepEqual(single, [[0,0,1],[0,2,4]]);
  assert.deepEqual(mixed, [[0,0,0],[0,0,4]]);
  for (let j=0; j<3; ++j) {
    const reading = d => d[0][j] + 5*d[1][j];
    assert.equal((reading(mixed) + 30*reading(single)) % 25, 0);
  }
});

test('the 2-primary mark has zero readings even without the extra prime', () => {
  for (const extra of [false, true]) {
    for (const length of [1, 2]) {
      const digits = mark(extra, length, true);
      assert.equal(digits.length, length);
      assert.ok(digits.flat().every(n => n === 0));
    }
  }
});

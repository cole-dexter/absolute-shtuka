import {test} from 'node:test';
import assert from 'node:assert/strict';
import {goodModel, liftBounds, parameters, residueStep} from '../docs/field-tests.js';

test('the dual reverses the exponent and good-reduction lengths scale under extension', () => {
  const q = goodModel(), dual = goodModel(true);
  assert.deepEqual(q.source, [8,8,8]);
  assert.deepEqual(q.target, [16,4,4]);
  assert.deepEqual(dual.source, q.target);
  assert.deepEqual(dual.target, q.source);
  for (const reverse of [false, true]) {
    for (const tame of [false, true]) {
      const x = goodModel(reverse, tame);
      const sign = reverse ? -1 : 1;
      assert.equal(x.raw, sign * (tame ? -71 : -23));
      assert.equal(x.flat, sign * (tame ? -24 : -8));
      assert.equal(x.differential, x.flat);
      assert.equal(x.source[0] + x.target[0], x.e);
      for (const side of [x.source,x.target]) assert.equal(side.reduce((a,b) => a+b), x.e);
    }
  }
});

test('Frobenius removes exactly the nilpotent layers in the length-17 residue ring', () => {
  [17,9,5,3,2,1,1].forEach((count, j) => {
    const x = residueStep(j);
    assert.equal(x.count, count);
    assert.equal(x.powers[count - 1] < 17, true);
    assert.equal(x.powers[count] < 17, false);
    assert.equal(x.remainder, count - 1);
    assert.equal(x.remainder + x.loss, 16);
  });
});

test('lift distance labels round outwards and the displayed factors are certified', () => {
  const gains = [2,50,146,1010,10002];
  parameters.forEach((r, i) => {
    const {q, upper, S, P, a, factor} = liftBounds(r);
    assert.equal(P, r*a);
    assert.equal(a, (r - 1)*S);
    assert.ok(q <= P - a - S);
    const rhs = BigInt(4*(a + S))**2n + 16n*BigInt(P);
    assert.ok(16n*BigInt(upper)**2n >= rhs);
    assert.ok(16n*BigInt(upper - 1)**2n < rhs);
    assert.equal(factor, gains[i]);
    assert.ok(upper * factor <= q);
    assert.equal((P - a) % 2, 0);
    assert.equal(a % 2, 1);
  });
  assert.throws(() => liftBounds(101), RangeError);
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {frobeniusProbe, unitRootComparison} from '../docs/frobenius.js';

test('Legendre fibers for 3/128 have independently enumerated point counts', () => {
  const expected = [[7,5,12,-4],[11,2,12,0],[13,5,16,-2],[17,6,12,6],[19,7,16,4],[23,2,24,0]];
  for (const [prime, lambda, points, trace] of expected) {
    const probe = frobeniusProbe(3, 128, prime, 1);
    assert.deepEqual(probe, {
      good: true, prime, lambda, points, trace, determinant: prime,
      character: 1, ordinary: trace % prime !== 0
    });
  }
});

test('twisting by −1 preserves a complex fiber while good-prime traces transform by χ_p(−1)', () => {
  for (const [a,c] of [[3,128],[1,9],[1,81]]) {
    for (const p of [7,11,13,17,19,23]) {
      const original = frobeniusProbe(a,c,p,1), twist = frobeniusProbe(a,c,p,-1);
      assert.equal(twist.character, p % 4 === 1 ? 1 : -1);
      assert.ok(twist.trace === twist.character * original.trace);
      assert.equal(twist.determinant, original.determinant);
      assert.equal(twist.ordinary, original.ordinary);
      assert.ok(twist.trace ** 2 <= 4*p);
    }
  }
  assert.equal(frobeniusProbe(3,128,7,-1).points,4);
});

test('point count agrees with the independently computed Hasse invariant mod p', () => {
  // The x^(p−1) coefficient of (x(x−1)(x−λ))^((p−1)/2) is
  // (−1)^n Σ binom(n,k)^2 λ^k. It equals the trace modulo p.
  for (const p of [3,5,7,11,13,17,19,23,29,31]) {
    for (let lambda = 2; lambda < p; lambda++) {
      const n = (p-1)/2;
      let coefficient = 1, power = 1, sum = 0;
      for (let k = 0; k <= n; k++) {
        sum = (sum + coefficient**2 * power) % p;
        power = (power * lambda) % p;
        coefficient = coefficient * (n-k)/(k+1);
      }
      assert.ok((frobeniusProbe(lambda,1,p).trace - (-1)**n * sum) % p === 0);
    }
  }
});

test('ramified or singular probes give no smooth-fiber eigenvalue data', () => {
  for (const p of [2,3,5]) {
    const result = frobeniusProbe(3,128,p);
    assert.equal(result.good, false);
    assert.equal(result.trace, null);
    assert.equal(result.determinant, null);
  }
  assert.equal(frobeniusProbe(1,9,3).lambda, null);
  assert.deepEqual(frobeniusProbe(21,896,7),frobeniusProbe(3,128,7));
  assert.throws(() => frobeniusProbe(1,9,9), RangeError);
});

test('a signed Dwork period ratio recovers two p-adic digits independently from point counting', () => {
  assert.deepEqual(unitRootComparison(frobeniusProbe(3,128,7)),{
    modulus:49, teichmuller:19, numerator:2, denominator:39,
    sign:-1, periodRoot:10, henselRoot:10
  });
  assert.equal(unitRootComparison(frobeniusProbe(3,128,7,-1)).periodRoot,39);
  assert.equal(unitRootComparison(frobeniusProbe(3,128,11)),null);
  assert.equal(unitRootComparison(frobeniusProbe(3,128,5)),null);
  for (const p of [3,5,7,11,13,17,19,23,29,31]) {
    for (let lambda = 2; lambda < p; lambda++) {
      for (const d of [-1,1]) {
        const probe = frobeniusProbe(lambda,1,p,d);
        const period = unitRootComparison(probe);
        if (!probe.ordinary) { assert.equal(period,null); continue; }
        const {periodRoot:u, henselRoot, teichmuller:z, modulus:m} = period;
        assert.equal(u,henselRoot);
        assert.notEqual(u % p,0);
        assert.ok((u*u-probe.trace*u+p) % m === 0);
        assert.equal(Number(BigInt(z)**BigInt(p) % BigInt(m)),z);
      }
    }
  }
});

import assert from 'node:assert/strict';
import test from 'node:test';
import {affineReading, affineRoute} from '../docs/affine-probe.js';

const cases = [[3,811], [5,1181], [7,68447], [11,8317], [13,311533]];

// Count the actual rational points of the two fibers independently of the
// displayed permutation, using X = 4x, Y = 8y+4, Y² = X³ − 16X + 16.
// For even n store ψ_n/(2Y). Odd ψ_n uses one factor (2Y)^4.
// Reduce after each product so all intermediates are exact JS integers.
function countSolutions(p, q) {
  const sq = new Uint8Array(q);
  for (let y = 0; y < q; y++) sq[y*y % q]++;
  const a = -16, b = 16;
  let torsion = 1, division = 0; // Include the origin in the kernel.
  const f = [0,1,1];
  for (let x = 0; x < q; x++) {
    const x2 = x*x % q, x3 = x2*x % q, x4 = x2*x2 % q;
    const y2 = (x3 + a*x + b + 16*q) % q;
    if (!sq[y2]) continue;
    const w = (4*y2)**2 % q;
    f[3] = (3*x4 + 6*a*x2 + 12*b*x - a*a) % q;
    f[4] = 2*(x3*x3 + 5*a*x4 + 20*b*x3 - 5*a*a*x2 - 4*a*b*x - 8*b*b - a**3) % q;
    for (let i = 5; i <= p+1; i++) {
      const m = Math.floor(i/2);
      if (i % 2) {
        const u = (f[m+2]*f[m] % q) * (f[m]**2 % q) % q;
        const v = (f[m-1]*f[m+1] % q) * (f[m+1]**2 % q) % q;
        f[i] = (m%2 ? u - w*v : w*u - v) % q;
      } else {
        const u = f[m+2]*(f[m-1]**2 % q) % q;
        const v = f[m-2]*(f[m+1]**2 % q) % q;
        f[i] = f[m]*(u - v) % q;
      }
    }
    if (f[p] === 0) torsion += sq[y2];
    else if ((x*(f[p]**2 % q) - 4*y2*(f[p-1]*f[p+1] % q)) % q === 0) {
      // A zero of X([p]R) lies over U or −U. Exactly one sign gives U.
      assert.equal(sq[y2], 2);
      division++;
    }
  }
  return {torsion, division};
}

test('each witness prime fixes all p-torsion while U has no rational p-th part', () => {
  for (const [p,q] of cases) {
    for (let k = 2; k*k <= q; k++) assert.notEqual(q%k, 0);
    assert.equal(affineReading({p}).q, q);
    assert.deepEqual(countSolutions(p,q), {torsion: p*p, division: 0});
  }
});

test('from any dot the original mark cycles through one row and the control is fixed', () => {
  for (const [p] of cases) {
    for (let dot = 0; dot < p*p; dot++) {
      const seen = new Set();
      for (let step = 0; step < p; step++) {
        const data = affineReading({p, dot, step});
        assert.equal(data.row, Math.floor(dot / p));
        assert.equal(data.x, (dot + step) % p);
        assert.equal(data.period, p);
        assert.equal(data.fixed, 0);
        seen.add(data.current);
        const control = affineReading({p, dot, step, mark: 'multiple'});
        assert.equal(control.period, 1);
        assert.equal(control.fixed, p*p);
        assert.equal(control.current, dot);
      }
      assert.equal(seen.size, p);
      assert.equal(affineReading({p, dot, step: p}).current, dot);
    }
  }
});

test('shared routes preserve orbit position and reject unsupported choices', () => {
  const start = {p: 5, dot: 0, mark: 'unit', step: 0};
  assert.deepEqual(affineRoute(), start);
  assert.deepEqual(affineRoute('?p=7&dot=48&step=7'), {...start, p: 7, dot: 48, step: 7});
  assert.deepEqual(affineRoute('mark=multiple&step=1'), {...start, mark: 'multiple', step: 1});
  for (const raw of ['p=0&step=-1', 'p=4&dot=25&mark=all', 'p=2e0&step=6', 'step=2.5']) {
    assert.deepEqual(affineRoute(raw), start);
  }
  for (const invalid of [{p: 9}, {dot: -1}, {mark: 'all'}, {step: NaN}, {step: -2}]) {
    assert.throws(() => affineReading({...start, ...invalid}), RangeError);
  }
});

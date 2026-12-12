import test from 'node:test';
import assert from 'node:assert/strict';
import {markComparison,markRoute} from '../docs/log-mark.js';

test('differentials recover the height and each nonzero inertia column counts once', () => {
  for (const d of [16,128,2]) {
    for (const m of markComparison(d,1)) {
      const [a,c] = m.x.split('/').map(Number);
      // Multiply the coefficients of α and β by a(a−c)/c.
      const alpha = a-c, beta = a;
      assert.deepEqual(m.line,[beta-alpha,beta]);
      assert.equal(m.height,Math.log(Math.max(...m.line)));
      let triple = 1, radical = 1;
      const components = [1,1,1];
      for (const [p,[r,s]] of m.orders) {
        const depth = Math.max(Math.abs(r),Math.abs(s));
        assert.ok(depth > 0);
        const label = r > 0 ? 0 : s > 0 ? 1 : 2;
        assert.deepEqual([r,s],[[depth,0],[0,depth],[-depth,-depth]][label]);
        components[label] *= p**depth;
        triple *= p**depth;
        radical *= p;
      }
      assert.deepEqual(components,[a,c-a,c]);
      assert.equal(triple,a*(c-a)*c);
      assert.equal(radical,m.radical);
    }
  }
});

test('exact finite products distinguish the two comparisons and grow towards the radical', () => {
  const supports = new Map([[16,[2,3,5]],[128,[2,127]],[2,[2]]]);
  for (const [d,primes] of supports) {
    let previous = -1;
    for (let u = 1; u <= 12; u++) {
      const [fixed,other] = markComparison(d,u);
      assert.equal(fixed.height === other.height,d === 128);
      assert.equal(fixed.correction === other.correction,d === 16);
      assert.deepEqual(other.primes,primes);
      assert.equal(other.correction,primes.reduce((a,p) => a*(1n-BigInt(p)**BigInt(u)),1n));
      const logRadical = Math.log(other.radical);
      const error = primes.reduce((s,p) => s + Math.log1p(-(p**(-u)))/u,0);
      assert.ok(Math.abs(other.growth - logRadical - error) < 1e-14);
      assert.ok(previous < other.growth && other.growth < logRadical);
      previous = other.growth;
    }
  }
  const [base,small] = markComparison(2,1);
  assert.equal(base.correction,-8n);
  assert.equal(small.growth,0);
});

test('URL parameters allow only the displayed marks and step range', () => {
  assert.deepEqual(markRoute('d=128&u=12'),{d:128,u:12});
  assert.deepEqual(markRoute('d=02&u=1e1'),{d:16,u:1});
  assert.deepEqual(markRoute('d=2&u=13'),{d:2,u:1});
  assert.throws(() => markComparison(5,1),RangeError);
  assert.throws(() => markComparison(16,0),RangeError);
});

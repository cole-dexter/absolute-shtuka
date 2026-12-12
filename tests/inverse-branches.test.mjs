import assert from 'node:assert/strict';
import test from 'node:test';
import {branchReading, branchRoute} from '../docs/inverse-branches.js';
import {arithmeticReading, arithmeticRoute} from '../docs/arithmetic-digits.js';

// Independently recover the first rank, label and exact depth modulo p^7.
// On Y²=X³+576 the mark is (-15/4,183/8), t=(24-Y)/48. Every denominator
// in this walk is a unit. Check that assumption at every addition.
function firstContact(p) {
  const m = p**7n;
  const mod = x => (x%m + m)%m;
  function inverse(x) {
    let a = mod(x), b = m, u = 1n, v = 0n;
    while (b) {
      const q = a/b;
      [a,b] = [b, a-q*b];
      [u,v] = [v, u-q*v];
    }
    assert.equal(a, 1n);
    return mod(u);
  }
  const x0 = mod(-15n*inverse(4n)), y0 = mod(183n*inverse(8n));
  let x = x0, y = y0;
  for (let n = 1; n <= 21; n++) {
    assert.equal(mod(y*y-x*x*x-576n), 0n);
    assert.notEqual((y-24n)%p, 0n, 'unexpected contact with 0');
    let b = mod((y+24n)*inverse(48n));
    if (b%p === 0n) {
      assert.notEqual(b, 0n, 'precision exhausted');
      let depth = 0;
      while (b%p === 0n) {
        b /= p;
        depth++;
      }
      return {n,depth,x};
    }
    const slope = n === 1 ? mod(3n*x*x*inverse(2n*y)) : mod((y-y0)*inverse(x-x0));
    const z = mod(slope*slope-x-x0);
    y = mod(slope*(x-z)-y);
    x = z;
  }
  assert.fail('missing first contact at label 1');
}

test('addition to level 21 verifies the exact input depths for inverse branches', () => {
  for (const [p,depth] of [[163,3], [181,6]]) {
    assert.equal(p%3, 1);
    const contact = firstContact(BigInt(p));
    assert.equal(contact.n,21);
    assert.equal(contact.depth,depth);
    const {m,mean,largest} = branchReading(p,1);
    assert.equal(m, depth/3);
    assert.deepEqual(mean, [m,p]);
    assert.deepEqual(largest, p === 163 ? [1,163] : [1,1]);
  }
});

test('first-contact coordinates independently recover the measured arithmetic digits', () => {
  for (const p of [163,181,5]) {
    const P = BigInt(p);
    const {n,depth,x} = firstContact(P);
    const {m,d} = arithmeticRoute('p='+p);
    const measured = arithmeticReading(p,m,d);
    assert.equal(measured.n,n);
    assert.equal(m*3,depth);
    assert.equal(x%(P**BigInt(m+1)),BigInt(measured.lead)*P**BigInt(m));
  }
});

test('the displayed branch costs solve the valuation rules and add up at every slider position', () => {
  for (const p of [163,181]) {
    const h = (p-1)/3;
    const {rest,m} = branchReading(p,1);
    let accumulated = 0;
    for (let k = 1; k <= p; k++) {
      const {share:[a,b],count} = branchReading(p,k);
      // All depths here use denominator rest. If h*c < 1 then c'=p*c,
      // if h*c > 1 then c'=c+3. At equality cancellation gives c'≥c+3.
      const depth = p === 181 && k === 1 ? 3*rest : 3;
      const target = 3*m*rest;
      if (h*depth < rest) assert.equal(p*depth, target);
      else if (h*depth > rest) assert.equal(depth+3*rest, target);
      else assert(target >= depth+3*rest);
      accumulated += depth;
      assert.deepEqual(count,[k,p]);
      assert.equal(accumulated*b, a*target);
      assert(p*a >= k*b);
    }
    assert.equal(accumulated, 3*m*rest);
  }
});

test('inverse branch links preserve exact counts and discard unsupported parameters', () => {
  assert.deepEqual(branchRoute(), {p:181,k:1});
  assert.deepEqual(branchRoute('p=163&k=127'), {p:163,k:127});
  assert.deepEqual(branchRoute('?p=163&k=181'), {p:163,k:1});
  for (const bad of ['p=5&k=0','p=3.2&k=1e2','k=182','k=-2']) {
    assert.deepEqual(branchRoute(bad), {p:181,k:1});
  }
  for (const bad of [[167,1],[163,164],[181,0],[163,1.5],[181,NaN]]) {
    assert.throws(() => branchReading(...bad), RangeError);
  }
});

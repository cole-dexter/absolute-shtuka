import test from 'node:test';
import assert from 'node:assert/strict';
import {sectorReading, sectorRoute} from '../docs/cubic-sectors.js';

const levels = [2, 4, 5, 7, 10];

// Independent chord and tangent on y²=x³+9, including every earlier level.
function rational(n,d = 1n) {
  assert.notEqual(d,0n);
  let u = n, v = d;
  while (v) [u,v] = [v,u%v];
  return d/u > 0n ? [n/u,d/u] : [-n/u,-d/u];
}
const sub = ([a,b],[c,d]) => rational(a*d-c*b,b*d);
const mul = ([a,b],[c,d]) => rational(a*c,b*d);
const div = (a,[c,d]) => mul(a,[d,c]);

function orbit() {
  const hx = rational(3n), hy = rational(6n);
  let x = hx, y = hy;
  const points = new Map();
  for (let n = 1; n <= 20; n++) {
    points.set(n,y);
    const slope = n === 1 ? rational(9n,4n) : div(sub(y,hy),sub(x,hx));
    const z = sub(sub(mul(slope,slope),x),hx);
    y = sub(mul(slope,sub(x,z)),y);
    x = z;
  }
  return points;
}

const ys = orbit();
const original = d => div(sub(rational(3n),ys.get(2*d)),rational(6n));
const product = ([x,y]) => x*y*(y-x);

function strip(n,primes) {
  assert.notEqual(n,0n);
  for (const p of primes) while (n%p === 0n) n /= p;
  return n < 0n ? -n : n;
}

function verifyPrime(p) {
  const n = Number(p);
  assert(Number.isSafeInteger(n) && n > 3 && n%2 === 1);
  for (let i = 3; i*i <= n; i += 2) if (!(n%i)) assert.fail('composite support member');
}

test('rational multiplication recovers each signed cube and all three fractions', () => {
  for (const d of levels) {
    const {A,B,L,Q,targets} = sectorReading(d,sectorRoute('d='+d).p);
    const signed = mul(ys.get(d),rational(d%3 === 1 ? 1n : -1n));
    const u = rational(A,B);
    assert.deepEqual(div(sub(signed,rational(3n)),rational(3n)),mul(u,mul(u,u)));
    assert.equal(L*Q,A**3n+B**3n);
    assert.deepEqual(targets[0],original(d));
    assert.deepEqual(targets[1],rational(-A,B));
    assert.deepEqual(targets[2],rational(L**2n,3n*A*B));
  }
});

test('both auxiliary supports lie inside the original and only their label-1 sets separate', () => {
  for (const d of levels) {
    const {groups,targets} = sectorReading(d,sectorRoute('d='+d).p);
    const primes = Object.values(groups).flat();
    assert.equal(new Set(primes).size,primes.length);
    const base = [2n,3n,...primes];
    for (const p of primes) verifyPrime(p);
    for (const t of targets.slice(1)) assert.equal(strip(product(t),base),1n);
    for (const p of base) {
      assert.equal(product(original(d))%p,0n);
      assert.equal(product(targets[2])%p,0n);
    }
    for (const p of primes) {
      const {root,contacts:[main,linear,quadratic],first} = sectorReading(d,p);
      assert.equal(first,Array.from({length:d},(_,i) => i+1).find(e => product(original(e))%p === 0n));
      assert.equal(linear?.label === '1',groups.linear.includes(p));
      assert.equal(quadratic.label === '1',groups.quadratic.includes(p));
      if (groups.other.includes(p)) continue;
      assert.deepEqual(main,{label:'∞',depth:3});
      assert.equal(root**3n%p,1n);
      if (groups.quadratic.includes(p)) {
        assert.notEqual(root,1n);
        assert.equal(p%3n,1n);
        assert.equal(linear,null);
      } else {
        assert.equal(root,1n);
        assert.deepEqual(quadratic,{label:'0',depth:2});
      }
    }
  }
});

test('the quadratic branch at 61 persists through its odd multiple and shared URLs', () => {
  const first = sectorReading(2,61n), later = sectorReading(10,61n);
  assert.equal(first.root,47n);
  assert.equal(later.root,first.root);
  assert.equal(later.first,2);
  assert.deepEqual(sectorRoute(),{d:4,p:193n});
  assert.deepEqual(sectorRoute('d=10&p=464813373584341'),{d:10,p:464813373584341n});
  assert.deepEqual(sectorRoute('d=4&p=0167'),sectorRoute());
  assert.deepEqual(sectorRoute('d=3&p=1e2'),sectorRoute());
  assert.throws(() => sectorReading(3,7n),RangeError);
  assert.throws(() => sectorReading(4,271n),RangeError);
});

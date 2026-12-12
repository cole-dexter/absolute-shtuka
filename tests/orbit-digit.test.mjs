import test from 'node:test';
import assert from 'node:assert/strict';
import {digitSums, curvatureReading} from '../docs/orbit-digit.js';

test('the last step separates the two first contacts at label 1 of rank 21', () => {
  assert.equal(digitSums(181).length, 60);
  assert.equal(digitSums(181).at(-2).residue, 143);
  assert.deepEqual(digitSums(181).at(-1), {series: 132, harmonic: 49, residue: 0});
  assert.deepEqual(digitSums(163).at(-1), {series: 58, harmonic: 65, residue: 123});
  for (const p of [2, 3, 4, 11.25, 169, 2003, NaN]) assert.throws(() => digitSums(p), RangeError);
});

function inverse(x, m) {
  let a = (x % m + m) % m, b = m, u = 1, v = 0;
  while (b) {
    const q = Math.floor(a/b);
    [a, b, u, v] = [b, a-q*b, v, u-q*v];
  }
  assert.equal(a, 1);
  return (u % m + m) % m;
}

// Use H=(3,6) directly instead of the translated point in the Python check.
// The walk ends at -H modulo p. There dy/(dx/(2y)) = 27, and the
// logarithm of [r]H is r times that of H. All products stay below 2^53.
function firstDigitFromH(p) {
  const m = p*p;
  let x = 3, y = 6;
  for (let r = 2; r <= 2*p; r++) {
    if ((x-3)%p === 0 && (y+6)%p === 0) {
      const digit = 6*((y+6)/p)*inverse(27*r, p);
      return (digit % p + p) % p;
    }
    const slope = r === 2 ? 27*inverse(12, m) % m : (y-6)*inverse(x-3, m) % m;
    const x1 = (slope*slope-x-3) % m;
    y = (slope*(x-x1)-y) % m;
    x = x1;
  }
  assert.fail('No return in the Hasse interval for ' + p);
}

test('the digit agrees with addition on the generator at every good prime through 2000', () => {
  const zeros = [];
  let total = 0;
  for (let p = 5; p <= 2000; p++) {
    let prime = true;
    for (let i = 2; i*i <= p; i++) if (p % i === 0) prime = false;
    if (!prime) continue;
    const digit = digitSums(p).at(-1).residue;
    assert.equal(digit, firstDigitFromH(p), 'p=' + p);
    if (digit === 0) zeros.push(p);
    total++;
  }
  assert.equal(total, 301);
  assert.deepEqual(zeros, [181]);
});

test('odd sums and curvature detect the same digit at split and inert primes', () => {
  for (let p = 5; p <= 2000; p++) {
    let prime = true;
    for (let i = 2; i*i <= p; i++) if (p%i === 0) prime = false;
    if (!prime) continue;
    const h = Math.floor(p/3);
    const terms = digitSums(p,true);
    assert.equal(terms.length, Math.round(p/6));
    assert(terms.every(({k},i) => k === 2*i+1 && k <= h));
    const digit = firstDigitFromH(p);
    const odd = curvatureReading(p,true);
    assert.deepEqual(odd, curvatureReading(p,false));
    assert.equal((4*odd.S + 3*digit) % p, 0);
    assert.equal(odd.inKernel, digit === 0);
    // Independent exact binomial for the first nonzero entry.
    let bin = 1n;
    for (let i = 1; i <= h; i++) bin = bin * BigInt(2*h+p%3-i) / BigInt(i);
    const C = Number(bin % BigInt(p));
    assert.notEqual(C, 0);
    assert.deepEqual(odd.row, [0, C, (p-odd.S)*C%p]);
    assert.equal(curvatureReading(p, true, odd.S).image, 0);
    assert.equal(curvatureReading(p, true, (odd.S+1)%p).image, C);
  }
});

test('the curvature row stays fixed when moving the line', () => {
  assert.deepEqual(curvatureReading(5).row, [0, 3, 4]);
  assert.deepEqual(curvatureReading(163,true), {row:[0,138,98], S:30, image:98, inKernel:false});
  assert.deepEqual(curvatureReading(163,true,30), {row:[0,138,98], S:30, image:0, inKernel:true});
  assert.deepEqual(curvatureReading(181), {row:[0,174,0], S:0, image:0, inKernel:true});
  assert.deepEqual(curvatureReading(181,true,1), {row:[0,174,0], S:0, image:174, inKernel:false});
  for (const c of [-1, 0.5, 181, NaN]) assert.throws(() => curvatureReading(181,true,c), RangeError);
});

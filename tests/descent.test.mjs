import {test} from 'node:test';
import assert from 'node:assert/strict';
import {candidatesAfterPrimes,probePrimes} from '../docs/descent.js';

test('all subsets of the four independent probes impose the expected conditions', () => {
  assert.deepEqual(probePrimes, [7,13,17,31]);
  assert.deepEqual(candidatesAfterPrimes([]), [-30,-15,-10,-6,-5,-3,-2,-1,1,2,3,5,6,10,15,30]);
  for (let subset = 0; subset < 16; subset++) {
    const selected = probePrimes.filter((p,i) => subset & (1<<i));
    for (const observed of [1,-1]) {
      const survivors = candidatesAfterPrimes(selected, observed);
      assert.equal(survivors.length, 16 / (2**selected.length));
      assert.ok(survivors.includes(observed));
      assert.deepEqual(candidatesAfterPrimes([...selected].reverse(), observed), survivors);
    }
  }
});

test('direct point counts independently identify the survivors, including sign', () => {
  // Independent brute-force two-dimensional count for y²=d z(z−1)(z−lambda).
  function count(p,d) {
    const lambda = Array.from({length:p},(_,z)=>z).find(z => (128*z-3) % p === 0);
    let points = 1;
    for (let x=0; x<p; x++) {
      for (let y=0; y<p; y++) {
        if ((y*y - d*x*(x-1)*(x-lambda)) % p === 0) points++;
      }
    }
    return points;
  }
  const all = candidatesAfterPrimes([]);
  for (const p of probePrimes) {
    for (const d of [1,-1]) {
      const actual = all.filter(k => count(p,k) === count(p,d));
      assert.deepEqual(candidatesAfterPrimes([p],d), actual);
    }
  }
  assert.deepEqual(candidatesAfterPrimes(probePrimes, 1), [1]);
  assert.deepEqual(candidatesAfterPrimes(probePrimes, -1), [-1]);
});

test('repeated probes give one condition and unlisted probes are rejected', () => {
  assert.deepEqual(candidatesAfterPrimes([7,7]), candidatesAfterPrimes([7]));
  assert.throws(() => candidatesAfterPrimes([2]), RangeError);
  assert.throws(() => candidatesAfterPrimes([7],0), RangeError);
});

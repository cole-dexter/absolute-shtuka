import test from 'node:test';
import assert from 'node:assert/strict';
import {orbitWeights} from '../docs/orbit-data.js';
import {orbitCertificate, orbitShareReading, sharesRouteLevel} from '../docs/orbit-shares.js';

test('verified prime counts distinguish exact weights, bounds and untested levels', () => {
  for (let n = 1; n <= 16; n++) {
    assert.equal(orbitCertificate(n).retained, 1000);
    assert.equal(orbitCertificate(n).composites, 0);
  }
  assert.deepEqual(orbitCertificate(14), {primes: 21, composites: 0, retained: 1000});
  assert.deepEqual(orbitCertificate(15), {primes: 25, composites: 0, retained: 1000});
  assert.deepEqual(orbitCertificate(16), {primes: 13, composites: 0, retained: 1000});
  assert.deepEqual(orbitCertificate(18), {primes: 17, composites: 0, retained: 1000});
  for (const n of [17, 19, 20, 21]) {
    const {retained, composites} = orbitCertificate(n);
    assert.ok(retained > 0 && retained < 1000 && composites > 0);
  }
  assert.deepEqual(orbitCertificate(20), {primes: 10, composites: 3, retained: 307});
  assert.deepEqual(orbitCertificate(21), {primes: 48, composites: 1, retained: 840});
  for (let n = 22; n <= 60; n++) assert.equal(orbitCertificate(n), null);
  for (const n of [0, 61, 2.5]) assert.throws(() => orbitCertificate(n), RangeError);
});

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-11, `${a} should equal ${b}`);

test('all sixty levels normalize the three measured log weights independently of the limiting ratio', () => {
  assert.equal(orbitWeights.length, 60);
  for (let n = 1; n <= 60; n++) {
    const {weights, measured, limits, total} = orbitShareReading(n);
    assert.equal(weights.length, 3);
    assert.ok(weights.every(w => Number.isFinite(w) && w >= 0));
    assert.deepEqual(limits, n % 3 === 0 ? [3/8, 3/8, 1/4] : [1/3, 1/3, 1/3]);
    assert.equal(total, orbitWeights[n-1].reduce((sum, w) => sum+w, 0));
    if (total === 0) assert.equal(measured, null);
    else {
      near(measured[0] + measured[1] + measured[2], 1);
      for (let j = 0; j < 3; j++) near(measured[j]*total, weights[j]);
    }
  }
});

test('the level 21 reading uses the supplied log weights and an empty level has undefined shares', () => {
  const {weights, measured} = orbitShareReading(21);
  assert.deepEqual(weights, [703.98214076, 703.89947466, 467.34479726]);
  assert.ok(weights[1] >= 2*Math.log(181));
  assert.ok(measured[1] > measured[2]);
  assert.deepEqual(orbitShareReading(1).measured, [0, 1, 0]);
  const empty = orbitShareReading(6, [0, 0, 0]);
  assert.equal(empty.total, 0);
  assert.equal(empty.measured, null);
  assert.deepEqual(empty.limits, [3/8, 3/8, 1/4]);
});

test('share links restore only recorded levels', () => {
  for (const n of [1, 20, 21, 60]) assert.equal(sharesRouteLevel('n=' + n), n);
  for (const bad of [undefined, '', 'n=0', 'n=61', 'n=3.5', 'n=1e1', 'n=-1', 'n=x']) {
    assert.equal(sharesRouteLevel(bad), 21);
  }
  for (const n of [0, 61, 1.5]) assert.throws(() => orbitShareReading(n), RangeError);
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {heightSnapshot, twistSnapshot} from '../docs/height-window.js';

test('the cube-free twist stays six while the primitive height and radical change', () => {
  const expected = [
    [1, 1n, 3n, [2n, 3n]],
    [3, 4913n, 55566n, [2n, 3n, 7n, 17n, 37n]],
    [5, 82055855698n, 18292184877327n, [2n, 3n, 3449n, 18269n, 26309n]]
  ];
  let previousHeight = 0;
  for (const [n, numerator, denominator, expectedPrimes] of expected) {
    const {a, b, c, cubeFree, cubeRoot, primes, height} = twistSnapshot(n);
    assert.equal(a, numerator);
    assert.equal(c, denominator);
    assert.equal(a + b, c);
    assert.equal(cubeFree, 6n);
    assert.equal(cubeFree * cubeRoot ** 3n, a * b * c);
    assert.deepEqual(primes, expectedPrimes);
    // X = -24t/c, Y = (24c - 48a)/c on Y² = X³ + 576.
    assert.equal((24n*c - 48n*a) ** 2n * c, (-24n*cubeRoot) ** 3n + 576n*c ** 3n);
    assert.ok(height > previousHeight);
    previousHeight = height;
  }
  assert.throws(() => twistSnapshot(2), RangeError);
});

test('each family member preserves the specified contacts and the good fiber at 7', () => {
  for (const t of [0, 1, 10, 100]) {
    const {a, b, c, depths, fiber} = heightSnapshot(t);
    assert.equal(a % 122, 3);
    assert.equal(b - a, 122);
    assert.equal(a + b, c);
    assert.deepEqual([c % 256, a % 9, b % 625], [128, 3, 125]);
    assert.deepEqual(depths, [7, 1, 3]);
    assert.deepEqual([fiber.good, fiber.lambda, fiber.points, fiber.trace], [true, 5, 12, -4]);
  }
  const {a, b, c} = heightSnapshot(100);
  assert.deepEqual([a, b, c], [122976000003, 122976000125, 245952000128]);
});

test('the cusp height tends down to log 2 while the arithmetic height rises', () => {
  let previous = heightSnapshot(0);
  assert.deepEqual([previous.a, previous.b, previous.c], [3, 125, 128]);
  for (const t of [1, 10, 100]) {
    const current = heightSnapshot(t);
    const {a, c, realHeight, height} = current;
    assert.equal(c - 2 * a, 122);
    assert.ok(Math.log(2) < realHeight && realHeight < previous.realHeight);
    assert.ok(previous.height < height && height <= 28);
    assert.ok(Math.abs(height - realHeight - Math.log(a)) < 1e-14);
    previous = current;
  }
  const {b, c} = heightSnapshot(1);
  assert.equal(b % 11, 0);
  assert.equal(c % 13, 0);
});

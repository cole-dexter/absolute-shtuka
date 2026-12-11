import {test} from 'node:test';
import assert from 'node:assert/strict';
import {heightSnapshot} from '../docs/height-window.js';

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

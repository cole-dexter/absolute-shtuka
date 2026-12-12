import assert from 'node:assert/strict';
import test from 'node:test';
import {flowReading} from '../docs/mark-flow.js';

const readings = ['mixed', 'two', 'odd'].flatMap(mode =>
  Array.from({length: 11}, (_, i) => flowReading(mode, i+2)));

test('both readings satisfy the correct congruences at every displayed level', () => {
  for (const {m, global, other} of readings) {
    let b = m;
    while (b % 2 === 0) b /= 2;
    const valid = Array.from({length: m}, (_, j) => j)
      .filter(j => j % b === 0 && (j-2) % (m/b) === 0);
    assert.deepEqual(valid, [other]);
    assert.equal(global, 2 % m);
    assert.ok(other <= m/2 && global <= m/2);
  }
});

test('each family is compatible under division, even across different levels', () => {
  for (const a of readings) for (const b of readings) {
    if (b.m % a.m) continue;
    assert.equal(b.other % a.m, a.other);
    assert.equal(b.global % a.m, a.global);
  }
});

test('mixed readings can stay half a turn away while the true mark approaches zero', () => {
  for (const {family, m, global, other} of readings) {
    if (family === 'mixed') {
      assert.equal(other/m, 0.5);
      assert.ok(global/m <= 0.1);
    } else assert.ok(other <= 2);
  }
});

test('invalid flow links return a valid level', () => {
  for (const input of [null, '__proto__', 'toString', 'invalid'])
    assert.deepEqual(flowReading(input, NaN), flowReading('mixed', 2));
});

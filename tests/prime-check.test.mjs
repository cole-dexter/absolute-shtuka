import {test} from 'node:test';
import assert from 'node:assert/strict';
import {examples, compareAtPrime} from '../docs/prime-check.js';

test('independent degree 5 and 7 computations give the displayed local exponents', () => {
  for (const [key, first, second] of [['five', -2, -10], ['seven', 3, 21]]) {
    for (const raised of [false, true]) {
      const x = compareAtPrime(key, raised, 'once');
      const expected = raised ? second : first;
      assert.equal(x.tangent, expected);
      assert.equal(x.differential, expected);
      assert.equal(x.index, Math.abs(expected));
    }
  }
});

test('at 2 a newly marked quotient reverses its discrepancy after minimalization', () => {
  const base = compareAtPrime('two', false, 'once');
  const ramified = compareAtPrime('two', true, 'once');
  assert.deepEqual([base.tangent, base.differential, base.gap], [0, -1, 1]);
  assert.deepEqual([ramified.tangent, ramified.differential, ramified.gap], [-1, 0, -1]);
  assert.deepEqual(ramified.depth, [0, 4]);
  assert.equal(compareAtPrime('two', true, 'cap').gap, 0);
  assert.notEqual(compareAtPrime('two', false, 'cap').gap, 0);
});

test('ratios on the original odd correspondence cannot see the dyadic weight change', () => {
  const reduced = compareAtPrime('three', true, 'once');
  const capped = compareAtPrime('three', true, 'cap');
  assert.deepEqual(reduced.depth, [14, 10]);
  assert.deepEqual(reduced.weights, [1, 1]);
  assert.deepEqual(capped.weights, [2, 2]);
  assert.deepEqual(reduced.traceLoss, [1, 1]);
  assert.deepEqual(capped.traceLoss, [0, 0]);
  assert.equal(reduced.gap, 0);
  assert.equal(capped.gap, 0);
  assert.equal(compareAtPrime('three', true, 'depth').gap, -4);
  assert.equal(compareAtPrime('five', false, 'depth').gap, -4);
});

test('extensions meet the trace bound and the reduced rule recovers the log different', () => {
  for (const [key, x] of Object.entries(examples)) {
    for (const rule of ['once', 'cap', 'depth']) {
      const {gap, traceLoss} = compareAtPrime(key, true, rule);
      if (key !== 'two' && rule !== 'depth') assert.equal(gap, 0);
      traceLoss.forEach((loss, i) => {
        assert.ok(0 <= loss && loss <= x.different);
        if (rule === 'once') assert.equal(loss, x.depth[i] ? x.ramification - 1 : 0);
      });
    }
  }
});

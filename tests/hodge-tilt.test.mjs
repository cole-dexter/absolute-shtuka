import {test} from 'node:test';
import assert from 'node:assert/strict';
import {hodgeReading, legendreRulers, isogenyTilt} from '../docs/hodge-tilt.js';

test('the two local rulers give the exact Legendre Kodaira–Spencer coefficients', () => {
  assert.deepEqual(legendreRulers.map(r => [r.point, r.unit]), [['3/128','25/256'], ['27/32','9/64']]);
  const readings = legendreRulers.map(r => hodgeReading(r, 4));
  assert.deepEqual(readings.map(r => r.perParameter), ['-8192/375', '-512/135']);
  assert.deepEqual(readings.map(r => r.coefficient), ['-32/15', '-8/15']);
});

test('signed quarter ticks scale the derivative with a common fixed graphical scale', () => {
  for (const ruler of legendreRulers) {
    const {a,b,c,radical} = ruler;
    const lambda = a / c, unit = a * b / (c * radical);
    for (let quarters = -4; quarters <= 4; quarters++) {
      const data = hodgeReading(ruler, quarters);
      const slope = quarters / 4 * unit / (2 * lambda * (lambda - 1));
      assert.ok(Math.abs(slope - data.slope) < 1e-14);
    }
  }
  assert.deepEqual(legendreRulers.map(r => hodgeReading(r, 0).coefficient), ['0','0']);
  assert.deepEqual(legendreRulers.map(r => hodgeReading(r, -1).coefficient), ['8/15','2/15']);
});

test('the degree-three pullback commutes with the Kodaira–Spencer maps on the whole signed ruler', () => {
  assert.deepEqual(isogenyTilt(4), {sourcePath: '-16/5', targetPath: '-16/5'});
  for (let quarters = -4; quarters <= 4; quarters++) {
    const {sourcePath, targetPath} = isogenyTilt(quarters);
    assert.equal(sourcePath, targetPath);
    const [n, d = 1] = sourcePath.split('/').map(Number);
    assert.equal(n / d, -16 * quarters / 20 || 0);
  }
});

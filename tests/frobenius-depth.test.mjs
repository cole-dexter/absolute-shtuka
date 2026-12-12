import test from 'node:test';
import assert from 'node:assert/strict';
import {depthReading, depthRouteLevel, liftReading} from '../docs/frobenius-depth.js';

const p = 53n;
const modulus = p ** 8n;
const mod = value => (value % modulus + modulus) % modulus;
function inverse(a) {
  assert.notEqual(a % p, 0n);
  let u = 1n;
  for (let e = (p - 1n) * p ** 7n - 1n; e > 0n; e >>= 1n) {
    if (e & 1n) u = mod(u * a);
    a = mod(a * a);
  }
  return u;
}

// Work on X = 4x, Y = 8y + 4, Y² = X³ + A X + 16. This rescales both
// logarithms by the same unit. U has order 53 modulo 53, so we can add
// U successively up through [52]U with unit denominators.
const A = 16n * 1271n;
const U = [0n, 4n], V = [8n, 404n];
function addU([x, y], coefficient = A) {
  const slope = x === 0n ? coefficient * inverse(8n) : (y - 4n) * inverse(x);
  const X = mod(slope * slope - x);
  return [X, mod(-4n - slope * X)];
}

// In the last addition the result reduces to the origin. Use the reciprocal
// slope s so z = −X/Y can be calculated before any division by a nonunit.
function parameterOfSum([x, y], [u, v]) {
  const s = mod((u - x) * inverse(v - y));
  assert.equal(s % p, 0n);
  const numerator = mod(1n - (x + u) * s ** 2n); // s² X
  return mod(-s * numerator * inverse(x * s ** 2n - numerator - y * s ** 3n));
}

test('independent group law and formal logarithms recover all six digits and pole depths', () => {
  let order = 1; // origin
  for (let x = 0n; x < p; x++) for (let y = 0n; y < p; y++) {
    if ((y * y - x ** 3n - A * x - 16n) % p === 0n) order++;
  }
  assert.equal(order, 53);
  const four = addU(addU(addU(U)));
  assert.deepEqual(four.map(c => c % p), V.map(c => c % p));
  let point = four;
  for (let i = 4; i < 52; i++) point = addU(point);
  const zR = parameterOfSum(point, U);
  const zT = parameterOfSum(V, [four[0], -four[1]]);
  assert.equal(zR % (p ** 2n), 0n);
  // ℓ(z) = z + (2A/5)z⁵ + O(z⁷). At zR we need precision p^8 and
  // at zT only p^7 because we evaluate ℓ([53]Qₙ) = ℓ([53]U) + 53nℓ(T).
  const logT = mod(zT + 2n * A * zT ** 5n * inverse(5n));
  const xi = mod(-zR / (p ** 2n) * inverse(logT / p)) % (p ** 6n);
  for (let k = 1; k <= 6; k++) {
    const {n, prefix, target, excess, depth, divisions} = depthReading(k);
    assert.equal(n, [0, 22, 711, 56891, 4820955, 91616246][k - 1]);
    assert.equal(BigInt(n), xi % p ** BigInt(k - 1));
    assert.deepEqual(target, Array.from({length: 6}, (_, i) => Number(xi / p ** BigInt(i) % p)));
    assert.equal(prefix.reduceRight((a, b) => 53 * a + b, 0), n);
    const log = mod(zR + p * BigInt(n) * logT);
    assert.notEqual(log, 0n);
    let valuation = 0;
    while (log % p ** BigInt(valuation + 1) === 0n) valuation++;
    assert.equal(excess, valuation - 1);
    assert.equal(depth, 2 * valuation);
    assert.equal(divisions, 0);
  }
});

test('depth links select a known mark or return to U', () => {
  for (let k = 1; k <= 6; k++) assert.equal(depthRouteLevel('?k=' + k), k);
  for (const query of [undefined, '', 'k=0', 'k=-1', 'k=7', 'k=3.5', 'k=2e0', 'n=22']) {
    assert.equal(depthRouteLevel(query), 1);
  }
  for (const bad of [0, 7, 2.5, '2', NaN]) assert.throws(() => depthReading(bad), RangeError);
});

test('all next digits separate point return and curve lift at precision 53³', () => {
  const markHits = [], curveHits = [];
  for (let digit = 0; digit < 53; digit++) {
    const {coefficient, mark, curve, components, incidence} = liftReading(digit);
    assert.equal(components, digit === 47 ? 2809 : 53);
    assert.equal(incidence, digit === 37);
    assert.equal(coefficient, 1271 + 53*53*digit);
    const a = 16n * BigInt(coefficient);
    let point = U;
    for (let i = 1; i < 52; i++) point = addU(point, a);
    // Returning to the original frame multiplies the leading term by two.
    const z = mod(2n * parameterOfSum(point, U));
    assert.equal(z % (p*p), 0n);
    assert.equal(mark, Number(z / (p*p) % p));
    // Independent zero test for the curve using polclass(-211) in PARI.
    const j = mod(1728n * 4n * a**3n * inverse(4n * a**3n + 27n * 16n**2n));
    const H = j**3n + 65873587288630099968n*j**2n + 277390576406111100862464n*j + 5310823021408898698117644288n;
    assert.equal(H % (p*p), 0n);
    assert.equal(curve === 0, H % (p**3n) === 0n);
    assert.equal((mark - curve + 53) % 53, 2);
    if (!mark) markHits.push(digit);
    if (!curve) curveHits.push(digit);
  }
  assert.deepEqual(markHits, [37]);
  assert.deepEqual(curveHits, [47]);
  for (const bad of [-1, 53, 0.5, '47']) assert.throws(() => liftReading(bad), RangeError);
});

import assert from 'node:assert/strict';
import {test} from 'node:test';
import {frobeniusProbe, unitRootComparison} from '../docs/frobenius.js';
import {createIsogenyComparison} from '../docs/isogeny-comparison.js';
import {degreeThreeParameters} from '../docs/isogeny.js';
import {agmWithOne, periodRatio} from '../docs/legendre.js';

const {source, target, kernelX} = degreeThreeParameters(-5n);
const asNumber = ([n,d]) => Number(n) / Number(d);
const a = asNumber(source), b = asNumber(target), z = asNumber(kernelX);
const cubic = (x,lambda) => x * (x - 1) * (x - lambda);

test('Vélu normalization and independent complex periods give the raw area in the displayed direction', () => {
  // U(X) is the abscissa of the normalized Vélu quotient.
  const U = x => 2 * (cubic(x,a) + cubic(z,a)) / (x-z)**2 - x - 4*z + 2*(1+a);
  const scale = Math.sqrt(U(1) - U(0));
  assert.ok(Math.abs(scale - 3/2) < 1e-13);
  assert.ok(Math.abs((U(a) - U(0)) / scale**2 - b) < 1e-13);
  // For ω = dx/(2y), the rescaling of the quotient coordinates by
  // X'= (U-U(0))/s², Y'= U'(X)y/s³ gives q*ω' = s ω.
  // Independently, its complex area is proportional to K(sqrt(λ))² Im τ.
  const periodArea = lambda => periodRatio(lambda) / agmWithOne(Math.sqrt(1-lambda))**2;
  const ratio = periodArea(b) / periodArea(a);
  assert.ok(Math.abs(ratio - 3/4) < 1e-13);
  assert.ok(Math.abs(3 * ratio - scale**2) < 1e-13);
});

test('explicit integral minimal models give pullback 3 and target/source area 3', () => {
  // X=u²x, Y=u³y clears denominators. A minimal generator is then ω/u.
  // The odd-prime discriminant valuations are below 12. At 2 rule out
  // a division of weights by 2 using all admissible translations mod 64.
  const scalings = [16,8];
  for (const [index,lambda] of [a,b].entries()) {
    const u = scalings[index];
    const a2 = -(1+lambda) * u**2, a4 = lambda * u**4;
    assert.ok(Number.isInteger(a2) && Number.isInteger(a4));
    // 16 λ²(1−λ)² u^12. Use integers and verify every odd factor.
    const delta = 16n * BigInt(a4)**2n * BigInt(a2*a2 - 4*a4);
    let remaining = delta;
    for (const prime of [2n,3n,5n]) {
      let order = 0;
      while (remaining % prime === 0n) { remaining /= prime; order++; }
      if (prime !== 2n) assert.ok(order < 12);
    }
    assert.equal(remaining, 1n);
    for (let r=0; r<64; r++) {
      for (let s=0; s<16; s++) {
        if ((a2 + 3*r - s*s) % 4) continue;
        for (let t=0; t<64; t+=4) {
          if ((a4 + 2*r*a2 + 3*r*r - 2*s*t) % 16) continue;
          assert.notEqual((r*a4 + r*r*a2 + r**3 - t*t) % 64, 0);
        }
      }
    }
  }
  const integralFactor = (3/2) * scalings[0] / scalings[1];
  assert.equal(integralFactor, 3);
  assert.equal(integralFactor**2/3, 3);
  assert.equal((3/4) * (scalings[0]/scalings[1])**2, 3);
});

test('the reduced quotient squared and tripling have identical abscissas and opposite differential signs', () => {
  const p = 7;
  const residue = n => ((n % p) + p) % p;
  const trim = coefficients => {
    const reduced = coefficients.map(residue);
    while (reduced.length && reduced.at(-1) === 0) reduced.pop();
    return reduced;
  };
  const sum = (u,v,factor = 1) => trim(Array.from({length:Math.max(u.length,v.length)},
    (_,i) => (u[i] ?? 0) + factor * (v[i] ?? 0)));
  const mul = (u,v) => {
    const result = Array(u.length + v.length - 1).fill(0);
    u.forEach((c,i) => v.forEach((d,j) => result[i+j] += c*d));
    return trim(result);
  };
  const square = u => mul(u,u);
  const sourceProbe = frobeniusProbe(...source.map(Number), p);
  const targetProbe = frobeniusProbe(...target.map(Number), p);
  assert.equal(sourceProbe.lambda,5);
  assert.deepEqual(targetProbe,sourceProbe);
  assert.equal(sourceProbe.points,12);
  // Mod 7, z=2 and s=5. Get U−U(0) directly from Vélu in the function field.
  const x = [0,1], g = [0,5,1,1];
  const D = square([-2,1]);
  const uNumerator = sum(mul([2],sum(g,[1])),mul([4,-1],D)); // 2g(2)=2
  const uZero = residue(uNumerator[0] * 2); // 1/D(0) = 1/4 = 2
  const N = mul([2],sum(uNumerator,D,-uZero)); // 1/s² = 2
  assert.deepEqual(N,mul(mul([2],x),square([1,1])));
  // R=N/D. Substitute it into 2X(X+1)²/(X−2)².
  const q2N = mul(mul([2],N),square(sum(N,D)));
  const q2D = mul(D,square(sum(N,D,-2)));
  // Standard division polynomials for E_5 give x([3]P).
  const psi3 = [3,0,2,4,3], psi4Over2y = [2,5,2,0,1,4,2];
  const tripleD = square(psi3), tripleN = sum(mul(x,tripleD),mul(g,psi4Over2y),-4);
  assert.deepEqual(mul(q2N,tripleD),mul(tripleN,q2D));
  assert.equal(residue(5**2),residue(-3));
  assert.notEqual(residue(5**2),3);
  const {periodRoot,modulus} = unitRootComparison(sourceProbe);
  assert.equal(periodRoot,10);
  const quotientRoot = modulus-periodRoot-2;
  assert.equal(quotientRoot,37);
  assert.equal(quotientRoot**2 % modulus,modulus-3);
});

test('norm panel opens for its route, is collapsible, and distinguishes the two differential units', () => {
  const elements = new Map();
  const host = {
    innerHTML:'',
    querySelector(selector) {
      if (!elements.has(selector)) elements.set(selector, {
        value:'minimal', style:{}, addEventListener(name,listener) { this[name] = listener; }
      });
      return elements.get(selector);
    }
  };
  const {setOpen} = createIsogenyComparison(host);
  assert.match(host.innerHTML,/<details class="isogeny-comparison">/);
  assert.match(host.innerHTML,/q gives 37/);
  setOpen(true);
  assert.equal(elements.get('.isogeny-comparison').open,true);
  assert.equal(elements.get('[data-ic-coefficient]').textContent,'3');
  assert.equal(elements.get('[data-ic-ratio]').textContent,'3');
  const select = elements.get('select');
  select.value = 'legendre';
  select.change();
  assert.equal(elements.get('[data-ic-coefficient]').textContent,'3/2');
  assert.equal(elements.get('[data-ic-ratio]').textContent,'3/4');
  assert.equal(elements.get('[data-ic-area]').style.width,'25%');
  setOpen(false);
  assert.equal(elements.get('.isogeny-comparison').open,false);
});

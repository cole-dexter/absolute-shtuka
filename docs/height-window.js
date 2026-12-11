import {frobeniusProbe} from './frobenius.js';

const settings = [0, 1, 10, 100];
const step = 256 * 9 * 625 * 7;

function depth(value, prime) {
  let order = 0;
  while (value % prime === 0) {
    value /= prime;
    order++;
  }
  return order;
}

export function heightSnapshot(t) {
  if (!settings.includes(t)) throw new RangeError('Choose one of the four displayed values of t.');
  const s = step * t;
  const a = 3 + 122 * s;
  const b = 125 + 122 * s;
  const c = a + b;
  return {
    a, b, c,
    depths: [depth(c, 2), depth(a, 3), depth(b, 5)],
    fiber: frobeniusProbe(a, c, 7),
    realHeight: Math.log(c / Math.min(a, b)),
    height: Math.log(c)
  };
}

export function createHeightWindow(host) {
  host.innerHTML = `
    <details class="height-window">
      <summary>Keep four prime readings fixed and change the height</summary>
      <p>Start with 3 + 125 = 128. Choose a larger triple to see what the same four primes can tell you about its size.</p>
      <label>Family member <i>t</i>
        <select data-height-setting>
          ${settings.map(t => `<option value="${t}">${t}</option>`).join('')}
        </select>
      </label>
      <div aria-live="polite" aria-atomic="true">
        <p>Parameter λ = <strong><span data-numerator></span>/<wbr><span data-denominator></span></strong>, with b = <span data-complement></span>.</p>
        <dl class="height-readings">
          <dt>Real cusp height · log(c/min(a, b))</dt>
          <dd><span data-real-height></span> <meter min="0" max="28" value="0" aria-label="Real cusp height on a scale from 0 to 28"></meter></dd>
          <dt>Arithmetic height · log c</dt>
          <dd><span data-arithmetic-height></span> <meter min="0" max="28" value="0" aria-label="Arithmetic height on a scale from 0 to 28"></meter></dd>
        </dl>
      </div>
      <p data-contacts></p>
      <p data-trace></p>
      <details class="height-proof">
        <summary>Why the four readings agree</summary>
        <p>Put s = (256 × 9 × 625 × 7)t. Set a = 3 + 122s, b = 125 + 122s, and c = a + b. Every common divisor of a and b divides their difference 122, and a leaves remainder 3 modulo 122. The triple is therefore coprime.</p>
        <p>At 2, c ≡ 128 modulo 256 gives exactly seven factors of 2. At 3, a ≡ 3 modulo 9 gives one factor of 3. At 5, b ≡ 125 modulo 625 gives three factors of 5. At 7 the fraction reduces to 3/2 ≡ 5. The same smooth curve y² = x(x − 1)(x − 5) therefore gives the same point count at 7 each time.</p>
        <p>Since b − a = 122, the distance from λ to ½ is exactly 61/c. As t grows, the real cusp height approaches log 2 while log c grows without bound. Their difference is exactly log a. The fractions are distinct even when their real readings round to the same five decimals.</p>
        <p>The cusp height measures how close the real parameter comes to 0 or 1. For the usual projective height of [λ:1], the real summand is log max(1, |λ|) = 0 throughout this family. Its finite summands add to log c.</p>
        <p>The abc conjecture uses every prime dividing the triple. At t = 1, for instance, 11 divides b and 13 divides c. Those primes change the radical even while the four displayed readings stay fixed.</p>
      </details>
    </details>`;

  const select = host.querySelector('[data-height-setting]');
  const meters = host.querySelectorAll('meter');
  function render() {
    const {a, b, c, depths, fiber, realHeight, height} = heightSnapshot(Number(select.value));
    host.querySelector('[data-numerator]').textContent = a;
    host.querySelector('[data-complement]').textContent = b;
    host.querySelector('[data-denominator]').textContent = c;
    host.querySelector('[data-real-height]').textContent = realHeight.toFixed(5);
    host.querySelector('[data-arithmetic-height]').textContent = height.toFixed(5);
    meters[0].value = realHeight;
    meters[1].value = height;
    host.querySelector('[data-contacts]').textContent =
      `Contact depths stay fixed. At 2, λ meets ∞ to depth ${depths[0]}. At 3, it meets 0 to depth ${depths[1]}. At 5, it meets 1 to depth ${depths[2]}.`;
    host.querySelector('[data-trace]').textContent =
      `At the good prime 7, the Legendre curve has ${fiber.points} points over 𝔽₇, giving Frobenius trace 7 + 1 − ${fiber.points} = ${String(fiber.trace).replace('-', '−')}.`;
  }
  select.addEventListener('change', render);
  render();
}

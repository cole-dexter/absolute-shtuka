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

// Reduced x = (24 − Y)/48 for Q, 3Q and 5Q on the cubic in SYMMETRY.md.
const twistMembers = new Map([
  [1, [1n, 3n]], [3, [4913n, 55566n]], [5, [82055855698n, 18292184877327n]]
]);

export function twistSnapshot(multiple) {
  if (!twistMembers.has(multiple)) throw new RangeError('Choose Q, 3Q or 5Q.');
  const [a, c] = twistMembers.get(multiple);
  const b = c - a;
  let residual = a * b * c;
  let cubeRoot = 1n, cubeFree = 1n;
  const primes = [];
  // The largest trial divisor for the displayed triples is 26,309.
  for (let prime = 2n; prime * prime <= residual; prime += prime === 2n ? 1n : 2n) {
    if (residual % prime !== 0n) continue;
    let exponent = 0n;
    while (residual % prime === 0n) {
      residual /= prime;
      exponent++;
    }
    primes.push(prime);
    cubeRoot *= prime ** (exponent / 3n);
    cubeFree *= prime ** (exponent % 3n);
  }
  if (residual > 1n) {
    primes.push(residual);
    cubeFree *= residual;
  }
  return {a, b, c, cubeRoot, cubeFree, primes, height: Math.log(Number(c))};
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
    </details>
    <details class="height-window" data-twist-window>
      <summary>Keep the cubic twist fixed and change the height</summary>
      <p>Start at Q = (−8, 8) on Y² = X³ + 576. At each selected multiple of Q, write (24 − Y)/48 as a reduced fraction a/c and set b = c − a. Remove every cube factor from abc. Which primes can disappear?</p>
      <label>Point on the cubic <select data-twist-multiple>
        <option value="1">Q</option><option value="3">3Q</option><option value="5">5Q</option>
      </select></label>
      <div aria-live="polite" aria-atomic="true">
        <p>Primitive triple <strong data-twist-triple></strong></p>
        <dl class="height-readings">
          <dt>Arithmetic height · log c</dt>
          <dd><span data-twist-height></span> <meter data-twist-meter min="0" max="32" value="0" aria-label="Arithmetic height on a scale from 0 to 32"></meter></dd>
          <dt>Cube-free part of abc</dt><dd data-twist-free></dd>
        </dl>
        <p data-twist-identity></p>
        <p data-twist-primes></p>
      </div>
      <p>The original triple 3 + 125 = 128 gives another point on this cubic, (−15/4, 183/8). Its product is 6 × 20³.</p>
      <a href="https://github.com/cole-dexter/absolute-shtuka/blob/main/research/foundations/SYMMETRY.md">Read the fixed-twist calculation</a>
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

  const twist = host.querySelector('[data-twist-window]');
  const control = twist.querySelector('select');
  function renderTwist() {
    const {a, b, c, cubeRoot, cubeFree, primes, height} = twistSnapshot(Number(control.value));
    twist.querySelector('[data-twist-triple]').textContent = `${a} + ${b} = ${c}`;
    twist.querySelector('[data-twist-height]').textContent = height.toFixed(5);
    twist.querySelector('meter').value = height;
    twist.querySelector('[data-twist-free]').textContent = String(cubeFree);
    twist.querySelector('[data-twist-identity]').textContent = `The product factors as abc = ${cubeFree} × ${cubeRoot}³.`;
    const missing = primes.filter(p => cubeFree % p !== 0n);
    twist.querySelector('[data-twist-primes]').textContent = missing.length ?
      'The radical also counts the primes ' + missing.join(', ') + ' from the cube factor.' :
      'Both primes in the radical, 2 and 3, appear in the cube-free part.';
  }
  control.addEventListener('change', () => {
    renderTwist();
    if (location.hash.startsWith('#research')) {
      history.replaceState(history.state, '', '#research/height?view=twist&multiple=' + control.value);
    }
  });
  renderTwist();
  return query => {
    const params = new URLSearchParams(query);
    const showTwist = params.get('view') === 'twist';
    if (showTwist) {
      const n = Number(params.get('multiple'));
      control.value = String(twistMembers.has(n) ? n : 1);
      renderTwist();
    }
    const selected = showTwist ? twist : host.querySelector('details');
    selected.open = true;
    selected.scrollIntoView({block: 'start'});
  };
}

// The cap keeps intermediate products exact and covers the Python check.
function inverses(p) {
  if (!Number.isInteger(p) || p < 5 || p > 2000) throw new RangeError('Choose a prime from 5 through 2000.');
  for (let d = 2; d*d <= p; d++) if (p % d === 0) throw new RangeError('Choose a prime.');
  const inv = [0, 1];
  for (let i = 2; i < p; i++) inv[i] = p - (Math.floor(p/i)*inv[p%i]) % p;
  return inv;
}

// HYPERGEOMETRIC.md (1) uses base 3 and a harmonic correction. The two
// symmetries in ODD-DIGIT.md (1) leave only odd powers with base 2.
export function digitSums(p, odd = false) {
  const inv = inverses(p);
  const e = p % 3, base = odd ? 2 : 3;
  const sums = [];
  let weight = 1, up = 1, down = 1, series = 0, harmonic = 0;
  for (let j = 0; j < Math.floor(p/3); j++) {
    weight = weight*(3*j+e)*inv[3*j+2*e] % p;
    up = up*base % p;
    down = down*inv[base] % p;
    if (odd && j % 2 === 1) continue;
    series = (series + weight*(up-down+p)*inv[j+1]) % p;
    if (odd) {
      sums.push({k: j+1, residue: series});
    } else {
      harmonic = (harmonic + 2*(p-inv[3])*inv[j+1]) % p;
      sums.push({series, harmonic, residue: (series + harmonic) % p});
    }
  }
  return sums;
}

// ODD-DIGIT.md (2). Only the completed sums satisfy 4 S = −3 B.
// The column (0,c,1) tests the original mark exactly when c=0.
export function curvatureReading(p, odd = false, c = 0) {
  const inv = inverses(p);
  if (!Number.isInteger(c) || c < 0 || c >= p) throw new RangeError('Choose a residue modulo the prime.');
  const h = Math.floor(p/3), e = p%3;
  let C = 1;
  for (let i = 1; i <= h; i++) C = C*(h+e-1+i)*inv[i] % p;
  const {residue} = digitSums(p, odd).at(-1);
  const S = odd ? residue : (p-3)*residue*inv[4] % p;
  const third = (p-S)*C % p;
  const image = (third + c*C) % p;
  return {row: [0, C, third], S, image, inKernel: image === 0};
}

export function createDigitProbe(root) {
  root.innerHTML = `
    <summary>Why does 181 add a layer?</summary>
    <p>Both primes first arrive at label 1 at level 21. Watch the remainder change as terms enter the sum. Only the last bar decides the test.</p>
    <div class="os-controls">
      <div class="os-compare" role="group" aria-label="Choose a prime at level 21">
        <span>Prime</span><button type="button" data-digit-p="163">163</button><button type="button" data-digit-p="181">181</button>
      </div>
      <div class="os-compare os-methods" role="group" aria-label="Choose the sum">
        <button type="button" data-digit-sum="full">Full sum</button><button type="button" data-digit-sum="odd">Odd indices</button>
      </div>
      <label for="os-step">Terms <output for="os-step"></output></label>
    </div>
    <div class="os-sums" aria-hidden="true"></div>
    <input type="range" id="os-step" min="1" step="1">
    <div aria-live="polite" aria-atomic="true">
      <div class="os-equation"></div>
      <p class="os-verdict"></p>
    </div>
    <div class="os-curvature">
      <div>
        <span>First row of <i>p</i>-curvature</span>
        <div class="os-row" role="img" aria-label="Curvature row">
          <span>0</span><span></span><span></span>
        </div>
      </div>
      <div class="os-move">
        <div role="status" aria-atomic="true">
          <strong class="os-kernel"></strong>
          <div class="os-image"></div>
        </div>
        <button type="button" class="os-shift"></button>
      </div>
    </div>
    <p class="os-source">Both sums test the same marked line. The full sum includes a harmonic correction. A symmetry cancels it and the even terms after a change of variable. The shorter sum has the same zero test, but its other remainders can differ.</p>
    <p class="os-source">Our fixed connection gives a matrix at each prime. Its other two rows vanish. A line lies in the kernel when the matrix sends it to zero. Only the original line through (0, 0, 1) measures this point’s depth. The total extra weight across primes is still open.</p>`;
  const get = selector => root.querySelector(selector);
  const slider = get('#os-step');
  const graph = get('.os-sums');
  const row = get('.os-row');
  const shift = get('.os-shift');
  const buttons = root.querySelectorAll('[data-digit-p]');
  const methods = root.querySelectorAll('[data-digit-sum]');
  let p, odd, sums, c;

  function showLine() {
    const {row: entries, image, S, inKernel} = curvatureReading(p, odd, c);
    for (const [i, cell] of Array.from(row.children).entries()) cell.textContent = entries[i];
    row.setAttribute('aria-label', `First row of curvature modulo ${p} is ${entries.join(', ')}. Other rows are zero.`);
    const label = c === 0 ? 'Original line' : 'Trial line';
    get('.os-kernel').textContent = label + (inKernel ? ' in the kernel' : ' outside the kernel');
    get('.os-image').textContent = `(0, ${c}, 1) → (${image}, 0, 0)`;
    shift.textContent = c === 0 ? `Try (0, ${S || 1}, 1)` : 'Restore original line';
    shift.onclick = () => {
      c = c === 0 ? S || 1 : 0;
      showLine();
    };
  }
  function update() {
    const count = Number(slider.value);
    const {series, harmonic, residue, k} = sums[count-1];
    const complete = count === sums.length;
    get('output').textContent = count + ' / ' + sums.length;
    slider.setAttribute('aria-valuetext', `${count} of ${sums.length} terms, remainder ${residue}`);
    get('.os-equation').textContent = odd
      ? `Through k = ${k} · S ≡ ${residue} (mod ${p})`
      : `${series} + ${harmonic} ≡ ${residue} (mod ${p})`;
    get('.os-verdict').textContent = !complete
      ? 'Partial sum. Move to term ' + sums.length + ' to test the depth.'
      : residue === 0
        ? 'Zero signals at least one extra layer. A separate calculation at 181 gives exactly two layers in total, or contact depth six.'
        : 'A nonzero remainder gives exactly one layer, or contact depth three. Counting this prime once keeps all its weight.';
    get('.os-curvature').hidden = !complete;
    if (complete) showLine();
    for (const [i, bar] of Array.from(graph.children).entries()) {
      bar.className = i === count-1 ? 'selected' : i < count ? 'included' : '';
    }
  }
  function choose(prime, useOdd) {
    p = prime;
    odd = useOdd;
    c = 0;
    sums = digitSums(p, odd);
    slider.max = sums.length;
    slider.value = sums.length;
    for (const button of buttons) button.setAttribute('aria-pressed', String(Number(button.dataset.digitP) === p));
    for (const button of methods) button.setAttribute('aria-pressed', String((button.dataset.digitSum === 'odd') === odd));
    graph.replaceChildren(...sums.map(({residue}) => {
      const bar = document.createElement('i');
      bar.style.height = (residue / (p-1) * 100) + '%';
      return bar;
    }));
    update();
  }
  for (const button of buttons) button.addEventListener('click', () => choose(Number(button.dataset.digitP), odd));
  for (const button of methods) button.addEventListener('click', () => choose(p, button.dataset.digitSum === 'odd'));
  slider.addEventListener('input', update);
  choose(181, false);
}

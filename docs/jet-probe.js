const beta = 42;
const fixedPoints = ['2', '−ζ', '1/2', '1 + ζ', '−1'];

function mod(n, modulus) {
  return ((n % modulus) + modulus) % modulus;
}

function inverse(n, modulus) {
  for (let u = 1; u < modulus; u++) {
    if (mod(n * u, modulus) === 1) return u;
  }
  throw new RangeError('A unit is required for division.');
}

export function jetReading(t) {
  if (!Number.isInteger(t) || t < 0 || t >= 49 || t % 7 < 2) {
    throw new RangeError('Choose an interior residue class modulo 49.');
  }
  const a = t % 7;
  const j = (t - a) / 7;
  const numerator = t*t - beta*t + beta;
  const denominator = 1 + beta*t*(t - 1);
  const ratio = mod(numerator * inverse(denominator, 49), 49);
  const image = mod(t * ratio ** 3, 49);
  // Cancel 7 first. beta/7 = 6 is a unit modulo 7.
  const delta = mod((image - t) / 7 * inverse(beta / 7, 7), 7);
  const ks = mod(-delta * inverse(2*a*(1 - a), 7), 7);
  return {t, a, j, image, delta, ks};
}

export function jetRouteValue(queryString) {
  const literal = new URLSearchParams(queryString).get('t');
  if (!literal || !/^[+-]?\d+$/.test(literal.trim())) return 5;
  const t = mod(Number(BigInt(literal.trim()) % 49n), 49);
  return t % 7 < 2 ? 5 : t;
}

// Recover five digits by iteration. At step n we divide by 7^(n+1),
// so keeping ten digits at the start is enough for n <= 4.
export function jetIterations(numerator, denominator) {
  const modulus = 7n ** 10n;
  const reduce = n => (n % modulus + modulus) % modulus;
  function divide(n, unit) {
    let a = reduce(unit), b = modulus, x = 1n, y = 0n;
    while (b) {
      const quotient = a / b;
      [a,b] = [b,a % b];
      [x,y] = [y,x-quotient*y];
    }
    if (a !== 1n) throw new RangeError('Division requires a 7-adic unit.');
    return reduce(n*x);
  }

  // Newton lifting at the unique root beta = 0 mod 7.
  let beta = 0n;
  for (let i = 0; i < 4; i++) {
    beta = reduce(beta - divide(beta*beta+beta+7n, 2n*beta+1n));
  }
  let t = divide(BigInt(numerator), BigInt(denominator));
  if (t % 7n < 2n) throw new RangeError('Choose an interior 7-adic disk.');
  const zeta = divide(-beta-2n, 3n);
  const center = [2n, -zeta, divide(1n,2n), 1n+zeta, -1n][Number(t % 7n)-2];
  const A = x => reduce(x*x-beta*x+beta);
  const steps = [];
  let unit = 1n;
  for (let n = 0; n < 5; n++) {
    const scale = 7n**BigInt(n+1);
    if ((t-center) % scale) throw new Error('Lost the fixed-point congruence.');
    const value = divide((t-center)/scale, unit) % scale;
    steps.push({value: Number(value), digit: Number(value/(scale/7n)), modulus: Number(scale)});
    const d = 1n+beta*t*(t-1n);
    const cover = divide(A(t)*A(1n-t),d*d);
    unit = reduce(unit*(beta/7n)*cover**2n);
    t = reduce(t*divide(A(t), d)**3n);
  }
  return steps;
}

function mountIterations(root) {
  const readings = [jetIterations(3,128), jetIterations(1,9)];
  const slider = root.querySelector('#jp-iterations');
  const rows = root.querySelectorAll('.jp-compare:not(:first-child)');
  function update() {
    const n = Number(slider.value);
    const modulus = readings[0][n].modulus;
    root.querySelector('.jp-count').textContent = n;
    root.querySelector('.jp-precision').textContent = 'mod ' + modulus;
    rows.forEach((row, i) => {
      row.querySelector('strong').textContent = readings[i][n].value;
      const digits = readings[i].map(({digit}, j) => {
        const tile = document.createElement('span');
        tile.textContent = j <= n ? digit : '·';
        if (j === n) tile.className = 'jp-new';
        return tile;
      });
      row.querySelector('.jp-digits').replaceChildren(...digits);
    });
    const message = n === 0 ? 'Both start with 5. Move the slider to expose another digit.' :
      'The second digits are 5 and 2. The two displacements already differ modulo 49.';
    root.querySelector('.jp-observation').textContent = message;
  }
  slider.addEventListener('input', update);
  update();
}


export function createJetProbe(root) {
  root.innerHTML = `
    <table class="jp-table">
      <caption>First difference δ for <i>t</i> = <i>a</i> + 7<i>j</i></caption>
      <thead><tr><th scope="col" aria-label="Residue a by lift j"><i>a</i> / <i>j</i></th></tr></thead>
      <tbody></tbody>
    </table>
    <p class="jp-key">Choose a residue <i>a</i> by row and a second digit <i>j</i> by column. The five circled zeros mark agreement modulo 49.</p>
    <div class="jp-readout" aria-live="polite" aria-atomic="true">
      <dl class="jp-values">
        <div><dt>Lift <i>t</i> mod 49</dt><dd data-jet-value="t"></dd></div>
        <div><dt><i>R</i>(<i>t</i>) mod 49</dt><dd data-jet-value="image"></dd></div>
        <div><dt>First difference δ mod 7</dt><dd data-jet-value="delta"></dd></div>
        <div><dt>Legendre KS scalar mod 7</dt><dd data-jet-value="ks"></dd></div>
      </dl>
      <p class="jp-explanation"></p>
    </div>
    <details class="jp-method">
      <summary>How the two scalars are calculated</summary>
      <p>Take β ≡ 42 modulo 49. The image and the lift agree modulo 7. Divide their difference by 7, then by the unit β/7 ≡ 6 modulo 7 to obtain δ. The Legendre Kodaira–Spencer scalar in the chosen frame is −δ / [2<i>a</i>(1 − <i>a</i>)] modulo 7.</p>
      <p>This finite first difference tests two digits of one map in the model. An exact fixed point satisfies <i>R</i>(<i>x</i>) = <i>x</i> in the field.</p>
    </details>
    <div class="jp-orbit">
      <h3>Can we recover more digits?</h3>
      <p>Both fractions below give δ = 5. Repeat the map to bring each fraction closer to its own fixed point. Divide out the shrinking factor from the derivative. Each step guarantees one more digit of the normalized direction <i>U</i>₇/7.</p>
      <label for="jp-iterations">Iterations of <i>R</i> <output class="jp-count" for="jp-iterations"></output></label>
      <input id="jp-iterations" type="range" min="0" max="4" value="1" step="1">
      <p class="jp-key">Read from left to right, starting with the units digit. The outlined digit is the latest one recovered.</p>
      <div class="jp-rows" aria-live="polite" aria-atomic="true">
        <div class="jp-compare"><span>Fraction</span><span>Base 7 digits</span><span class="jp-precision"></span></div>
        <div class="jp-compare"><span>3/128</span><span class="jp-digits" aria-hidden="true"></span><strong></strong></div>
        <div class="jp-compare"><span>1/9</span><span class="jp-digits" aria-hidden="true"></span><strong></strong></div>
        <p class="jp-observation"></p>
      </div>
      <details class="jp-method"><summary>What does step zero use?</summary>
        <p>At step zero we subtract the exact fixed point <i>t</i>∗ of the same residue class from the fraction and divide by 7. That already gives δ modulo 7. At step <i>n</i> use the difference between the <i>n</i>th image and <i>t</i>∗, divided by 7 times the derivative of the iterated map at the original fraction. We compute with ten base 7 digits and show only the digits guaranteed by the error bound.</p>
      </details>
    </div>`;
  mountIterations(root);

  const buttons = new Map();
  const head = root.querySelector('thead tr');
  const body = root.querySelector('tbody');
  function header(row, scope, value) {
    const th = document.createElement('th');
    th.scope = scope;
    th.textContent = value;
    row.append(th);
  }
  for (let j = 0; j < 7; j++) header(head, 'col', j);
  for (let a = 2; a <= 6; a++) {
    const row = body.insertRow();
    header(row, 'row', a);
    for (let j = 0; j < 7; j++) {
      const t = a + 7*j;
      const {delta} = jetReading(t);
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.jetT = String(t);
      button.dataset.delta = String(delta);
      button.style.setProperty('--jp-tint', (3 + 3*delta) + '%');
      button.setAttribute('aria-label', 't = ' + t + ', a = ' + a + ', j = ' + j + ', δ = ' + delta);
      const value = document.createElement('span');
      value.textContent = delta;
      button.append(value);
      row.insertCell().append(button);
      buttons.set(t, button);
    }
  }

  function render(t) {
    const reading = jetReading(t);
    for (const [value, button] of buttons) {
      button.tabIndex = value === t ? 0 : -1;
      button.setAttribute('aria-pressed', String(value === t));
    }
    for (const value of root.querySelectorAll('[data-jet-value]')) {
      value.textContent = reading[value.dataset.jetValue];
    }
    let explanation;
    if (reading.delta === 0) {
      const point = fixedPoints[reading.a - 2];
      const exact = reading.a === 3 || reading.a === 5 ? ' (ζ is the cube root of unity congruent to 18 mod 49)' : '';
      explanation = 'The exact fixed point ' + point + exact + ' reduces to this cell. ' +
        'The zero here records only the congruence R(t) ≡ t modulo 49.';
    } else {
      const original = t === 5 ? 'The fraction 3/128 reduces to this lift. ' : '';
      explanation = original + 'The first digits agree modulo 7. The second digits differ since R(' +
        t + ') ≡ ' + reading.image + ' modulo 49.';
    }
    root.querySelector('.jp-explanation').textContent = explanation;
  }

  function select(t) {
    render(t);
    history.replaceState(history.state, '', '#research/jet?t=' + t);
  }
  body.addEventListener('click', event => {
    const button = event.target.closest('button[data-jet-t]');
    if (button) select(Number(button.dataset.jetT));
  });
  body.addEventListener('keydown', event => {
    const button = event.target.closest('button[data-jet-t]');
    if (!button || event.altKey || event.metaKey || event.shiftKey) return;
    const {t, a, j} = jetReading(Number(button.dataset.jetT));
    const adjacent = {
      ArrowLeft: j > 0 ? t - 7 : t,
      ArrowRight: j < 6 ? t + 7 : t,
      ArrowUp: a > 2 ? t - 1 : t,
      ArrowDown: a < 6 ? t + 1 : t,
      Home: event.ctrlKey ? 2 : a,
      End: event.ctrlKey ? 48 : a + 42
    };
    if (!Object.hasOwn(adjacent, event.key)) return;
    event.preventDefault();
    const next = adjacent[event.key];
    select(next);
    buttons.get(next).focus();
  });

  const restore = queryString => render(jetRouteValue(queryString));
  restore();
  return restore;
}


export function divisionReading(degree) {
  if (!Number.isInteger(degree) || degree < 1 || degree > 9) throw new RangeError('Use a degree from 1 to 9.');
  return {shift: degree % 3, thirds: degree % 3 ? 0 : 9, ninths: degree % 9 ? 0 : 81};
}

export function createDivisionProbe(root) {
  const input = root.querySelector('#division-degree');
  const plot = root.querySelector('.dp-plot');
  const entries = [];
  for (let row = 0; row < 3; row++) {
    const label = document.createElement('span');
    label.textContent = 'Orbit ' + (row+1);
    plot.append(label);
    for (let i = 0; i < 3; i++) {
      const position = document.createElement('span');
      position.className = 'dp-position' + (i === 0 ? ' dp-start' : '');
      plot.append(position);
      entries.push(position);
    }
  }
  function update() {
    const degree = Number(input.value);
    const {shift, thirds, ninths} = divisionReading(degree);
    root.querySelector('output').textContent = degree;
    entries.forEach((position, i) => position.classList.toggle('dp-active', i % 3 === shift));
    const prefix = shift ? 'Each starting point moves ' + (shift === 1 ? 'one place' : 'two places') +
      ' to the right. No third is defined' : 'All ' + thirds + ' thirds return. They are defined';
    const last = ninths ? ' All 81 ninths are also defined here.' : ' The ninths first appear at degree 9.';
    root.querySelector('.dp-result').textContent = prefix + ' over the field with ' +
      (7**degree).toLocaleString('en-US') + ' elements.' + last;
  }
  input.addEventListener('input', update);
  update();
}

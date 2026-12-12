import {adaptive, fixed} from './order-witnesses.js';

const labels = Array.from({length: 32}, (_, j) => j);
const rows = new Map();
const number = n => n.toLocaleString('en-US');

// The generated records give primes and curve cardinalities. Calculate all
// orders by chord and tangent, using null for the identity. Reduce slopes
// before multiplication so intermediates stay under 3q², exact for q≤220147.
function orders([q, size]) {
  if (rows.has(q)) return rows.get(q);
  const mod = n => (n % q + q) % q;
  function inverse(d) {
    let a = mod(d), b = q, x = 1, y = 0;
    while (a) {
      const k = Math.floor(b/a);
      [b, a] = [a, b % a];
      [y, x] = [x, y - k*x];
    }
    return mod(y);
  }
  function add(P, Q) {
    if (!P || !Q) return P || Q;
    const [x,y] = P, [u,v] = Q;
    if (x === u && !mod(y + v + 1)) return null;
    const m = x === u ? mod(mod(3*x*x - 445)*inverse(2*y + 1))
                      : mod((v-y)*inverse(u-x));
    const z = mod(m*m - x - u);
    return [z, mod(m*(x-z) - y - 1)];
  }
  function scale(n, P) {
    let R = null;
    for (; n; n >>= 1) {
      if (n % 2) R = add(R, P);
      P = add(P, P);
    }
    return R;
  }
  const factors = [];
  let rest = size;
  for (let p = 2; p*p <= rest; p++) {
    if (rest % p) continue;
    factors.push(p);
    while (!(rest % p)) rest /= p;
  }
  if (rest > 1) factors.push(rest);
  const delta = scale(2, [mod(-17), mod(51)]);
  let P = [0,0];
  const result = labels.map(() => {
    let n = size;
    for (const p of factors) while (n % p === 0 && !scale(n/p, P)) n /= p;
    P = add(P, delta);
    return n;
  });
  rows.set(q, result);
  return result;
}

const limit = mode => mode === 'fixed' ? fixed.length : 5;

export function orderRoute(query) {
  const params = new URLSearchParams(query);
  const mode = params.get('mode') === 'fixed' ? 'fixed' : 'adaptive';
  function index(name, max, fallback) {
    const raw = params.get(name);
    return /^(0|[1-9]\d*)$/.test(raw) && +raw <= max ? +raw : fallback;
  }
  return {mode, j: index('j', 31, 12), step: index('step', limit(mode), limit(mode)-1)};
}

export function orderReading({mode = 'adaptive', j, step}) {
  const max = limit(mode);
  if (!['adaptive', 'fixed'].includes(mode) || !labels.includes(j)
      || !Number.isInteger(step) || step < 0 || step > max) {
    throw new RangeError('Invalid order experiment.');
  }
  const log = [];
  let possible = [...labels];
  // The choice of query sees only the candidates left by previous answers.
  // At depth t these form one residue class mod 2^t, with least member r.
  const query = t => mode === 'fixed' ? fixed[t] : adaptive[2**t + possible[0] - 1];
  for (let t = 0; t < step; t++) {
    const record = query(t);
    const values = orders(record);
    const order = values[j], odd = order % 2;
    possible = possible.filter(i => values[i] % 2 === odd);
    log.push({q: record[0], order, odd, left: possible.length});
  }
  return {possible, log, max, next: step < max ? query(step)[0] : null};
}

function explanation({mode, j, step}, {possible, max, log}) {
  const pair = j === 12 || j === 28;
  if (pair && step === max-1) {
    return '12 and 28 agree at all 9,585 eligible primes through 100,000. Try the first prime that separates them.';
  }
  if (pair && step === max) {
    return 'At 220,147 the order of point 12 is 130 (even). Point 28 has order 3,445 (odd). One answer breaks the tie.';
  }
  if (mode === 'fixed' && step === 30 && j === 13) {
    return 'Only point 13 has odd order at 66,239. This one answer identifies it, but points 12 and 28 still agree.';
  }
  if (!step) return 'All 32 marks are possible. At 43 the first answer will rule out half of them.';
  if (mode === 'fixed') {
    return `The first ${number(fixed[step-1][2])} eligible primes give ${step+1} distinct patterns across the 32 marks. `
      + (possible.length === 1 ? `Only ${j} matches all the answers.`
        : `${possible.length} marks still match the target.`);
  }
  if (step === max) return `Only point ${j} fits all five answers. Every target in this list takes exactly five tests.`;
  const {q, odd} = log.at(-1);
  return `An ${odd ? 'odd' : 'even'} order at ${number(q)} narrows the list to labels with remainder ${possible[0]} after division by ${2**step}.`;
}

export function createOrderProbe(root) {
  root.innerHTML = `
    <div class="ob-choices" role="group" aria-label="How to choose the primes">
      <button type="button" data-ob-mode="adaptive">Adaptive · 5 tests</button>
      <button type="button" data-ob-mode="fixed">Fixed · 31 tests</button>
    </div>
    <p class="ob-method"></p>
    <div class="ob-work">
      <div>
        <div class="ob-title"><span>Choose a target</span><strong class="ob-count"></strong></div>
        <div class="ob-grid" role="group" aria-label="Target label. Use arrow keys to change it.">
          ${labels.map(i => `<button type="button" data-ob-mark="${i}">${i}</button>`).join('')}
        </div>
        <div class="ob-key"><span>Target</span><span>Also fits</span><span>Ruled out</span></div>
      </div>
      <div>
        <div class="ob-title"><span class="ob-for"></span><span class="ob-position"></span></div>
        <table class="ob-log">
          <thead><tr><th scope="col">Prime</th><th scope="col">Order</th><th scope="col">Answer</th><th scope="col">Left</th></tr></thead>
          <tbody>${'<tr><td></td><td></td><td></td><td></td></tr>'.repeat(5)}</tbody>
        </table>
      </div>
      <div class="ob-controls">
        <button type="button" class="ob-prev" aria-label="Previous test">←</button>
        <input type="range" aria-label="Number of tests applied" min="0" step="1" class="ob-step">
        <button type="button" class="ob-next"></button>
      </div>
    </div>
    <div class="ob-summary" role="status" aria-atomic="true"></div>
    <div class="ob-examples">
      <span>Try</span>
      <button type="button" data-ob-example="pair">The last tie</button>
      <button type="button" data-ob-example="13">Find point 13</button>
      <button type="button" data-ob-example="start">From the start</button>
    </div>`;

  const get = selector => root.querySelector(selector);
  const grid = get('.ob-grid');
  const modes = root.querySelectorAll('[data-ob-mode]');
  const slider = get('.ob-step');
  const prev = get('.ob-prev');
  const next = get('.ob-next');
  const body = get('.ob-log tbody');
  let state;

  function update(changes, save = true) {
    state = {...state, ...changes};
    const {mode, j, step} = state;
    const data = orderReading(state);
    const {possible, max, log} = data;
    for (const b of modes) b.setAttribute('aria-pressed', String(b.dataset.obMode === mode));
    get('.ob-method').textContent = mode === 'fixed'
      ? 'Test the same primes in order for every target. We keep only primes that split a group of tied marks.'
      : 'Use each answer to choose the next prime. Each test cuts the remaining list in half.';
    for (const b of grid.children) {
      const i = +b.dataset.obMark;
      const fits = possible.includes(i);
      b.tabIndex = j === i ? 0 : -1;
      b.setAttribute('aria-pressed', String(j === i));
      b.classList.toggle('ob-match', fits);
      b.setAttribute('aria-label', `Point ${i}, ${j === i ? 'target' : fits ? 'also fits' : 'ruled out'}`);
    }
    get('.ob-count').textContent = `${possible.length} left`;
    get('.ob-for').textContent = step > 5 ? `Last 5 for ${j}` : `Answers for ${j}`;
    get('.ob-position').textContent = `${step} of ${max}`;
    const tail = log.slice(-5);
    for (const [i, row] of Array.from(body.rows).entries()) {
      const r = tail[i];
      row.classList.toggle('ob-latest', !!r && i === tail.length-1);
      const cells = r ? [number(r.q), number(r.order), r.odd ? 'Odd' : 'Even', r.left] : ['—','—','—','—'];
      for (const [k, value] of cells.entries()) row.cells[k].textContent = value;
    }
    slider.max = max;
    slider.value = step;
    slider.setAttribute('aria-valuetext', `${step} of ${max} tests`);
    prev.disabled = !step;
    next.textContent = data.next ? `Test ${number(data.next)} →` : 'Start again';
    const last = log.at(-1);
    const msg = get('.ob-summary');
    const readout = document.createElement('span');
    readout.className = 'ob-sr';
    readout.textContent = `Target ${j}, ${possible.length} left. `
      + (last ? `At ${number(last.q)}, order ${number(last.order)}, ${last.odd ? 'odd' : 'even'}. ` : '');
    msg.replaceChildren(readout, explanation(state, data));
    if (save && location.hash.startsWith('#research')) {
      history.replaceState(history.state, '', '#research/parity?' + new URLSearchParams(state));
    }
  }

  for (const b of modes) b.addEventListener('click', () => {
    const mode = b.dataset.obMode;
    if (mode === state.mode) return;
    const remaining = limit(state.mode) - state.step;
    // Preserve both endpoints and the last tie when changing methods.
    update({mode, step: remaining <= 1 ? limit(mode) - remaining : Math.min(state.step, limit(mode)-1)});
  });
  slider.addEventListener('input', () => update({step: +slider.value}));
  prev.addEventListener('click', () => update({step: state.step-1}));
  next.addEventListener('click', () => update({step: (state.step+1) % (limit(state.mode)+1)}));
  get('[data-ob-example="pair"]').addEventListener('click', () => update({mode:'fixed', j:12, step:30}));
  get('[data-ob-example="13"]').addEventListener('click', () => update({mode:'fixed', j:13, step:30}));
  get('[data-ob-example="start"]').addEventListener('click', () => update({step:0}));
  grid.addEventListener('click', event => {
    const b = event.target.closest('[data-ob-mark]');
    if (b) update({j: +b.dataset.obMark});
  });
  grid.addEventListener('keydown', event => {
    const {j} = state;
    const k = {
      ArrowLeft: (j+31)%32, ArrowRight: (j+1)%32,
      ArrowUp: (j+24)%32, ArrowDown: (j+8)%32,
      Home: 0, End: 31
    }[event.key];
    if (!Number.isInteger(k)) return;
    event.preventDefault();
    update({j:k});
    grid.children[k].focus();
  });
  const restore = query => update(orderRoute(query), false);
  restore();
  return restore;
}

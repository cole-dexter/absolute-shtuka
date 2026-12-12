// One good reduction per division level, independently checked by
// scripts/verify_affine_image.py and tests/affine-probe.test.mjs.
const primes = new Map([[3, 811], [5, 1181], [7, 68447], [11, 8317], [13, 311533]]);

export function affineReading({p, mark = 'unit', dot = 0, step = 0}) {
  if (!primes.has(p) || !['unit', 'multiple'].includes(mark)
      || !Number.isInteger(dot) || dot < 0 || dot >= p*p
      || !Number.isSafeInteger(step) || step < 0) throw new RangeError('Invalid division experiment.');
  const moving = mark === 'unit';
  const period = moving ? p : 1;
  const row = Math.floor(dot / p);
  const x = (dot % p + step % period) % p;
  return {q: primes.get(p), fixed: moving ? 0 : p*p, period, row, x, current: row*p + x};
}

export function affineRoute(query) {
  const args = new URLSearchParams(query);
  function integer(key, limit, fallback) {
    const value = args.get(key);
    return /^(0|[1-9]\d*)$/.test(value) && +value <= limit ? +value : fallback;
  }
  const level = integer('p', 13, 5);
  const p = primes.has(level) ? level : 5;
  const mark = args.get('mark') === 'multiple' ? 'multiple' : 'unit';
  return {p, mark, dot: integer('dot', p*p-1, 0), step: integer('step', mark === 'unit' ? p : 1, 0)};
}

export function createAffineProbe(root) {
  root.innerHTML = `
    <p>Take <i>U</i> = (0, 0) on <i>y</i>² + <i>y</i> = <i>x</i>³ − <i>x</i>. Each dot is a solution over an algebraic closure of the field with <i>q</i> elements. A dot is defined over the field itself exactly when Frobenius fixes it. Keep <i>p</i> the same and switch targets.</p>
    <div class="af-controls">
      <div><span>Divide by <i>p</i></span>
        <div class="af-group" role="group" aria-label="Division prime">
          ${[...primes.keys()].map(p => `<button type="button" data-af-prime="${p}">${p}</button>`).join('')}
        </div>
      </div>
      <div><span>Choose the target</span>
        <div class="af-group" role="group" aria-label="Target point">
          <button type="button" data-af-mark="unit"><i>U</i></button>
          <button type="button" data-af-mark="multiple">[<span class="af-multiplier"></span>]<i>U</i></button>
        </div>
      </div>
    </div>
    <div class="af-work">
      <div>
        <div class="af-header"><span class="af-equation"></span><span><span class="af-size"></span> solutions</span></div>
        <div class="af-grid" role="group" aria-label="Select a starting dot using the arrow keys"></div>
        <div class="af-key"><span>Start</span><span>Current</span><span>Orbit</span></div>
      </div>
      <div class="af-info">
        <span class="af-prime">Frobenius at <i>q</i> = <strong class="af-q"></strong></span>
        <dl>
          <div><dt>Fixed dots</dt><dd class="af-fixed"></dd></div>
          <div><dt>Orbit length</dt><dd class="af-period"></dd></div>
        </dl>
        <p class="af-explain"></p>
        <div class="af-steps">
          <button type="button" class="af-step">Step →</button>
          <button type="button" class="af-play">Run one orbit</button>
        </div>
        <div class="af-track" aria-live="polite" aria-atomic="true">
          <span>Step <strong class="af-counter"></strong></span>
          <span>Dot <strong class="af-current"></strong></span>
        </div>
        <p class="af-hint">Select a dot or use the arrow keys to change the start. Labels count from zero, across and then down.</p>
      </div>
    </div>
    <details class="jp-method">
      <summary>Why does the target change the orbit?</summary>
      <p>Each selected prime <i>q</i> has two properties. All points killed by <i>p</i> are defined over the field of <i>q</i> elements, and <i>U</i> has no <i>p</i>-th part in that field. We checked both properties in SageMath and independently by counting points with division polynomials.</p>
      <p>Any two solutions differ by a point killed by <i>p</i>. Frobenius fixes these differences, so it shifts all solutions by the same amount. For <i>U</i> the shift is nonzero. We choose coordinates that put this shift one column to the right, wrapping back to the left. For [<i>p</i>]<i>U</i>, the point <i>U</i> itself is a solution, so the shift is zero.</p>
      <p><strong>Local and global.</strong> One circuit in the grid describes one Frobenius at a chosen prime. A separate argument over the rationals shows that for the original mark all <i>p</i>² solutions are conjugate. A single local Frobenius moves a dot only within its row.</p>
    </details>`;

  const get = selector => root.querySelector(selector);
  const grid = get('.af-grid');
  const play = get('.af-play');
  const step = get('.af-step');
  const levels = [...root.querySelectorAll('[data-af-prime]')];
  const marks = [...root.querySelectorAll('[data-af-mark]')];
  let state, timer;
  function stop() {
    clearInterval(timer);
    timer = undefined;
    play.textContent = 'Run one orbit';
    step.disabled = false;
  }
  function render(updateUrl = true) {
    const {p, mark, dot} = state;
    const reading = affineReading(state);
    const moving = mark === 'unit';
    if (grid.childElementCount !== p*p) {
      grid.style.setProperty('--af-p', p);
      grid.innerHTML = Array.from({length: p*p}, (_, i) =>
        `<button type="button" data-af-dot="${i}" aria-label="Start at (${i % p}, ${Math.floor(i/p)})"></button>`).join('');
    }
    for (const b of levels) b.setAttribute('aria-pressed', String(+b.dataset.afPrime === p));
    for (const b of marks) b.setAttribute('aria-pressed', String(b.dataset.afMark === mark));
    for (const button of grid.children) {
      const i = +button.dataset.afDot;
      const start = i === dot;
      button.tabIndex = start ? 0 : -1;
      button.setAttribute('aria-pressed', String(start));
      button.classList.toggle('af-here', i === reading.current);
      button.classList.toggle('af-orbit', moving ? Math.floor(i/p) === reading.row : start);
    }
    get('.af-multiplier').textContent = p;
    get('.af-equation').textContent = `[${p}]X = ${moving ? 'U' : '['+p+']U'}`;
    get('.af-size').textContent = p*p;
    get('.af-q').textContent = reading.q;
    get('.af-fixed').textContent = reading.fixed;
    get('.af-period').textContent = reading.period;
    get('.af-explain').textContent = moving
      ? `Every dot moves one column right. There are ${p} cycles of ${p} dots. Each solution needs a field extension of degree ${p}.`
      : `Each of the ${p*p} dots stays in place. U is a solution, and adding any point killed by ${p} gives another solution.`;
    get('.af-current').textContent = `(${reading.x}, ${reading.row})`;
    get('.af-counter').textContent = `${state.step} of ${reading.period}`;
    if (updateUrl && location.hash.startsWith('#research')) {
      history.replaceState(history.state, '', '#research/affine?' + new URLSearchParams(state));
    }
  }
  function setStart(changes) {
    stop();
    state = {...state, step: 0, ...changes};
    render();
  }
  for (const b of levels) b.addEventListener('click', () => setStart({p: +b.dataset.afPrime, dot: 0}));
  for (const b of marks) b.addEventListener('click', () => setStart({mark: b.dataset.afMark}));
  grid.addEventListener('click', event => {
    const b = event.target.closest('[data-af-dot]');
    if (b) setStart({dot: +b.dataset.afDot});
  });
  grid.addEventListener('keydown', event => {
    const {p, dot} = state;
    const x = dot % p, y = Math.floor(dot / p);
    const next = {
      ArrowDown: ((y+1)%p)*p + x, ArrowUp: ((y+p-1)%p)*p + x,
      ArrowRight: y*p + (x+1)%p, ArrowLeft: y*p + (x+p-1)%p,
      Home: 0, End: p*p-1
    }[event.key];
    if (!Number.isInteger(next)) return;
    event.preventDefault();
    setStart({dot: next});
    grid.children[next].focus();
  });
  function advance() {
    const {period} = affineReading(state);
    state.step = state.step === period ? 1 : state.step + 1;
    if (state.step === period) stop();
    render();
  }
  step.addEventListener('click', advance);
  play.addEventListener('click', () => {
    if (timer !== undefined) return stop();
    state.step = 0;
    play.textContent = 'Pause';
    step.disabled = true;
    render();
    timer = setInterval(() => {
      if (document.hidden || !root.getClientRects().length || !location.hash.startsWith('#research/affine')) stop();
      else advance();
    }, 650);
  });
  const restore = query => {
    stop();
    state = affineRoute(query);
    render(false);
  };
  restore();
  return restore;
}

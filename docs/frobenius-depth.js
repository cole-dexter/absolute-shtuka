// ξ = −ℓ(U)/ℓ(T) mod 53^6, units first. See check_fixed_curve in
// scripts/verify_non_cm.gp and the independent modular computation in tests.
const digits = [22, 13, 20, 32, 11, 25];

export function depthReading(k) {
  if (!Number.isInteger(k) || k < 1 || k > digits.length) throw new RangeError('Choose a displayed mark.');
  // Truncate just before a nonzero digit, so v_53(n − ξ) = k − 1 exactly.
  const prefix = digits.map((digit, j) => j < k - 1 ? digit : 0);
  const n = prefix.reduceRight((sum, digit) => 53 * sum + digit, 0);
  return {n, prefix, target: [...digits], excess: k, depth: 2 * (k + 1), divisions: 0};
}

export function depthRouteLevel(queryString) {
  const value = new URLSearchParams(queryString).get('k');
  return /^[1-6]$/.test(value) ? Number(value) : 1;
}

export function createDepthProbe(root) {
  const readings = digits.map((_, i) => depthReading(i + 1));
  root.innerHTML = `
    <p class="fd-intro">On <i>y</i>² + <i>y</i> = <i>x</i>³ + 1271<i>x</i>, start at <i>U</i> = (0,&nbsp;0). Move by <i>n</i> copies of <i>T</i> = (2,&nbsp;50) − 4<i>U</i> to get the mark <i>Qₙ</i> = <i>U</i> + <i>nT</i>.</p>
    <div class="fd-display">
      <div class="fd-chart" role="group" aria-label="Choose a mark by its index n">
        <div class="fd-head"><span>Choose <i>n</i></span><span>First <i>x</i>-depth</span></div>
        ${readings.map(({n, depth, excess}) => `
          <button type="button" data-depth-k="${excess}" aria-label="n = ${n}, first x-depth ${depth}">
            <span>${n}</span>
            <span class="fd-track" aria-hidden="true">${'<i></i>'.repeat(depth / 2)}</span>
            <strong>${depth}</strong>
          </button>`).join('')}
      </div>
      <div class="fd-reading">
        <div aria-live="polite" aria-atomic="true">
          <div class="fd-title">Mark at <i>n</i> = <span class="fd-mark"></span></div>
          <dl class="fd-values">
            <div><dt>Excess <i>k</i></dt><dd class="fd-excess"></dd></div>
            <div><dt><i>x</i>-depth</dt><dd class="fd-depth"></dd></div>
            <div><dt>Local divisions</dt><dd class="fd-divisions"></dd></div>
          </dl>
          <p class="fd-matches"></p>
        </div>
        <table class="fd-digits">
          <caption>First six digits in base 53, units first</caption>
          <tbody>
            <tr><th scope="row">ξ</th>${digits.map(d => `<td>${d}</td>`).join('')}</tr>
            <tr><th scope="row"><i>n</i></th>${'<td></td>'.repeat(digits.length)}</tr>
          </tbody>
        </table>
      </div>
    </div>
    <p class="fd-rule">Modulo 53, <i>T</i> becomes the origin, so every mark reduces to <i>U</i>. The reduced group has 53 points. Thus <i>Qₙ</i> first reaches the origin at <i>r</i>&nbsp;=&nbsp;53. Every 53-fold multiple reduces to the origin, so <i>Qₙ</i> itself cannot be a 53-fold multiple over ℚ₅₃.</p>
    <details class="jp-method">
      <summary>How do the digits predict the depth?</summary>
      <p>Let ℓ be the 53-adic elliptic logarithm. The target ξ = −ℓ(<i>U</i>)/ℓ(<i>T</i>) makes ℓ(<i>U</i>) + ξℓ(<i>T</i>) vanish. Since ℓ(<i>T</i>) contains exactly one factor of 53, the valuation of ℓ(<i>Qₙ</i>) is <i>k</i> = 1 + the number of matching initial digits.</p>
      <p>Multiplication by 53 adds one to that valuation. At the origin <i>x</i> has a double pole, so the denominator of <i>x</i>([53]<i>Qₙ</i>) in lowest terms contains exactly 2(<i>k</i> + 1) factors of 53. Each pair in the chart represents one step on the curve.</p>
    </details>`;

  const buttons = [...root.querySelectorAll('[data-depth-k]')];
  const rows = root.querySelector('.fd-digits').rows;
  function render(k) {
    const {n, prefix, excess, depth, divisions} = readings[k - 1];
    for (const button of buttons) button.setAttribute('aria-pressed', String(Number(button.dataset.depthK) === k));
    root.querySelector('.fd-mark').textContent = n;
    root.querySelector('.fd-excess').textContent = excess;
    root.querySelector('.fd-depth').textContent = depth;
    root.querySelector('.fd-divisions').textContent = divisions;
    const match = k === 1 ? 'The first digit differs from ξ' : k === 2 ? 'The first digit matches ξ' : `The first ${k - 1} digits match ξ`;
    root.querySelector('.fd-matches').textContent = `${match}. Each extra match adds two to the depth.`;
    prefix.forEach((digit, i) => {
      rows[1].cells[i + 1].textContent = digit;
      for (const row of rows) row.cells[i + 1].className = i < k - 1 ? 'fd-same' : i === k - 1 ? 'fd-diff' : '';
    });
  }

  buttons.forEach((button, i) => {
    button.addEventListener('click', () => {
      const k = i + 1;
      render(k);
      if (location.hash.startsWith('#research')) history.replaceState(history.state, '', '#research/depth?k=' + k);
    });
    button.addEventListener('keydown', event => {
      const next = {ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: buttons.length - 1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const target = buttons[(next + buttons.length) % buttons.length];
      target.focus();
      target.click();
    });
  });
  const restore = queryString => render(depthRouteLevel(queryString));
  restore();
  return restore;
}

// Normalized formal parameters, checked for every digit by verify_higher_ks.gp.
export function liftReading(digit) {
  if (!Number.isInteger(digit) || digit < 0 || digit > 52) throw new RangeError('Choose a base-53 digit.');
  const residue = x => ((x % 53) + 53) % 53;
  const mark = residue(35 - 21*digit);
  const curve = residue(33 - 21*digit);
  // JET-TRANSFER.md (4) and (6). The first curve digit already vanishes.
  return {coefficient: 1271 + 53 ** 2 * digit, mark, curve,
    components: curve === 0 ? 53**2 : 53, incidence: mark === 0};
}

export function createLiftProbe(root) {
  const input = root.querySelector('input');
  const buttons = [...root.querySelectorAll('button[data-lift-digit]')];
  const choices = ['mark', 'curve'].map(name => {
    const row = root.querySelector('.lf-' + name);
    const track = row.querySelector('.lf-track');
    for (let digit = 0; digit < 53; digit++) {
      const tick = document.createElement('i');
      if (liftReading(digit)[name] === 0) tick.className = 'lf-zero';
      track.append(tick);
    }
    return {name, row, track};
  });
  function render(digit, updateUrl) {
    const reading = liftReading(digit);
    input.value = digit;
    root.querySelector('.lf-digit').textContent = digit;
    root.querySelector('.lf-coefficient').textContent = reading.coefficient;
    root.querySelector('.lf-components').textContent = reading.components.toLocaleString('en-US');
    root.querySelector('.lf-incidence').textContent = reading.incidence ? 'Yes' : 'No';
    for (const button of buttons) button.setAttribute('aria-pressed', String(+button.dataset.liftDigit === digit));
    for (const {name, row, track} of choices) {
      row.classList.toggle('lf-hit', reading[name] === 0);
      row.querySelector('.lf-result').textContent = reading[name] === 0 ? 'Yes · 0' : 'No · ' + reading[name];
      track.querySelector('.lf-active')?.classList.remove('lf-active');
      track.children[digit].classList.add('lf-active');
    }
    if (updateUrl && location.hash.startsWith('#research')) {
      history.replaceState(history.state, '', '#research/lift53?digit=' + digit);
    }
  }
  input.addEventListener('input', () => render(+input.value, true));
  for (const button of buttons) button.addEventListener('click', () => render(+button.dataset.liftDigit, true));
  function restore(query) {
    const raw = new URLSearchParams(query).get('digit');
    render(/^(?:[0-9]|[1-4][0-9]|5[0-2])$/.test(raw) ? Number(raw) : 37, false);
  }
  restore();
  return restore;
}

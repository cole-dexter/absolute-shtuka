function integerCoefficient(value) {
  if (typeof value !== 'string') return null;
  const text = value.trim().replace(/^−/, '-');
  if (!/^[+-]?\d+$/.test(text)) return null;
  const b = BigInt(text);
  return b === 0n ? null : b;
}

// Check signed cubes exactly, including coefficients beyond floating-point precision.
function cubeRoot(value) {
  const magnitude = value < 0n ? -value : value;
  let x = 1n << BigInt(Math.ceil(magnitude.toString(2).length / 3));
  for (;;) {
    const next = (2n*x + magnitude/(x*x)) / 3n;
    if (next >= x) break;
    x = next;
  }
  return x*x*x === magnitude ? (value < 0n ? -x : x) : null;
}

function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

export function cmTorsion(b) {
  if (typeof b !== 'bigint' || b === 0n) throw new RangeError('Choose a nonzero integer b.');
  // b/16 is a rational cube exactly when 4b is an integer cube.
  const scaled = cubeRoot(4n*b);
  if (scaled !== null) {
    const divisor = BigInt(gcd(Number((scaled < 0n ? -scaled : scaled) % 4n), 4));
    const denominator = 4n/divisor;
    const witness = String(scaled/divisor) + (denominator === 1n ? '' : '/' + denominator);
    return {columns: 9, rows: 3, count: 27, criterion: 'b/16', witness};
  }
  const cube = cubeRoot(b);
  if (cube !== null) return {columns: 6, rows: 2, count: 12, criterion: 'b', witness: String(cube)};
  return {columns: 3, rows: 1, count: 3, criterion: null, witness: null};
}

export function cmRouteValue(queryString) {
  return integerCoefficient(new URLSearchParams(queryString).get('b')) ?? 16n;
}

export function cmPointOrder(x, y, columns, rows) {
  const horizontal = columns / gcd(columns, x);
  const vertical = rows / gcd(rows, y);
  return horizontal * vertical / gcd(horizontal, vertical);
}

export function createCMProbe(root) {
  root.innerHTML = `
    <p class="cm-intro">Change the integer <i>b</i> in <i>y</i>² = <i>x</i>³ + <i>b</i>. Count torsion points whose coordinates lie in the compositum of all CM number fields, including the identity at infinity.</p>
    <div class="cm-controls">
      <label for="cm-b">Curve coefficient <i>b</i></label>
      <input id="cm-b" type="text" autocomplete="off" spellcheck="false" aria-describedby="cm-error">
      <div class="cm-examples" role="group" aria-label="Example coefficients">
        <span>Try</span>
        <button type="button" data-cm-example="16">16</button>
        <button type="button" data-cm-example="1">1</button>
        <button type="button" data-cm-example="576">576</button>
      </div>
    </div>
    <p id="cm-error" role="status"></p>
    <div class="cm-result">
      <div class="cm-display">
        <figure class="cm-figure">
          <div class="cm-grid" aria-hidden="true"></div>
          <figcaption class="cm-grid-caption"></figcaption>
        </figure>
        <div class="cm-summary" aria-live="polite" aria-atomic="true">
          <div class="cm-count-line"><strong class="cm-count"></strong> torsion points</div>
          <p class="cm-group"></p>
          <p class="cm-witness"></p>
        </div>
      </div>
      <p class="cm-scope">Each dot is a group element. Moving one position along a row or column adds a generator and wraps around at the edge. A single CM number field can contain fewer of these points.</p>
    </div>`;

  const input = root.querySelector('#cm-b');
  const feedback = root.querySelector('#cm-error');
  const result = root.querySelector('.cm-result');
  const grid = root.querySelector('.cm-grid');
  const examples = root.querySelectorAll('[data-cm-example]');

  function render(b) {
    const {columns, rows, count, criterion, witness} = cmTorsion(b);
    const dots = [];
    let maximal = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        const order = cmPointOrder(x, y, columns, rows);
        const dot = document.createElement('span');
        if (order === columns) {
          dot.className = 'cm-maximal';
          maximal++;
        }
        if (order === 1) dot.className = 'cm-identity';
        dots.push(dot);
      }
    }
    grid.style.setProperty('--cm-columns', columns);
    grid.replaceChildren(...dots);
    root.querySelector('.cm-grid-caption').textContent =
      `The ring marks the identity. The ${maximal} filled dots have order ${columns}.`;
    root.querySelector('.cm-count').textContent = String(count);
    root.querySelector('.cm-group').textContent =
      `ℤ/${columns}ℤ` + (rows === 1 ? '' : ` × ℤ/${rows}ℤ`);
    root.querySelector('.cm-witness').textContent = criterion
      ? `${criterion} = (${witness})³ is a rational cube.`
      : 'Neither b nor b/16 is a rational cube. The two points (0, ±√b) generate the order-three group.';
    for (const button of examples) button.setAttribute('aria-pressed', String(BigInt(button.dataset.cmExample) === b));
    input.removeAttribute('aria-invalid');
    feedback.textContent = '';
    result.hidden = false;
  }

  function select(b) {
    render(b);
    if (location.hash.startsWith('#research')) history.replaceState(history.state, '', '#research/cm?b=' + b);
  }
  input.addEventListener('input', () => {
    const b = integerCoefficient(input.value);
    if (b !== null) return select(b);
    result.hidden = true;
    input.setAttribute('aria-invalid', 'true');
    for (const button of examples) button.setAttribute('aria-pressed', 'false');
    feedback.textContent = /^[+−-]?0+$/.test(input.value.trim())
      ? 'At b = 0 the cubic is singular. Choose a nonzero integer.'
      : 'Enter a nonzero integer, for example −2 or 16.';
  });
  for (const button of examples) button.addEventListener('click', () => {
    input.value = button.dataset.cmExample;
    select(BigInt(input.value));
  });

  const restore = queryString => {
    const b = cmRouteValue(queryString);
    input.value = String(b);
    render(b);
  };
  restore();
  return restore;
}

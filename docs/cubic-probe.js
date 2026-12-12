// Count affine solutions directly in F_7. The smooth projective cubic has
// one further point at infinity, common to all six nonzero twists.
const residues = [0, 1, 2, 3, 4, 5, 6];
const twists = residues.slice(1);

export function cubicReading(m) {
  if (!twists.includes(m)) throw new RangeError('Choose m from 1 to 6.');
  const points = [];
  for (const x of residues) {
    for (const w of residues) {
      if ((m*w**3 - x*(1-x)) % 7 === 0) points.push([x, w]);
    }
  }
  const total = points.length + 1;
  const multiplier = m*m % 7;
  const inverse = twists.find(n => n*multiplier % 7 === 1);
  return {points, total, trace: 8 - total, multiplier, inverse};
}

// The rational mark (t,1) fixes the normalized representative, not just its cube class.
export function markedTwist(t) {
  if (!Number.isInteger(t) || t < 2 || t > 6) throw new RangeError('The mark must avoid the boundary.');
  return ((t*(1-t)) % 7 + 7) % 7;
}

export function createCubicProbe(root) {
  root.innerHTML = `
    <div class="cp-controls">
      <span id="cp-twist-label">Twist parameter <i>m</i></span>
      <div class="cp-switch" role="group" aria-labelledby="cp-twist-label"></div>
    </div>
    <label class="cp-controls cp-mark">Normalize at a marked point
      <select class="cp-select">
        <option value="">No mark</option>
        <option value="2">t = 2</option>
        <option value="3">t = 3</option>
        <option value="4">t = 4</option>
        <option value="5">t = 5 (3/128 mod 7)</option>
        <option value="6">t = 6</option>
      </select>
    </label>
    <div class="cp-reading">
      <figure class="cp-figure">
        <figcaption class="cp-equation"></figcaption>
        <div class="cp-chart" role="img" aria-describedby="cp-point-list"></div>
        <span id="cp-point-list" class="cp-sr"></span>
      </figure>
      <div class="cp-result">
        <div class="cp-label">Frobenius trace</div>
        <strong class="cp-trace"></strong>
        <div class="cp-count"></div>
        <dl class="cp-maps">
          <div><dt>Base image of <i>x</i></dt><dd>x⁷</dd></div>
          <div><dt>Uncorrected image of <i>w</i></dt><dd class="cp-cover"></dd></div>
          <div class="cp-normalized" hidden><dt>Pointed image of <i>w</i></dt><dd>w⁷</dd></div>
        </dl>
        <div class="cp-correction"></div>
      </div>
    </div>
    <div class="cp-mark-reading"></div>
    <div class="cp-note">
      <a href="https://github.com/cole-dexter/absolute-shtuka/blob/main/research/foundations/POINTED.md">Why a mark selects the lift</a>
      <a href="https://github.com/cole-dexter/absolute-shtuka/blob/main/research/foundations/FROBENIUS.md#a-twist-invisible-on-the-parameter-line">Derive the twist correction</a>
    </div>
    <div class="cp-sr cp-status" role="status"></div>`;

  const get = name => root.querySelector('.cp-' + name);
  const chart = get('chart');
  const buttons = twists.map(m => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = m;
    button.setAttribute('aria-label', 'm = ' + m);
    get('switch').append(button);
    button.addEventListener('click', () => {
      render(m);
      history.replaceState(history.state, '', '#research/frobenius?m=' + m);
    });
    return button;
  });

  const dots = new Map();
  function chartItem(className, label = '') {
    const item = document.createElement('span');
    item.className = className;
    item.textContent = label;
    item.setAttribute('aria-hidden', 'true');
    chart.append(item);
    return item;
  }
  chartItem('cp-axis cp-axis-w', 'w');
  for (const w of [...residues].reverse()) {
    chartItem('cp-tick cp-tick-w', w);
    for (const x of residues) {
      const dot = chartItem('cp-cell');
      dots.set(x + ',' + w, dot);
    }
  }
  chartItem('cp-axis cp-axis-x', 'x');
  chartItem('cp-tick');
  for (const x of residues) chartItem('cp-tick cp-tick-x', x);

  get('select').addEventListener('change', e => {
    const t = Number(e.target.value);
    const m = t ? markedTwist(t) : buttons.findIndex(b => b.getAttribute('aria-pressed') === 'true')+1;
    render(m, t);
    history.replaceState(history.state, '', '#research/frobenius?' + (t ? 't='+t : 'm='+m));
  });

  function render(m, t = 0) {
    const {points, total, trace, multiplier, inverse} = cubicReading(m);
    const traceText = String(trace).replace('-', '−');
    const coefficient = n => n === 1 ? '' : String(n);
    for (const [i, button] of buttons.entries()) {
      button.setAttribute('aria-pressed', String(twists[i] === m));
    }
    get('select').value = t ? String(t) : '';
    get('normalized').hidden = !t;
    for (const dot of dots.values()) dot.classList.remove('cp-hit', 'cp-marked');
    if (t) dots.get(t+',1').classList.add('cp-marked');
    for (const pair of points) dots.get(pair.join(',')).classList.add('cp-hit');
    get('equation').textContent = coefficient(m) + 'w³ ≡ x(1 − x)  (mod 7)';
    chart.setAttribute('aria-label', points.length + ' affine solutions for m = ' + m);
    root.querySelector('#cp-point-list').textContent =
      'Affine coordinates (x, w): ' + points.map(([x, w]) => '(' + x + ', ' + w + ')').join(', ') + '.';
    get('trace').textContent = traceText;
    get('count').textContent = points.length + ' plotted + 1 at infinity = ' + total +
      ' points. Trace = 8 − ' + total + '.';
    get('cover').textContent = coefficient(multiplier) + 'w⁷';
    get('correction').textContent = multiplier === 1 ?
      'Here m² ≡ 1. The map agrees with Frobenius on both coordinates.' :
      'Here m² ≡ ' + multiplier + '. Multiply the cover output by ' + inverse +
      ' to recover w⁷ modulo 7.';
    const message = t
      ? 'The square marks ('+t+', 1). It forces m = '+t+'(1 − '+t+') ≡ '+m+' modulo 7. The uncorrected map takes the mark to ('+t+', '+multiplier+'). Dividing the second coordinate by '+multiplier+' fixes the mark and gives seventh powering on the cover.'
      : 'Try a mark to fix the lift, or compare m = 1, 2 and 3. The base image stays the same while the trace takes three different values.';
    get('mark-reading').textContent = message;
    get('status').textContent = 'Twist ' + m + ', ' + total + ' projective points, trace ' + traceText +
      ', cover multiplier ' + multiplier + ', inverse ' + inverse + '. ' + message;
  }

  function showCubicProbe(queryString = '') {
    const params = new URLSearchParams(queryString);
    const t = params.get('t');
    if (/^[2-6]$/.test(t)) return render(markedTwist(Number(t)), Number(t));
    const selected = params.get('m');
    render(/^[1-6]$/.test(selected) ? Number(selected) : 1);
  }
  showCubicProbe();
  return showCubicProbe;
}

// DIAGONAL-FROBENIUS.md (5) on the first return at rank 21. Both primes
// split, so the number of branches is p. Depths 3 and 6 can be checked
// directly by adding the mark 21 times (tests/inverse-branches.test.mjs).
const depth = new Map([[163, 3], [181, 6]]);

export function branchRoute(query) {
  const params = new URLSearchParams(query);
  const p = params.get('p') === '163' ? 163 : 181;
  const raw = params.get('k');
  const k = /^[1-9]\d*$/.test(raw) && +raw <= p ? +raw : 1;
  return {p,k};
}

export function branchReading(p, k) {
  if (!depth.has(p) || !Number.isInteger(k) || k < 1 || k > p) {
    throw new RangeError('Choose a rank 21 example and a valid branch count.');
  }
  const m = depth.get(p)/3;
  const excess = m-1;
  const rest = excess ? p-1 : p;
  // The ordinary branches share one unit. When there is an excess,
  // it all sits on the first branch. Keep exact ratios for the labels.
  const captured = excess*rest + k - (excess ? 1 : 0);
  return {
    m, excess, rest, count: [k,p], share: [captured, m*rest],
    mean: [m,p], largest: excess ? [excess,1] : [1,p]
  };
}

const ratio = ([a,b]) => a/b;
function fraction([a,b]) {
  let x = a, y = b;
  while (y) [x,y] = [y,x%y];
  return x === b ? String(a/b) : a/x + '/' + b/x;
}

function draw(svg, data) {
  const {count, share, m, excess, rest} = data;
  const p = count[1];
  // Every cut at the top has width 1/p. The lower strip uses mass.
  const band = (x,y,kind) => {
    const a = 1000*x, b = 1000*y;
    return `<path class="ib-${kind}" d="M 0 0 H ${a} V 15 C ${a} 60 ${b} 40 ${b} 85 V 100 H 0 Z"/>`;
  };
  const ticks = [];
  for (let j = 1; j < p; j++) {
    ticks.push(`M ${1000*j/p} 0 v 15`);
    const mass = excess ? (excess+(j-1)/rest)/m : j/p;
    ticks.push(`M ${1000*mass} 85 v 15`);
  }
  svg.innerHTML = band(1,1,'base') + band(ratio(count),ratio(share),'kept')
    + (excess ? band(1/p,excess/m,'extra') : '')
    + `<rect class="ib-veil" y="15" width="1000" height="70"/>
       <path class="ib-ticks" d="${ticks.join(' ')}" vector-effect="non-scaling-stroke"/>`;
}

export function createBranchProbe(root) {
  root.innerHTML = `
    <div class="ib-controls">
      <div class="ib-pick" role="group" aria-label="Choose the prime">
        <span>Prime</span>
        <button type="button" data-ib-p="163">163</button>
        <button type="button" data-ib-p="181">181</button>
      </div>
      <div class="ib-pick">
        <button type="button" class="ib-first">One branch</button>
        <button type="button" class="ib-all">All branches</button>
      </div>
    </div>
    <div class="ib-report" role="status" aria-atomic="true">
      <div class="ib-label">Share of branches <span class="ib-count"></span></div>
      <svg class="ib-chart" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"></svg>
      <div class="ib-label">Share of cost <span class="ib-share"></span></div>
    </div>
    <label for="ib-k">Keep the largest costs <output for="ib-k"></output></label>
    <input type="range" min="1" step="1" id="ib-k">
    <dl class="ib-stats">
      <div><dt>Total cost</dt><dd class="ib-total"></dd></div>
      <div><dt>Mean</dt><dd class="ib-mean"></dd></div>
      <div><dt>Largest</dt><dd class="ib-max"></dd></div>
    </dl>
    <p class="ib-explain"></p>`;
  const get = selector => root.querySelector(selector);
  const slider = get('#ib-k');
  const picks = root.querySelectorAll('[data-ib-p]');
  let p;
  function render({p: prime, k}, save = true) {
    const data = branchReading(prime, k);
    p = prime;
    for (const button of picks) button.setAttribute('aria-pressed', String(+button.dataset.ibP === p));
    slider.max = p;
    slider.value = k;
    get('output').textContent = k + ' of ' + p;
    slider.setAttribute('aria-valuetext', k + ' of ' + p + ' branches');
    get('.ib-count').textContent = `${k}/${p} · ${(100*k/p).toFixed(2)}%`;
    get('.ib-share').textContent = `${fraction(data.share)} · ${(100*ratio(data.share)).toFixed(2)}%`;
    draw(get('.ib-chart'), data);
    get('.ib-total').textContent = data.m;
    get('.ib-mean').textContent = fraction(data.mean);
    get('.ib-max').textContent = fraction(data.largest);
    get('.ib-explain').textContent = data.excess
      ? 'At 181 the copper strip follows a single branch. It carries the entire extra layer. The other 180 branches cost 1/180 each and together carry the other half.'
      : 'At 163 all 163 branches cost 1/163 each. Whichever branches you choose, their share of the cost equals their share of the count.';
    if (save && location.hash.startsWith('#research')) {
      history.replaceState(history.state, '', '#research/branches?' + new URLSearchParams({p,k}));
    }
  }
  slider.addEventListener('input', () => render({p,k: +slider.value}));
  for (const button of picks) button.addEventListener('click', () => {
    const prime = +button.dataset.ibP;
    render({p:prime, k: +slider.value === p ? prime : Math.min(prime, +slider.value)});
  });
  get('.ib-first').addEventListener('click', () => render({p,k:1}));
  get('.ib-all').addEventListener('click', () => render({p,k:p}));
  const restore = query => render(branchRoute(query), false);
  restore();
  return restore;
}

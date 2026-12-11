// Worked examples in RAMIFICATION.md. Each quantity is calculated from
// the displayed parameters. The size comparison uses only proved bounds.
export function goodModel(reverse = false, tame = false) {
  const e = tame ? 72 : 24;
  const k = reverse ? 2 * e / 3 : e / 3;
  const depths = a => [a, (e - a) / 2, (e - a) / 2];
  const source = depths(k), target = depths(e - k);
  const maximum = list => Math.max(...list);
  const contact = list => Number(3 * maximum(list) > e);
  const raw = (reverse ? e : -e) + contact(target) - contact(source);
  const flat = (reverse ? e : -e) - 2 * maximum(source) + 2 * maximum(target);
  return {source, target, e, raw, flat, differential: 2 * k - e};
}

export function residueStep(j) {
  const powers = Array.from({length: 17}, (_, i) => i * 2 ** j);
  const count = powers.filter(power => power < 17).length;
  return {powers, count, loss: 17 - count, remainder: count - 1};
}

export const parameters = [5, 53, 149, 1013, 10005];

export function liftBounds(r) {
  if (!parameters.includes(r)) throw new RangeError('Choose a squarefree example');
  const S = (9*r - 8)/4, a = (r - 1)*S, P = r*a;
  // Keep the comparison of the two distances conservative. The rational
  // lower bound is integral after rounding down. The quadratic upper bound
  // is rounded up using exact integer arithmetic in quarter-units.
  const q = Math.floor(P - a - S);
  const z = BigInt(4*(a + S));
  const squared = z*z + 16n*BigInt(P);
  let upper = Math.ceil(Math.sqrt(Number(squared))/4);
  while (16n*BigInt(upper)**2n < squared) upper++;
  while (16n*BigInt(upper - 1)**2n >= squared) upper--;
  return {a, P, S, q, upper, factor: Math.floor(q/upper)};
}

const signed = n => (n < 0 ? '−' : n > 0 ? '+' : '') + Math.abs(n);
const fmt = n => n.toLocaleString('en-US');

export function createFieldTests(root) {
  const el = name => root.querySelector('#ft-' + name);
  const write = (name, value) => { el(name).textContent = value; };
  const tabs = Array.from(root.querySelectorAll('[data-view]'));
  const controls = ['reverse', 'tame', 'step', 'r', 'average'].map(el);
  const [reverse, tame, step, parameter, average] = controls;
  for (const r of parameters) parameter.add(new Option('r = ' + fmt(r), String(r)));
  let view = 'lifts';

  function paintFlat() {
    const x = goodModel(reverse.checked, tame.checked);
    for (const side of ['source','target']) {
      el(side).replaceChildren(...x[side].map((d, i) => {
        const node = document.createElement('span');
        node.style.setProperty('--length', 100 * d / x.e + '%');
        node.textContent = d;
        node.title = i === 0 ? 'Kernel length' : 'Other subgroup length';
        return node;
      }));
    }
    write('index', x.e);
    write('raw', signed(x.raw));
    write('flat-value', signed(x.flat));
    write('differential', signed(x.differential));
    write('flat-note', 'The largest lengths are ' + Math.max(...x.source) + ' and ' + Math.max(...x.target) +
      '. The subgroup calculation gives ' + signed(x.flat) + ', exactly the differential reading. ' +
      (tame.checked ? 'Tripling the ramification triples both. The one-count reading changes by a different amount.' :
      'Triple the ramification to see how the two rules scale.'));
  }

  function paintResidue() {
    const j = Number(step.value);
    const x = residueStep(j);
    el('powers').replaceChildren(...x.powers.map((power, i) => {
      const slot = document.createElement('span');
      slot.className = power < 17 ? 'ft-kept' : '';
      slot.textContent = i;
      slot.title = 'Exponent ' + i + ' becomes ' + power + (power < 17 ? '' : ' and vanishes');
      return slot;
    }));
    write('iteration', j + ' / 5');
    write('count', x.count);
    write('remainder', x.remainder);
    write('residue-note', j === 5 ?
      'Only the constant term survives. Every further squaring keeps it, and the trace remainder is now zero.' :
      'After ' + j + (j === 1 ? ' squaring' : ' squarings') + ', the highest surviving input exponent is ' +
      (x.count - 1) + '. Both curves give the same count. The trace still has ' + x.remainder +
      (x.remainder === 1 ? ' extra layer.' : ' extra layers.'));
  }

  function paintLifts() {
    const r = Number(parameter.value);
    const x = liftBounds(r);
    write('P', fmt(x.P));
    write('budget', fmt(2*x.P));
    write('rational', '> ' + fmt(x.q));
    const old = fmt(x.P - x.a);
    write('quadratic', average.checked ? '> ' + fmt(x.q) : '< ' + fmt(x.upper));
    write('gain', average.checked ? 'Same nearest shift' : 'Over ' + fmt(x.factor) + '× closer');
    write('shifts', average.checked ?
      'The two new choices average to −' + fmt(x.a) + ', which misses the original condition at 2. Requiring the average to qualify restores ' + old + ' in both fields.' :
      'The nearest shift changes from ' + old + ' to two equally good choices, −' + fmt(x.a) + ' ± √' + fmt(x.P) + '.');
    el('bar').style.width = (average.checked ? 100 : 100 * x.upper / x.q) + '%';
  }

  function render(save) {
    for (const tab of tabs) {
      const active = tab.dataset.view === view;
      tab.setAttribute('aria-pressed', String(active));
      el(tab.dataset.view).hidden = !active;
    }
    if (view === 'flat') paintFlat();
    if (view === 'residue') paintResidue();
    if (view === 'lifts') paintLifts();
    if (!save || !location.hash.startsWith('#research')) return;
    const params = new URLSearchParams({view});
    if (view === 'lifts') {
      params.set('r', parameter.value);
      if (average.checked) params.set('average', '1');
    }
    if (view === 'residue') params.set('step', step.value);
    if (view === 'flat') {
      if (reverse.checked) params.set('reverse', '1');
      if (tame.checked) params.set('tame', '1');
    }
    history.replaceState(history.state, '', '#research/fields?' + params);
  }
  for (const tab of tabs) tab.addEventListener('click', () => {
    view = tab.dataset.view;
    render(true);
  });
  for (const input of controls) input.addEventListener('input', () => render(true));
  function restore(query) {
    const p = new URLSearchParams(query);
    view = tabs.some(tab => tab.dataset.view === p.get('view')) ? p.get('view') : 'lifts';
    const r = Number(p.get('r'));
    parameter.value = String(parameters.includes(r) ? r : 1013);
    step.value = /^[0-5]$/.test(p.get('step')) ? p.get('step') : '0';
    reverse.checked = p.get('reverse') === '1';
    average.checked = p.get('average') === '1';
    tame.checked = p.get('tame') === '1';
    render(false);
  }
  restore();
  return restore;
}

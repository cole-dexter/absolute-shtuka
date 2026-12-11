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

// The two signs specify an automorphism of Q(√5, √13). In x, the
// coefficients of √5 and √65 are both 15 before applying the automorphism.
export function towerAverage(field) {
  if (![1, 5, 13, 65].includes(field)) throw new RangeError('Choose a listed lower field');
  const conjugates = [];
  for (const sign5 of [1, -1]) {
    for (const sign13 of [1, -1]) {
      const sign65 = sign5 * sign13;
      const imageSign = {1: 1, 5: sign5, 13: sign13, 65: sign65};
      if (imageSign[field] === 1) conjugates.push({sign5, sign13, sign65});
    }
  }
  const meanCoefficient = key =>
    conjugates.reduce((sum, image) => sum + 15 * image[key], 0) / conjugates.length;
  const coeff5 = meanCoefficient('sign5');
  const coeff65 = meanCoefficient('sign65');
  // At most one coefficient survives in a proper subfield.
  const square = 5 * coeff5 ** 2 + 65 * coeff65 ** 2;
  return {conjugates, coeff5, coeff65, square};
}

export function cubicRoundTrip(trips) {
  if (!Number.isInteger(trips) || trips < 0 || trips > 6) throw new RangeError('Choose 0–6 trips');
  const returnDenominator = 4 ** trips;
  const outwardDenominator = 2 * returnDenominator;
  // (-3θ′ / (2d))³ = -270 / (8d³) = -135 / (4d³), since (θ′)³ = 10.
  const cubeDenominator = 4 * returnDenominator ** 3;
  return {returnDenominator, outwardDenominator, cubeDenominator};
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
  const controls = ['reverse', 'tame', 'step', 'r', 'average', 'field', 'trips'].map(el);
  const [reverse, tame, step, parameter, average, field, trips] = controls;
  for (const r of parameters) parameter.add(new Option('r = ' + fmt(r), String(r)));
  let view = 'lifts';

  function paintTower() {
    const {conjugates, coeff5, coeff65, square} = towerAverage(Number(field.value));
    el('conjugates').replaceChildren(...conjugates.map(({sign5, sign13, sign65}) => {
      const row = document.createElement('tr');
      const prefix = sign5 > 0 ? '' : '−';
      row.insertCell().textContent = prefix + '√5';
      row.insertCell().textContent = (sign13 > 0 ? '' : '−') + '√13';
      row.insertCell().textContent = prefix + '15√5' + (sign65 > 0 ? ' + ' : ' − ') + '15√65';
      return row;
    }));
    const terms = [];
    if (coeff5) terms.push(coeff5 + '√5');
    if (coeff65) terms.push(coeff65 + '√65');
    write('trace', terms.join(' + ') || '0');
    write('verdict', square === 0 ? 'All three contacts pass' : 'Contact at 2 fails');
    write('contact-note', square === 0 ?
      'Both terms cancel. Zero belongs to every contact prime in the selected field.' :
      'The average is a multiple of 15, so it vanishes at every prime above 3 and 5. Its square is ' +
      fmt(square) + ', an odd integer, so it is a unit at every prime above 2.');

    const {returnDenominator, outwardDenominator, cubeDenominator} = cubicRoundTrip(Number(trips.value));
    write('trip-count', trips.value);
    write('return-value', returnDenominator === 1 ? '3θ' : '3θ/' + fmt(returnDenominator));
    el('return-bar').style.width = 100 / returnDenominator + '%';
    write('outward-value', '−3θ′/' + fmt(outwardDenominator));
    write('outward-note', 'The outward average has cube −135/' + fmt(cubeDenominator) +
      '. This rational fraction has a power of 2 in its reduced denominator, so the average fails integrality.');
  }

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
    if (view === 'tower') paintTower();
    if (!save || !location.hash.startsWith('#research')) return;
    const params = new URLSearchParams({view});
    if (view === 'lifts') {
      params.set('r', parameter.value);
      if (average.checked) params.set('average', '1');
    }
    if (view === 'residue') params.set('step', step.value);
    if (view === 'tower') {
      params.set('field', field.value);
      if (trips.value !== '0') params.set('trips', trips.value);
    }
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
    field.value = Array.from(field.options).some(option => option.value === p.get('field')) ? p.get('field') : '5';
    trips.value = /^[0-6]$/.test(p.get('trips')) ? p.get('trips') : '0';
    tame.checked = p.get('tame') === '1';
    render(false);
  }
  restore();
  return restore;
}

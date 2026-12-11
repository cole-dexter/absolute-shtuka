// Characteristic-zero derivatives and local minimal-model data from ISOGENIES.md.
// Each pair is [source, target]. All valuations use a local uniformizer as 1.
export const examples = {
  five: {
    title: 'Degree 5 at 5', field: 'ℚ(√145)', extension: 'Adjoin a fifth root of √145',
    p: 5, index: 2, depth: [5, 1], pole: [0, 0], jacobian: -2, degree: 2,
    pullback: [0, 0], ramification: 5, different: 14,
    note: 'Both parameters approach 1 at the same prime. The quotient divides the contact depth by five. Counting the whole depth changes the result.'
  },
  seven: {
    title: 'Degree 7 at 7', field: 'Splitting field of the cubic', extension: 'Adjoin a seventh root of a uniformizer',
    p: 7, index: 3, depth: [0, 0], pole: [0, 0], jacobian: 3, degree: 3,
    pullback: [3, 21], ramification: 7, different: 27,
    note: 'Neither parameter meets the boundary. Putting the quotient into a minimal equation contributes the factor 7. Look at how many powers of the local prime it contains.'
  },
  three: {
    title: 'Degree 3 at 2', field: 'ℚ', extension: 'Adjoin √2',
    p: 2, index: 1, depth: [7, 5], pole: [7, 5], jacobian: -2, degree: 0,
    pullback: [0, 0], ramification: 2, different: 3,
    note: 'The original 3/128 → 27/32 pair meets infinity on both sides.'
  },
  two: {
    title: 'Degree 2 at 2', field: 'ℚ(ζ₃)', extension: 'Adjoin √2',
    p: 2, index: 1, depth: [0, 2], pole: [0, 0], jacobian: -1, degree: 1,
    pullback: [0, 1], ramification: 2, different: 3,
    note: 'The quotient kills a marked point of order two. We choose a new marking on the target, which now meets 0. This example falls outside the odd-degree proof.'
  }
};

function weight(h, p, index, rule) {
  if (rule === 'depth') return h;
  if (rule === 'cap' && p === 2) return Math.min(h, index);
  return Number(h > 0);
}

export function compareAtPrime(key, extended, rule) {
  const x = examples[key], e = extended ? x.ramification : 1;
  const index = x.index * e, depth = x.depth.map(h => h * e);
  const weights = depth.map(h => weight(h, x.p, index, rule));
  const traceLoss = x.depth.map((h, i) => e * weight(h, x.p, x.index, rule) - weights[i]);
  const jacobian = x.jacobian * e, degree = x.degree * e;
  const poleChange = (x.pole[0] - x.pole[1]) * e;
  const pullback = x.pullback[Number(extended)];
  const tangent = jacobian + poleChange - weights[0] + weights[1];
  const differential = 2 * pullback - degree;
  return {index, depth, weights, traceLoss, jacobian, degree, poleChange, pullback,
    tangent, differential, gap: tangent - differential};
}

function signed(n) {
  return n < 0 ? '−' + (-n) : n > 0 ? '+' + n : '0';
}

export function createPrimeCheck(root) {
  const find = id => root.querySelector('#pc-' + id);
  const choice = find('map'), extended = find('extend'), rule = find('rule');
  for (const [key, x] of Object.entries(examples)) choice.add(new Option(x.title, key));
  const set = (id, value) => { find(id).textContent = value; };
  function render() {
    const key = choice.value, x = examples[key], added = extended.checked;
    const r = compareAtPrime(key, added, rule.value);
    set('extension', x.extension);
    set('field', x.field + (added ? ' with extension' : '') + ' · v(' + x.p + ') = ' + r.index);
    const scale = Math.max(...r.depth, 1);
    ['source', 'target'].forEach((side, i) => {
      set(side + '-depth', r.depth[i]);
      set(side + '-count', r.weights[i]);
      find(side + '-bar').style.setProperty('--extent', (100 * r.depth[i] / scale) + '%');
      find(side + '-bar').style.setProperty('--used', (100 * r.weights[i] / scale) + '%');
    });
    set('tangent', signed(r.tangent));
    set('differential', signed(r.differential));
    set('gap', r.gap ? 'Difference ' + signed(r.gap) : 'Equal exponents');
    root.classList.toggle('pc-gap', r.gap !== 0);
    let note = x.note;
    if (key === 'three') {
      if (rule.value === 'depth') note += ' Counting every layer gives different weights and breaks the equality.';
      else if (!added) note += ' Adjoin √2 to double the contact depths. Then compare the two shorter counting rules.';
      else if (rule.value === 'cap') note += ' The cap counts two layers on each side. These extra layers cancel in the comparison.';
      else note += ' Each contact counts once. Switch to the capped rule to see how the same result can come from different counts.';
    }
    if (key === 'two' && !r.gap) note += ' These values happen to agree here. Remove √2 to check the same rule over the smaller field.';
    set('note', note);
    set('math', 'Tangent = (' + signed(r.jacobian) + ') + (' + signed(r.poleChange) + ') − '
        + r.weights[0] + ' + ' + r.weights[1] + '. Differential = 2 × ' + r.pullback + ' − ' + r.degree + '.');
    find('trace').hidden = !added;
    set('trace', 'Under this extension the trace test permits a loss from 0 to ' + x.different +
        '. The losses are ' + r.traceLoss[0] + ' on the source and ' + r.traceLoss[1] + ' on the target.');
  }
  for (const input of [choice, extended, rule]) input.addEventListener('change', () => {
    render();
    if (location.hash.split('?')[0] !== '#research/isogenies') return;
    const query = new URLSearchParams({map: choice.value, rule: rule.value});
    if (extended.checked) query.set('extend', '1');
    history.replaceState(history.state, '', '#research/isogenies?' + query);
  });
  render();
  return query => {
    const params = new URLSearchParams(query);
    choice.value = Object.hasOwn(examples, params.get('map')) ? params.get('map') : 'five';
    extended.checked = params.get('extend') === '1';
    const name = params.get('rule');
    rule.value = ['depth', 'cap'].includes(name) ? name : 'once';
    render();
  };
}

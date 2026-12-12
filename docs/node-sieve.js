import {degreeThreeParameters} from './isogeny.js';
import {agmWithOne, periodRatio} from './legendre.js';

const primes = [2, 3, 5];
const candidates = Array.from({length: 30}, (_, m) => m);
const signed = number => String(number).replace('-', '−');

// Solve F = F_X = F_Y = 0 for the singular point of the reduced plane cubic.
function singularPoint(a2, a4, p) {
  for (let x = 0; x < p; x++) {
    for (let y = 0; y < p; y++) {
      const f = y*y + x*y - x**3 - a2*x*x - a4*x;
      const dx = y - 3*x*x - 2*a2*x - a4;
      const dy = 2*y + x;
      if (f % p === 0 && dx % p === 0 && dy % p === 0) return {x, y};
    }
  }
  throw new Error('Expected multiplicative reduction at ' + p);
}

// The real Hodge metric favors m = −α. Only the displayed approximation
// needs floating point. Every modular condition below uses exact integers.
function idealShift(a, c) {
  const t = periodRatio(a/c);
  const omega = 2*Math.PI / (Math.sqrt(c) * agmWithOne(Math.sqrt(1 - a/c)));
  const q = Math.exp(-2*Math.PI*t);
  let e2 = 1;
  // For both marked curves q < 0.014. Twelve terms suffice for the display.
  for (let n = 1; n <= 12; n++) e2 -= 24*n*q**n / (1 - q**n);
  return -(a+c)/12 + Math.PI**2/(3*omega**2) * (e2 - 3/(Math.PI*t));
}

function nodeCurve(point) {
  const [a, c] = point.map(Number);
  // In the Frey equation put x = 4X and y = 8Y + 4X. The two models are
  // minimal with multiplicative reduction at 2, 3, 5, so I_n has n = v_p(Δ).
  const a2 = -(a+c+1)/4;
  const a4 = a*c/16;
  const discriminant = (a*(c-a)*c/16)**2;
  const conditions = primes.map(p => {
    const {x, y} = singularPoint(a2, a4, p);
    let count = 0;
    for (let d = discriminant; d % p === 0; d /= p) count++;
    return {p, x, y, count, remainder: (p-x) % p};
  });
  return {point: point.join('/'), a2, a4, conditions, ideal: idealShift(a, c)};
}

const pair = degreeThreeParameters(-5n);
export const nodeCurves = [nodeCurve(pair.source), nodeCurve(pair.target)];

export function sieveShifts(curve, selected = primes) {
  const tests = curve.conditions.filter(node => selected.includes(node.p));
  const period = tests.reduce((product, node) => product * node.p, 1);
  const values = candidates.filter(m => tests.every(node => m % node.p === node.remainder));
  const residue = values[0];
  const nearest = residue + period * Math.round((curve.ideal - residue)/period);
  return {period, values, residue, nearest};
}

export function createNodeSieve(host) {
  const [source, target] = nodeCurves;
  const [bestSource, bestTarget] = nodeCurves.map(curve => sieveShifts(curve).nearest);
  const pulled = 12 + 3*bestTarget;
  host.innerHTML = `
    <label class="ns-curve">Twist by 2
      <select aria-label="Choose a twisted curve">
        <option value="0">Source · λ = ${source.point}</option>
        <option value="1">Target · λ = ${target.point}</option>
      </select>
    </label>
    <p>Try an integer <i>m</i> in the differential (X + <i>m</i>)ω. At each selected prime, X + <i>m</i> must vanish modulo that prime at the singular point of the cubic.</p>
    <fieldset class="ns-tests">
      <legend class="sr-only">Filter the integers by prime</legend>
      ${primes.map(p => `<label>
        <input type="checkbox" value="${p}" checked>Prime ${p}
        <span data-nodes></span><strong data-congruence></strong>
      </label>`).join('')}
    </fieldset>
    <div class="ns-grid" aria-hidden="true">${candidates.map(m => `<span>${m}</span>`).join('')}</div>
    <output aria-live="polite" aria-atomic="true"></output>
    <details>
      <summary>Why do several nodes give just one test?</summary>
      <p data-equation></p>
      <p>Resolving the singularity gives a cycle of components. Every node above the same prime maps to the same point on the cubic. The factor X + <i>m</i> sees the same X at all of them.</p>
    </details>
    <details>
      <summary>Does the closest choice survive the map?</summary>
      <p>Apply all three tests on both curves. The complex periods give an ideal real shift −α for each curve. Of the allowed integers, choose the one closest to it.</p>
      <table>
        <thead><tr><th>Curve</th><th>Ideal shift</th><th>Closest <i>m</i></th></tr></thead>
        <tbody>${nodeCurves.map((curve, i) => `<tr>
          <th scope="row">${curve.point}</th><td>≈ ${signed(curve.ideal.toFixed(3))}</td>
          <td>${signed(i === 0 ? bestSource : bestTarget)}</td>
        </tr>`).join('')}</tbody>
      </table>
      <p>The degree-three map pulls a target shift back by the rule <i>m</i> ↦ 12 + 3<i>m</i>. So ${signed(bestTarget)} becomes <strong>${signed(pulled)}</strong>. It passes all three tests, yet lands one full step of 30 away from the source’s closest choice, ${signed(bestSource)}.</p>
      <a href="https://github.com/cole-dexter/absolute-shtuka/blob/main/research/RESEARCH.md#one-condition-per-prime">Check the equations and the metric</a>
    </details>`;
  const select = host.querySelector('select');
  const inputs = [...host.querySelectorAll('input')];
  const grid = host.querySelector('.ns-grid');
  function render() {
    const curve = nodeCurves[Number(select.value)];
    const selected = inputs.filter(input => input.checked).map(input => Number(input.value));
    const {period, values, residue} = sieveShifts(curve, selected);
    curve.conditions.forEach(({p, count, remainder}, i) => {
      const label = inputs[i].parentElement;
      label.querySelector('[data-nodes]').textContent = count + ' nodes';
      label.querySelector('[data-congruence]').textContent = `m ≡ ${remainder} (mod ${p})`;
    });
    candidates.forEach(m => grid.children[m].classList.toggle('ns-pass', values.includes(m)));
    const rule = period === 1 ? 'Every integer passes.' : `Start at ${residue} and add or subtract ${period} repeatedly.`;
    host.querySelector('output').textContent = `${values.length} of 30 ${values.length === 1 ? 'passes' : 'pass'}. ${rule}`;
    const points = curve.conditions.map(({p, x, y}) => `(${x}, ${y}) at ${p}`).join(', ');
    host.querySelector('[data-equation]').textContent =
      `On Y² + XY = X³ − ${-curve.a2}X² + ${curve.a4}X, take ω = dX/(2Y + X). Setting the equation and its two partial derivatives to zero gives the singular points ${points}.`;
  }
  host.addEventListener('change', render);
  render();
}

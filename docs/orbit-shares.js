import {createDigitProbe} from './orbit-digit.js';
import {orbitWeights} from './orbit-data.js';
import {orbitCertificates} from './orbit-certificates.js';

const labels = ['0', '1', '∞'];
const columns = ['a', 'b', 'c'];
const formatWeight = new Intl.NumberFormat('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const percent = fraction => (100*fraction).toFixed(2) + '%';

export function orbitShareReading(n, weights = orbitWeights[n - 1]) {
  if (!Number.isInteger(n) || n < 1 || n > orbitWeights.length) throw new RangeError('Choose a recorded level.');
  const total = weights.reduce((sum, w) => sum + w, 0);
  const ratio = n % 3 === 0 ? [3, 3, 2] : [1, 1, 1];
  const denominator = ratio[0] + ratio[1] + ratio[2];
  return {
    weights, total, ratio,
    measured: total === 0 ? null : weights.map(weight => weight / total),
    limits: ratio.map(part => part / denominator)
  };
}

export function sharesRouteLevel(queryString) {
  const value = new URLSearchParams(queryString).get('n');
  const n = Number(value);
  return /^\d+$/.test(value) && n >= 1 && n <= orbitWeights.length ? n : 21;
}

export function orbitCertificate(n) {
  if (!Number.isInteger(n) || n < 1 || n > orbitWeights.length) throw new RangeError('Choose a recorded level.');
  if (n > orbitCertificates.length) return null;
  const [primes, composites, upper] = orbitCertificates[n - 1];
  return {primes, composites, retained: 1000 - upper};
}

export function createSharesProbe(root) {
  root.innerHTML = `
    <p class="os-intro">When a prime <i>p</i> &gt; 3 first divides <i>a</i>, <i>b</i> or <i>c</i>, it arrives at label 0, 1 or ∞, respectively. A prime count gives each new prime one unit. The bars use its logarithmic weight, <i>k</i> log <i>p</i> for contact depth 3<i>k</i>.</p>
    <div class="os-controls">
      <label for="os-n">Orbit level <i>n</i> <output id="os-level" for="os-n">21</output></label>
      <div class="os-compare" role="group" aria-label="Compare adjacent levels">
        <span>Compare</span><button type="button" data-os-n="16">16</button><button type="button" data-os-n="20">20</button><button type="button" data-os-n="21">21</button>
      </div>
    </div>
    <input type="range" id="os-n" min="1" step="1" value="21">
    <figure class="os-chart">
      <figcaption>New contact weight by label</figcaption>
      <p class="os-legend"><span class="os-measure-key">Measured share</span><span class="os-limit-key">Limiting share</span></p>
      <table class="os-table">
        <thead><tr><th scope="col">Label</th><th scope="col">Log weight</th><th scope="col">Measured</th><th scope="col">Limit</th></tr></thead>
        <tbody></tbody>
      </table>
    </figure>
    <p class="os-summary" aria-live="polite" aria-atomic="true"></p>
    <div class="os-proof" aria-live="polite" aria-atomic="true">
      <div class="os-proof-heading"><strong>Weight kept counting each prime once</strong><span></span></div>
      <div class="os-proof-track" aria-hidden="true"><i></i></div>
      <p class="os-proof-detail"></p>
      <p class="os-prime"><strong>Prime 181 at level 21.</strong> Its first contact has depth six at label 1. Counting it once keeps log 181 ≈ 5.20 of its total 10.40.</p>
    </div>
    <details class="os-digits"></details>`;

  const digits = root.querySelector('.os-digits');
  createDigitProbe(digits);
  const slider = root.querySelector('#os-n');
  slider.max = orbitWeights.length;
  const output = root.querySelector('#os-level');
  const summary = root.querySelector('.os-summary');
  const example = root.querySelector('.os-prime');
  const status = root.querySelector('.os-proof-heading span');
  const proofTrack = root.querySelector('.os-proof-track');
  const detail = root.querySelector('.os-proof-detail');
  const buttons = root.querySelectorAll('[data-os-n]');
  const body = root.querySelector('tbody');
  const rows = labels.map((label, i) => {
    const row = body.insertRow();
    const head = document.createElement('th');
    head.scope = 'row';
    head.textContent = label;
    const factor = document.createElement('small');
    factor.textContent = columns[i];
    head.append(factor);
    row.append(head);
    const weight = row.insertCell();
    weight.className = 'os-weight';
    const metric = row.insertCell();
    metric.innerHTML = '<span class="os-percent"></span><div class="os-track" aria-hidden="true"><i></i><b></b></div>';
    const limit = row.insertCell();
    limit.className = 'os-limit';
    return {weight, share: metric.querySelector('.os-percent'), track: metric.querySelector('.os-track'), limit};
  });

  function render(n) {
    const {weights, total, measured, limits, ratio} = orbitShareReading(n);
    slider.value = n;
    output.textContent = n;
    for (const button of buttons) button.setAttribute('aria-pressed', String(Number(button.dataset.osN) === n));
    for (const [i, row] of rows.entries()) {
      row.weight.textContent = formatWeight.format(weights[i]);
      row.share.textContent = measured ? percent(measured[i]) : '—';
      row.limit.textContent = percent(limits[i]);
      row.track.style.setProperty('--os-measured', (measured ? 100*measured[i] : 0) + '%');
      row.track.style.setProperty('--os-limit', (100*limits[i]) + '%');
    }
    const condition = n % 3 === 0 ? 'multiples of 3' : 'levels coprime to 3';
    const prediction = 'The limiting ratio along ' + condition + ' is ' + ratio.join(' : ') + '.';
    summary.textContent = measured ?
      'Level ' + n + ' has total log weight ' + formatWeight.format(total) + '. ' + prediction :
      'Level ' + n + ' has zero total log weight. Its measured shares are undefined. ' + prediction;
    example.hidden = n !== 21;
    digits.hidden = n !== 21;
    const certificate = orbitCertificate(n);
    proofTrack.hidden = !certificate;
    if (!certificate) {
      status.textContent = 'Unchecked';
      detail.textContent = 'The label totals are known. Choose level 16 for an exact result or 21 for a proved lower bound.';
      return;
    }
    const {primes, composites, retained} = certificate;
    proofTrack.style.setProperty('--os-retained', (retained / 10) + '%');
    status.textContent = retained < 1000 ? 'At least ' + (retained / 10).toFixed(1) + '%' : '100% · Exact';
    const proved = primes === 1 ? '1 new prime verified. ' : primes + ' new primes verified. ';
    detail.textContent = proved + (composites ?
      (composites === 1 ? '1 composite remains. ' : composites + ' composites remain. ') +
      'The striped part shows the most that repeated factors could contribute.' :
      retained < 1000 ? 'All factors verified. The displayed share is rounded down to a tenth of a percent.' :
      'Every new factor has depth three. Counting each prime once keeps all the weight.');
  }

  function select(n) {
    render(n);
    if (location.hash.startsWith('#research')) history.replaceState(history.state, '', '#research/shares?n=' + n);
  }
  slider.addEventListener('input', () => select(Number(slider.value)));
  for (const button of buttons) button.addEventListener('click', () => select(Number(button.dataset.osN)));
  const restore = queryString => render(sharesRouteLevel(queryString));
  restore();
  return restore;
}

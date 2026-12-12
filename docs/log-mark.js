// LOGARITHMIC-MARK.md (1), (2), (4), restricted to positive reduced fractions
// below one over Q. The second mark is 1/d. All orders and B(−u) are exact.
const denominators = [16, 128, 2];
const steps = Array.from({length: 12}, (_,i) => i + 1);

function mark(a,c) {
  const orders = new Map();
  for (const [value,dx,dy] of [[a,1,0],[c-a,0,1],[c,-1,-1]]) {
    let n = value;
    for (let p = 2; p <= n; p++) {
      if (n%p) continue;
      let depth = 0;
      while (n%p === 0) { n /= p; depth++; }
      orders.set(p,[dx*depth,dy*depth]);
    }
  }
  const primes = [...orders.keys()].sort((x,y) => x-y);
  const radical = primes.reduce((m,p) => m*p, 1);
  return {x:a+'/'+c, line:[c,a], orders, primes, radical, height:Math.log(c)};
}

const base = mark(3,128);
export function markComparison(d,u) {
  if (!denominators.includes(d) || !steps.includes(u)) throw new RangeError('Choose a displayed mark and slider position.');
  return [base,mark(1,d)].map(point => {
    const correction = point.primes.reduce((b,p) => b*(1n-BigInt(p)**BigInt(u)), 1n);
    return {...point, correction, growth:Math.log(Math.abs(Number(correction)))/u};
  });
}

export function markRoute(query) {
  const params = new URLSearchParams(query);
  const read = (key,values) => values.find(n => String(n) === params.get(key)) ?? values[0];
  return {d:read('d',denominators), u:read('u',steps)};
}

function table(points,rows,description) {
  return `<table aria-label="${description}">
    <thead><tr><th scope="col">Mark</th>${points.map(m => `<th scope="col">${m.x}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([label,reading]) => `<tr><th scope="row">${label}</th>${points.map(m => `<td>${reading(m)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>`;
}

// Common scale from 0 to 6 in natural logarithms, including log 254.
function bar(value,tone) {
  return `${value.toFixed(5)}<span class="lm-bar lm-${tone}" aria-hidden="true" style="--fill:${100*value/6}%"></span>`;
}

export function createLogMark(root) {
  root.innerHTML = `
    <div class="lm-marks" role="group" aria-label="Second mark">
      <span>Compare 3/128 with</span>
      ${denominators.map(d => `<button type="button" data-lm-d="${d}">1/${d}</button>`).join('')}
    </div>
    <p class="lm-relation" role="status"></p>
    <div class="lm-comparison"></div>
    <label for="lm-u"><span>Evaluate at <i>s</i> = −<i>u</i></span> <span><i>u</i> = <b></b></span></label>
    <input type="range" id="lm-u" min="1" max="${steps.at(-1)}" value="1">
    <p class="lm-rule">Multiply one factor (1 − <i>p</i><sup>−<i>s</i></sup>) for each listed prime to get <i>B</i><sub>x</sub>(<i>s</i>). As <i>u</i> grows, log|<i>B</i><sub>x</sub>(−<i>u</i>)|/<i>u</i> approaches the log radical. All bars run from 0 to 6 in natural log units.</p>
    <details class="jp-method">
      <summary>Check the line and prime orders</summary>
      <p>Differentiate on the punctured line before evaluating at the mark. With α = d log <i>x</i> and β = d log(1 − <i>x</i>), the line [β − α ∶ β] equals [1 ∶ <i>x</i>]. For a reduced fraction <i>a</i>/<i>c</i> here, this gives [<i>c</i> ∶ <i>a</i>] of height log <i>c</i>.</p>
      <p>Each pair gives the prime orders of <i>x</i> and 1 − <i>x</i>. Negative orders count denominator factors. A nonzero pair gives rank one in the inertia calculation, so the prime enters the radical just once.</p>
      <div class="lm-orders"></div>
    </details>`;

  const get = selector => root.querySelector(selector);
  const slider = get('#lm-u');
  let current;
  function render({d,u},save = true) {
    const points = markComparison(d,u);
    const [left,right] = points;
    if (d !== current) {
      current = d;
      for (const button of root.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(Number(button.dataset.lmD) === d));
      }
      get('.lm-relation').textContent = left.radical === right.radical
        ? 'Both marks give the same finite correction. Their heights differ by log 8.'
        : left.height === right.height
        ? 'The heights agree. Replacing 3 and 5 by 127 changes the finite correction.'
        : 'Only 2 remains in the second correction. Both the height and the log radical decrease.';
      const allPrimes = [...new Set(points.flatMap(m => m.primes))].sort((a,b) => a-b);
      get('.lm-orders').innerHTML = table(points,allPrimes.map(p => [
        'Prime '+p, m => '('+(m.orders.get(p) ?? [0,0]).join(', ').replaceAll('-', '−')+')'
      ]),'Orders of x and its complement');
    }
    slider.value = u;
    get('label b').textContent = u;
    get('.lm-comparison').innerHTML = table(points,[
      ['Line',m => '['+m.line.join(' ∶ ')+']'],
      ['Primes',m => m.primes.join(' · ')],
      ['Height',m => bar(m.height,'height')],
      ['Log radical',m => bar(Math.log(m.radical),'radical')],
      ['log|<i>B</i><sub>x</sub>(−'+u+')|/'+u,m => bar(m.growth,'growth')]
    ],'Height, contact primes and finite correction');
    slider.setAttribute('aria-valuetext',u+'. Growth at the two marks is '+points.map(m => m.growth.toFixed(5)).join(' and '));
    if (save && location.hash.startsWith('#research')) {
      history.replaceState(history.state,'','#research/log-mark?'+new URLSearchParams({d,u}));
    }
  }
  root.querySelector('.lm-marks').addEventListener('click',event => {
    const d = event.target.closest('button')?.dataset.lmD;
    if (d) render({d:Number(d),u:Number(slider.value)});
  });
  slider.addEventListener('input',() => render({d:current,u:Number(slider.value)}));
  const restore = query => render(markRoute(query),false);
  restore();
  return restore;
}

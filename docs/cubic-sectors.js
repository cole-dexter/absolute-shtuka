// CUBIC-SECTORS.md, rational branch. Store only U=A/B and a factor base
// for the two auxiliary fractions, outside 2 and 3. The Node tests recover
// the input by chord and tangent and verify primality and completeness.
const examples = new Map([
  [2,  [-5n, 4n, [5n,61n]]],
  [4,  [-655n, 488n, [5n,61n,131n,167n,193n,5113n]]],
  [5,  [26309n, 3449n, [271n,3449n,14879n,26309n,2263171n]]],
  [7,  [-56829019n, 369033521n,
    [13n,19n,67n,73n,83n,103n,547n,66361n,230077n,2138387n,2846720682961n]]],
  [10, [-483407899445154725n, 125896480637499244n,
    [5n,61n,239n,271n,3449n,8221n,14879n,26309n,68821n,526501n,2263171n,
      302122141n,181956413699n,734969629321n,464813373584341n]]]
]);
const levels = [...examples.keys()];

function fraction(a,b) {
  let x = a, y = b;
  while (y) [x,y] = [y,x%y];
  if (x*b < 0n) x = -x;
  return [a/x,b/x];
}

// Doubling y=3(U³+1) on y²=x³+9 and projecting to t=(3-y)/6 gives
// t([2b]H). If b=-d we must take its complement to obtain t([2d]H).
function original(d) {
  if (d === 1) return [3n,128n];
  const [A,B] = examples.get(d);
  const a = A**3n, b = B**3n;
  const num = (2n*b-a)**3n*(a+2n*b);
  const den = 16n*b*(a+b)**3n;
  return fraction(d%3 === 1 ? num : den-num, den);
}

function contact([a,b],p) {
  for (const [label,value] of [['0',a], ['1',b-a], ['∞',b]]) {
    if (value % p) continue;
    let depth = 0;
    for (let x = value; x%p === 0n; x /= p) depth++;
    return {label,depth};
  }
  return null;
}

function residue(a,b,p) {
  let x = b, y = p, s = 1n, t = 0n;
  while (y) {
    [s,t] = [t,s-(x/y)*t];
    [x,y] = [y,x%y];
  }
  return ((a*s)%p+p)%p;
}

export function sectorReading(d,p) {
  if (!examples.has(d)) throw new RangeError('Unsupported cubic descent level.');
  const [A,B,primes] = examples.get(d);
  if (!primes.includes(p)) throw new RangeError('Choose a displayed prime.');
  const L = A+B, Q = A*A-A*B+B*B;
  const groups = {linear:[], quadratic:[], other:[]};
  for (const q of primes) {
    if (L%q === 0n) groups.linear.push(q);
    else if (Q%q === 0n) groups.quadratic.push(q);
    else groups.other.push(q);
  }
  const targets = [original(d), fraction(-A,B), fraction(L*L,3n*A*B)];
  const contacts = targets.map(t => contact(t,p));
  // The first level divides d by the order law. This list includes every
  // positive divisor of each displayed level.
  const first = [1,...levels].find(e => d%e === 0 && contact(original(e),p));
  return {A,B,L,Q,groups,targets,contacts,first,root:B%p === 0n ? null : residue(-A,B,p)};
}

export function sectorRoute(query) {
  const params = new URLSearchParams(query);
  const d = levels.find(n => String(n) === params.get('d')) ?? 4;
  const primes = examples.get(d)[2];
  const p = primes.find(q => String(q) === params.get('p')) ?? (d === 7 ? 73n : d === 4 ? 193n : d === 5 ? 271n : 61n);
  return {d,p};
}

const numeral = n => String(n).replace('-', '−');
// Let narrow screens wrap at the fraction bar before splitting long integers.
const show = ([a,b]) => [numeral(a) + '/', document.createElement('wbr'), numeral(b)];

export function createSectorProbe(root) {
  root.innerHTML = `
    <div class="cs-levels" role="group" aria-label="Choose the orbit level">
      <span>Level <i>d</i></span>
      ${levels.map(n => `<button type="button" data-cs-level="${n}">${n}</button>`).join('')}
    </div>
    <div class="cs-factors">
      <div class="cs-u"><i>U</i> = <i>A</i>/<i>B</i> = <span></span></div>
      <div class="cs-pair">
        <div><strong>Linear</strong><i>A + B</i>
          <div class="cs-primes" data-cs-group="linear" role="group" aria-label="Linear factor primes"></div>
        </div>
        <div><strong>Quadratic</strong><i>A² − AB + B²</i>
          <div class="cs-primes" data-cs-group="quadratic" role="group" aria-label="Quadratic factor primes"></div>
        </div>
      </div>
    </div>
    <div class="cs-other">
      <span>Other primes in the auxiliary triples</span>
      <div class="cs-primes" data-cs-group="other" role="group" aria-label="Other primes in the auxiliary triples"></div>
    </div>
    <div class="cs-readout" role="status" aria-atomic="true">
      <div class="cs-heading"><span class="cs-prime"></span><span class="cs-first"></span></div>
      <table aria-label="Where the selected prime occurs">
        <thead><tr><th scope="col">Fraction</th><th scope="col">Label</th><th scope="col">Depth</th></tr></thead>
        <tbody>
          <tr><th scope="row">Original at level <span class="cs-d"></span></th><td></td><td></td></tr>
          <tr><th scope="row">Linear · −<i>U</i></th><td></td><td></td></tr>
          <tr><th scope="row">Quadratic · (<i>U</i> + 1)²/(3<i>U</i>)</th><td></td><td></td></tr>
        </tbody>
      </table>
      <p class="cs-observation"></p>
    </div>
    <details class="jp-method">
      <summary>Check the two fractions</summary>
      <p class="cs-formula"></p>
      <p class="cs-values"></p>
      <p>A label records which part of a reduced fraction <i>a</i>/<i>c</i> contains the prime. Label 0 means <i>a</i>, label 1 means <i>c</i> − <i>a</i>, and ∞ means <i>c</i>. Depth counts copies of the prime. A dash means it divides none of the three.</p>
    </details>`;

  const get = selector => root.querySelector(selector);
  const levelsBar = get('.cs-levels');
  let current;
  function render({d,p}, save = true) {
    const {A,B,L,Q,groups,targets,contacts,first,root: r} = sectorReading(d,p);
    if (current !== d) {
      current = d;
      for (const button of levelsBar.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(Number(button.dataset.csLevel) === d));
      }
      for (const [name,list] of Object.entries(groups)) {
        const box = get(`[data-cs-group="${name}"]`);
        box.innerHTML = list.map(q => `<button type="button" data-cs-p="${q}">${q}</button>`).join('') || 'None greater than 3';
      }
    }
    for (const b of root.querySelectorAll('[data-cs-p]')) b.setAttribute('aria-pressed', String(b.dataset.csP === String(p)));
    get('.cs-u span').replaceChildren(...show([A,B]));
    get('.cs-prime').textContent = `Prime ${p}`;
    get('.cs-d').textContent = d;
    get('.cs-first').textContent = first === d ? 'First contact' : `Return from level ${first}`;
    for (const [i,row] of Array.from(get('tbody').rows).entries()) {
      const hit = contacts[i];
      row.cells[1].textContent = hit ? hit.label : '—';
      row.cells[2].textContent = hit ? hit.depth : '—';
      row.classList.toggle('cs-hit', hit?.label === '1' && i > 0);
    }
    let message;
    if (groups.quadratic.includes(p)) {
      message = `Modulo ${p}, −U is ${r}. Its cube is 1, but the number itself differs from 1. Such a root requires a prime congruent to 1 modulo 3.`;
    } else if (groups.linear.includes(p)) {
      message = `Here −U is 1 modulo ${p}. The prime also divides the numerator of the quadratic fraction twice. Only the linear test reaches label 1.`;
    } else {
      message = `This prime divides ${r === null ? 'B' : 'A'}. It occurs in both auxiliary triples, but neither test reaches label 1.`;
    }
    if (p === 61n && d === 10) message += ' Try level 2. The same root appears there.';
    get('.cs-observation').textContent = message;
    get('.cs-formula').textContent = `A + B = ${numeral(L)} and A² − AB + B² = ${Q}. The buttons show their prime factors greater than 3.`;
    get('.cs-values').replaceChildren('Linear fraction ', ...show(targets[1]),
      '. Quadratic fraction ', ...show(targets[2]), '.');
    if (save && location.hash.startsWith('#research')) {
      history.replaceState(history.state, '', '#research/sectors?' + new URLSearchParams({d,p}));
    }
  }
  root.addEventListener('click', event => {
    const b = event.target.closest('button');
    if (b?.dataset.csLevel) render(sectorRoute('d='+b.dataset.csLevel));
    if (b?.dataset.csP) render({d:current, p:BigInt(b.dataset.csP)});
  });
  const restore = query => render(sectorRoute(query), false);
  restore();
  return restore;
}

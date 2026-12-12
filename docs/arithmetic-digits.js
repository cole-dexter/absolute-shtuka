// ARITHMETIC-DIGITS.md. At the first contact with (0,−24), take z=X(nP).
// Store X(nP)/p modulo p² so we can also compare two Witt components.
const contacts = new Map([
  [163, {n:21, depth:1, xOverP:6231, points:189}],
  [181, {n:21, depth:2, xOverP:20996, points:189}],
  [5,   {n:1,  depth:1, xOverP:18, points:36}]
]);
const depths = [1,2,3,4,5];
const format = new Intl.NumberFormat('en-US');

function limits(p,m) {
  const q = p%3 === 1 ? p : p*p;
  // q^5 < 2^53. Sample both sides of every jump without floating logs.
  return [1,...depths.slice(0,m).flatMap(h => [q**h-1,q**h])];
}

export function arithmeticRoute(query) {
  const params = new URLSearchParams(query);
  const read = (key,values) => values.find(n => String(n) === params.get(key));
  const p = read('p',[...contacts.keys()]) ?? 181;
  const m = read('m',depths) ?? contacts.get(p).depth;
  const stops = limits(p,m);
  return {p,m,d:read('d',stops) ?? stops[2]};
}

export function arithmeticReading(p,m,d) {
  if (!contacts.has(p) || !depths.includes(m)) throw new RangeError('Choose a displayed prime and local depth.');
  const stops = limits(p,m);
  const q = stops[2];
  if (!Number.isSafeInteger(d) || d < 1 || d > stops.at(-1)) throw new RangeError('Degree outside the displayed range.');
  const {n,depth,xOverP,points} = contacts.get(p);
  const measured = m === depth;
  const lead = measured ? xOverP/p**(m-1)%p : 1;
  const unit = m%2 ? p-lead : lead;
  let h = 0;
  while (h < m && q**(h+1) <= d) h++;
  // Compare thresholds for the digit just reached or the next one ahead.
  const step = h && d === q**h ? h : h+1;
  const threshold = {step,points,line:q**step,curve:points*q**(step-1)};
  return {q,n,depth,measured,lead,unit,stops,h,remaining:m-h,threshold};
}

const mod = (x,m) => (x%m+m)%m;
function inverse(a,m) {
  let r = m, s = mod(a,m), u = 0, v = 1;
  while (s) {
    const q = Math.floor(r/s);
    [r,s,u,v] = [s,r-q*s,v,u-q*v];
  }
  if (r !== 1) throw new RangeError('Expected an invertible coefficient.');
  return mod(u,m);
}

// At (0,−24), ℓ = X/(−48) mod p³ since the next term has degree four.
// At a split prime use the root divisible by p of T²−trace T+p mod p².
// The inert lift is [−p]. All products before reduction are below 2^53.
export function wittReading(p,order) {
  if (!contacts.has(p) || ![1,2].includes(order)) throw new RangeError('Choose a measured prime and jet order one or two.');
  const {depth,points,xOverP} = contacts.get(p);
  const {q,unit} = arithmeticReading(p,depth,1);
  const alpha = q === p ? p*inverse(q+1-points,p) : -p;
  const y = mod((1-alpha)*xOverP*inverse(-48,p*p),p*p);
  const components = [y%p];
  if (order === 2) {
    // Equal ghosts y = w₁ and y = w₁^q + p w₂, before reduction.
    const power = Number(BigInt(y)**BigInt(q)%BigInt(p*p));
    components.push(mod(y-power,p*p)/p);
  }
  return {alpha,y,components,unit,depth};
}

// Translation of the global generator in the elliptic frame on the first
// p-typical jet. Compute in F_p[ε]/(ε²), keeping the two coefficients apart.
export function liftChange(p,t,epsilon) {
  if (!contacts.has(p) || !Number.isInteger(t) || t < 0 || t >= p || typeof epsilon !== 'boolean') {
    throw new RangeError('Choose a contact prime, a residue and an infinitesimal setting.');
  }
  const power = p%3 === 1 ? 1 : p;
  return {power, value:Number(BigInt(t)**BigInt(power)%BigInt(p)),
    tangent:epsilon && power === 1 ? 1 : 0};
}

export function createArithmeticDigits(root) {
  const get = selector => root.querySelector(selector);
  const select = get('#ad-m');
  const slider = get('#ad-limit');
  const buttons = root.querySelectorAll('[data-ad-p]');
  const comparison = get('.ad-witt');
  const orders = comparison.querySelectorAll('[data-ad-order]');
  const shift = get('#ad-shift');
  const epsilon = get('#ad-epsilon');
  let current, order, infinitesimal;
  function renderFibre(enabled) {
    infinitesimal = enabled;
    epsilon.setAttribute('aria-pressed',String(enabled));
    const t = Number(shift.value);
    const label = (v,e) => e ? (v ? v+' + ε' : 'ε') : String(v);
    for (const [p,id] of [[163,'#ad-linear'],[5,'#ad-fifth']]) {
      const {power,value,tangent} = liftChange(p,t,enabled);
      get(id).textContent = (power === 1 ? 't' : 't⁵')+' = '+label(value,tangent);
    }
    get('#ad-motion').textContent = enabled
      ? 'The input is '+label(t,true)+'. The split reading keeps ε. At 5, raising to the fifth power erases ε because ε² = 0 and the mixed terms are multiples of 5.'
      : 'Both readings agree for each shift from 0 to 4. Add ε, a nonzero symbol with ε² = 0, to see whether the readings detect a tiny change.';
  }
  function saveState() {
    if (!location.hash.startsWith('#research')) return;
    const params = new URLSearchParams(current);
    if (comparison.open) {
      params.set('jet',order);
      if (shift.value !== '2') params.set('shift',shift.value);
      if (infinitesimal) params.set('eps','1');
    }
    history.replaceState(history.state,'','#research/arithmetic-digits?'+params);
  }
  function renderJets(k) {
    order = k;
    for (const button of orders) button.setAttribute('aria-pressed', String(+button.dataset.adOrder === k));
    get('.ad-constant').textContent = k === 1 ? '(A, A)' : '(A, A, A)';
    get('.ad-graph').textContent = k === 1 ? '(A, ψA)' : '(A, ψA, ψ²A)';
    get('.ad-second').hidden = k === 1;
    get('.ad-witt tbody').innerHTML = [...contacts.keys()].map(p => {
      const {unit,components,depth} = wittReading(p,k);
      const cells = components.map((w,i) => i+1 === depth ? `<td><strong>${w}</strong></td>` : `<td>${w}</td>`);
      return `<tr><th scope="row">${p}</th><td>${unit}</td>${cells.join('')}</tr>`;
    }).join('');
    get('.ad-verdict').textContent = k === 1
      ? 'At 181 the first component vanishes. Try two steps to see whether the difference survives.'
      : 'At 181 the second component reveals 73. At 163 and 5 the first component already gives a nonzero residue.';
  }
  function render({p,m,d},save = true) {
    const {q,n,depth,measured,lead,unit,stops,h,remaining,threshold} = arithmeticReading(p,m,d);
    if (current?.p !== p) {
      for (const button of buttons) button.setAttribute('aria-pressed', String(+button.dataset.adP === p));
      select.replaceChildren(...depths.map(a => new Option(a+(a === depth ? ' · measured' : ' · trial'),a)));
      get('.ad-step').innerHTML = `<i>T</i>(<i>z</i>) = (<i>z</i><sup>${q}</sup> − <i>z</i>)/${p}`;
    }
    if (current?.p !== p || current.m !== m) {
      select.value = m;
      slider.max = stops.length-1;
      const splitting = q === p ? 'Split' : 'Inert';
      get('.ad-source').innerHTML = splitting+' prime · q = '+q+'. '+(measured
        ? `At level ${n}, the local parameter has depth ${m} and leading digit ${lead}.`
        : `Trial input <i>z</i> = ${p}<sup>${m}</sup>. The measured depth at level ${n} is ${depth}.`);
      get('.ad-unit').textContent = `First unit after ${m} ${m === 1 ? 'step' : 'steps'} · residue ${unit} modulo ${p}`;
      get('.ad-nodes').innerHTML = Array.from({length:m+1}, (_,j) =>
        `<span><b>${m-j}</b>${j ? 'Step '+j : 'Start'}</span>`).join('');
    }
    current = {p,m,d};
    for (const [j,node] of Array.from(get('.ad-nodes').children).entries()) {
      node.classList.toggle('ad-reached',j <= h);
      node.classList.toggle('ad-current',j === h);
    }
    const {step,points,line,curve} = threshold;
    get('.ad-threshold').textContent = 'Minimum degree for step '+step;
    get('.ad-line').textContent = format.format(line);
    get('.ad-curve').textContent = format.format(curve);
    get('.ad-explanation').textContent = 'Our global test uses sections with integral values on the whole local curve. Its first step costs '+points+' because the reduced curve has '+points+' points over the field of size '+q+'. Each later step multiplies both degrees by '+q+'.';
    slider.value = stops.indexOf(d);
    slider.setAttribute('aria-valuetext','Degree '+format.format(d));
    get('output').textContent = format.format(d);
    get('.ad-reading').textContent = remaining
      ? `Depth ${remaining} remains. The next step requires degree ${format.format(q**(h+1))}.`
      : `Depth zero. Degree ${format.format(d)} is the first that separates this input from zero modulo ${p}.`;
    if (save) saveState();
  }
  function restore(query) {
    const params = new URLSearchParams(query);
    const jet = params.get('jet');
    const t = params.get('shift');
    shift.value = /^[0-4]$/.test(t) ? t : '2';
    renderFibre(params.get('eps') === '1');
    render(arithmeticRoute(query),false);
    renderJets(jet === '2' ? 2 : 1);
    comparison.open = jet === '1' || jet === '2';
  }
  shift.addEventListener('change', () => { renderFibre(infinitesimal); saveState(); });
  epsilon.addEventListener('click', () => { renderFibre(!infinitesimal); saveState(); });
  for (const button of orders) button.addEventListener('click',() => {
    renderJets(+button.dataset.adOrder);
    saveState();
  });
  comparison.addEventListener('toggle',() => {
    if (location.hash.split('?')[0] === '#research/arithmetic-digits') saveState();
  });
  for (const button of buttons) button.addEventListener('click', () => render(arithmeticRoute('p='+button.dataset.adP)));
  select.addEventListener('change',() => render(arithmeticRoute('p='+current.p+'&m='+select.value)));
  slider.addEventListener('input',() => render({...current,d:limits(current.p,current.m)[slider.valueAsNumber]}));
  restore();
  return restore;
}

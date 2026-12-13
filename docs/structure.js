(() => {
  const $ = id => document.getElementById(id);
  const {groups, calculate, mark} = structureModel;
  let group = 'surface', p = 5, shifts = 1, mode = 'transfer', row = 0;
  const superscript = n => String(n).split('').map(x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]).join('');
  const sub = i => '₀₁₂₃₄₅₆₇₈₉'[i];
  function expression(terms, polynomial = false) {
    const parts = [];
    terms.forEach((n, i) => {
      if (!n) return;
      const variable = polynomial ? (i ? 'T' + (i === 1 ? '' : superscript(i)) : '') : 'P' + sub(i);
      const coefficient = Math.abs(n) === 1 && variable ? '' : Math.abs(n);
      parts.push([n < 0, coefficient + variable]);
    });
    if (polynomial) parts.reverse();
    return parts.map(([neg, text], j) => (neg ? (j ? ' − ' : '−') : (j ? ' + ' : '')) + text).join('') || '0';
  }

  // Each path is a weighted term in a generic ghost row. The radial offsets
  // and graduated rings are drawing coordinates only.
  function diagram(matrix) {
    const figure = $('diagram');
    const narrow = figure.clientWidth < 490;
    const w = narrow ? 470 : 730;
    const cx = w/2, cy = 179, start = 59, stop = w-59;
    const incoming = matrix[0].length, outgoing = matrix.length;
    const aqua = '#84ead7', gold = '#ffce89';
    const y = (i, count) => cy + (i - (count-1)/2)*Math.min(85, 248/Math.max(1, count-1));
    const path = (d, stroke, opacity, width) =>
      `<path d="${d}" stroke="${stroke}" opacity="${opacity}" stroke-width="${width}" fill="none"/>`;
    const ring = (x, rx, ry, color, opacity, dash='') =>
      `<ellipse cx="${x}" cy="${cy}" rx="${rx}" ry="${ry}" stroke="${color}" opacity="${opacity}" stroke-dasharray="${dash}" fill="none"/>`;
    figure.setAttribute('viewBox', `0 0 ${w} 338`);
    let svg = `<defs><radialGradient id="halo"><stop stop-color="${gold}" stop-opacity=".32"/><stop offset="1" stop-color="${gold}" stop-opacity="0"/></radialGradient></defs>`;
    svg += path(`M${start} ${cy}H${stop}`, aqua, .18, 1);
    for (let i=0;i<3;i++) {
      const scale = i === 1 ? 1 : .84;
      const x = cx + (i-1)*(w-118)*.24;
      svg += ring(x, 32*scale, 130*scale, aqua, .2);
      svg += ring(x, 34*scale, 136*scale, aqua, .48, '1 5');
    }
    for (let i=0;i<60;i++) {
      const t = i*Math.PI/30;
      const tick = i%5 ? 4 : 11;
      svg += path(`M${cx+35*Math.cos(t)} ${cy+138*Math.sin(t)}l${tick*.46*Math.cos(t)} ${tick*Math.sin(t)}`,aqua,.4,1);
    }
    // Draw the selected row last so its terms can be followed through crossings.
    const order = matrix.map((_, i)=>i).filter(i=>i!==row).concat(row);
    for (const i of order) matrix[i].forEach((n,j) => {
      if (!n) return;
      const active = i === row;
      const y0 = y(j,incoming), y1 = y(i,outgoing);
      const phase = 2*Math.PI*(j/incoming + i*.06);
      const twist = (stop-start)*.065;
      const band = active ? 8 : 4;
      for (let k=-band;k<=band;k++) {
        const angle = phase + k*.055;
        const a = 116*Math.sin(angle), b = 111*Math.sin(angle+2.2);
        const d = `M${start} ${y0} C${cx-twist} ${cy+a} ${cx+twist} ${cy+b} ${stop} ${y1}`;
        svg += path(d,active ? gold : aqua, k ? (active ? .15 : .09) : (active ? .99 : .62), k ? .8 : 1.8);
      }
    });
    for (const side of [0,1]) {
      const x = side ? stop : start;
      const count = side ? outgoing : incoming;
      const name = side ? (mode === 'quotient' ? 'U' : 'Q') : 'P';
      svg += `<text class="edge" x="${x}" y="21" text-anchor="middle" fill="#afc9c9">${side ? 'OUTPUT' : 'INPUT'}</text>`;
      for (let i=0;i<count;i++) {
        const ypos = y(i,count);
        const active = side ? i===row : !!matrix[row][i];
        const color = active ? gold : aqua;
        if (active) svg += `<circle cx="${x}" cy="${ypos}" r="22" fill="url(#halo)"/>`;
        svg += `<circle cx="${x}" cy="${ypos}" r="8" fill="#0e272e" stroke="${color}"/><circle cx="${x}" cy="${ypos}" r="3.8" fill="${color}"/>
          <text x="${x+(side ? 18 : -18)}" y="${ypos+5}" fill="${color}" text-anchor="${side?'start':'end'}">${name}${sub(i)}</text>`;
      }
    }
    figure.innerHTML = svg;
    figure.setAttribute('aria-label', `${incoming} input ghosts, ${outgoing} output ghosts. ${$('formula').textContent}`);
  }

  function select(container, key, value) {
    for (const el of $(container).querySelectorAll('button'))
      el.setAttribute('aria-pressed', String(el.dataset[key] === String(value)));
  }

  function render() {
    const m = calculate(group, p, shifts);
    const {d, c, content, minimum} = m;
    const matrix = m[mode];
    const transfer = mode === 'transfer';
    const name = transfer ? 'Q' : 'U';
    $('tag').textContent = m.equation;
    $('subject').textContent = m.label + '  /  p = ' + p;
    $('headline').textContent = d === 1 ? 'One ghost suffices.' : (d === 2 ? 'Two' : 'Four') + ' ghosts needed.';
    const list = shifts === 1 ? 'the first output' : `the first ${shifts} outputs`;
    $('caption').textContent = transfer
      ? `Drop ${list}. ${d === 1 ? 'The remaining coordinate is the input' : 'The remaining ' + (d === 2 ? 'two' : 'four') + ' coordinates are the inputs'} multiplied by ${minimum}. This is the smallest possible positive multiplier.`
      : `Apply the recurrence to any ${d+shifts} ghosts. The ${shifts === 1 ? 'result vanishes' : 'results all vanish'} on transferred inputs. The quotient retains ${shifts === 1 ? 'one output' : shifts + ' outputs'}.`;
    $('minimum').textContent = minimum;
    $('factor').textContent = content;
    $('cost').textContent = minimum / content;
    const power = exp => exp === 0 ? '1' : (exp === 1 ? p : p + superscript(exp));
    $('analysis').textContent = transfer
      ? (content === 1 ? 'The quotient derivative has a unit coefficient. The minimum already counts the prime once per shift.' :
          `The quotient survives even though its derivative vanishes modulo ${p}. The common factor ${content} accounts for the extra power in the minimum.`)
      : `The finite factor of the vertical kernel has ${power(m.pointExponent)} geometric ${m.pointExponent ? 'points' : 'point'}, with length ${power(m.lengthExponent)} at each point.`;
    $('poly').textContent = expression(c, true);
    $('formula').textContent = name + sub(row) + ' = ' + expression(matrix[row]);
    $('shifts').value = shifts;
    $('less').disabled = shifts === 1;
    $('more').disabled = shifts === 3;
    if ($('rows').childElementCount !== matrix.length) {
      $('rows').innerHTML = matrix.map((_, i)=>`<button data-row="${i}" aria-label="Trace output ${i}">${i}</button>`).join('');
    }
    select('rows','row',row);
    select('groups','group',group);
    select('mode','mode',mode);
    diagram(matrix);
  }

  function setGroup(key) {
    group = key;
    const primes = Object.keys(groups[key].polynomials).map(Number);
    if (!primes.includes(p)) p = primes[0];
    $('prime').replaceChildren(...primes.map(q=>new Option(q, q, false, p===q)));
    row = 0;
    render();
  }
  $('groups').onclick = e => { if (e.target.dataset.group) setGroup(e.target.dataset.group); };
  $('mode').onclick = e => { if (e.target.dataset.mode) { mode=e.target.dataset.mode; row=0; render(); } };
  $('prime').onchange = e => { p=Number(e.target.value); row=0; render(); };
  $('less').onclick = () => { shifts--; row=0; render(); };
  $('more').onclick = () => { shifts++; row=0; render(); };
  $('rows').onclick = e => { if (e.target.dataset.row) {row=Number(e.target.dataset.row); render();} };
  let example = 'surface';
  function showCorner(open) {
    const primes = example === 'surface' ? [5, 11] : [5, example === 'curve' ? 7 : 31];
    const [x, y] = primes.map(prime => calculate(example, prime, 1));
    const left = x.g * (x.d+1), right = y.g * (y.d+1);
    const pair = left * (y.d+1);
    const rank = left * right / pair;
    const block = (n, label) => '<b>Rank ' + n + '</b><small>' + label + '</small>';
    $('pair').innerHTML = block(pair, 'Both directions');
    $('left').innerHTML = block(left, open ? 'Prime ' + primes[0] : 'First direction');
    $('right').innerHTML = block(right, open ? 'Prime ' + primes[1] : 'Second direction');
    $('missing').innerHTML = open ? block(rank, 'Common output') : '<b>?</b><small>Missing output</small>';
    $('missing').parentElement.classList.toggle('solved', open);
    $('calculation').hidden = !open;
    $('calculation').textContent = 'Identify the two images of each input and discard torsion. In this model the output rank is ' +
      left + ' × ' + right + ' ÷ ' + pair + ' = ' + rank + '. The quotients by the two endpoint images have exponents ' +
      x.minimum + ' and ' + y.minimum + '. Their prime factors identify ' + primes[0] + ' and ' + primes[1] + '.';
    $('recover').setAttribute('aria-expanded', String(open));
    $('recover').textContent = open ? 'Hide the calculation' : 'Reveal the calculation';
    select('sample', 'sample', example);
  }
  $('recover').onclick = () => showCorner($('calculation').hidden);
  $('sample').onclick = e => {
    if (e.target.dataset.sample) {
      example = e.target.dataset.sample;
      showCorner(!$('calculation').hidden);
    }
  };
  showCorner(false);
  function showMark() {
    const both = $('extra').checked;
    const primary = $('primary').checked;
    const digits = mark(both, $('precision').checked ? 2 : 1, primary);
    const visible = digits.flat().some(Boolean);
    $('visibility').textContent = primary ? 'Hidden at every precision' : visible ? (both ? 'Visible again' : 'Visible at 5') : 'Hidden at this precision';
    $('digits').innerHTML = digits.map((digit,i) => `<output class="${digit.some(Boolean)?'':'zero'}">5${superscript(i)} · (${digit.join(', ')})</output>`).join('');
    $('reason').textContent = primary ? 'The local point has order 4 at 5. The quotient multiplies it by −24, so every digit vanishes. Higher precision cannot recover this mark. Its original reduction still distinguishes it from the identity.' : (both ? 'The factor −30 shifts the first nonzero digit up one place.' : 'The first digit is already nonzero.') + ' Triples give the coefficients of 1, α and α² in the divided logarithm, with α = ∛2.';
  }
  $('primary').onchange = $('extra').onchange = $('precision').onchange = showMark;
  setGroup(group);
  showMark();
  window.addEventListener('resize', () => diagram(calculate(group, p, shifts)[mode]));
})();

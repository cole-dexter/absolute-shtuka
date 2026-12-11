// Legendre-family experiments. Only changing the fiber or transported cycle
// rebuilds the 3D mesh. A constant quadratic twist is invisible over C.
import {periodRatio, transport} from './legendre.js';
import {buildPeriodGeometry} from './period-geometry.js?v=callouts-1';
import {degreeThreeParameters, quotientFiber, transportKernel} from './isogeny.js';
import {frobeniusProbe, unitRootComparison} from './frobenius.js';
import {candidatesAfterPrimes} from './descent.js';
import {triples} from './models.js?v=accuracy-1';

const $ = id => document.getElementById(id);
const symbols = {zero:'0', one:'1', infinity:'∞'};
const initialCycle = [0,1];
const kernels = [[1,0], [0,1], [1,1], [1,2]];
function kernelName([u,v]) {
  if (u === 0) return 'B';
  return ['A','A+B','A−B'][v];
}
const rationalExample = degreeThreeParameters(-5n);
const maxWinding = 24;

export function createComparison(repaint) {
  let word = [];
  let tripleIndex = 0;
  let sourceRatio = 1;
  const quotientDegree = 3;

  function displayedFiber(v = cycle()) {
    return quotientFiber(sourceRatio, quotientDegree, $('quotient-kernel').value, v);
  }

  function cycle(path = word) { return transport(initialCycle, path); }
  function refreshPath() {
    const v = cycle();
    const a = transport([1,0], word);
    const b = transport([0,1], word);
    $('loop-path').textContent = word.length ? word.map(key=>symbols[key]).join(' → ') : 'Starting fiber';
    const target = displayedFiber(v);
    const quotient = target.kernel !== 'original';
    const [numerator,,denominator] = triples[tripleIndex];
    const periodText = 'λ = '+numerator+'/'+denominator+' · source τ ≈ '+sourceRatio.toFixed(5)+'i';
    $('period-value').textContent = periodText+(quotient?' · target τ′ ≈ '+target.ratio.toFixed(5)+'i':'');
    $('basis-a').textContent = quotient?'A′':'A';
    $('basis-b').textContent = quotient?'B′':'B';
    $('cycle-legend').textContent = quotient?'Image cycle ×'+target.multiplicity:'Transported cycle';
    $('class-label').textContent = quotient?'Image class (A′, B′)':'Gold cycle (A, B)';
    $('class-value').textContent = '(' + target.cycle.join(', ') + ')';
    const kernelMap = target.kernel==='real'?'A maps to 3A′ and B maps to B′.':'A maps to A′ and B maps to 3B′.';
    $('isogeny-detail').textContent = quotient
      ? 'Degree 3. '+kernelMap+' Source ('+v.join(', ')+') maps to '+target.multiplicity+' × ('+target.primitive.join(', ')+'). Gold traces the primitive image once.'
      : 'A degree-three quotient identifies points in groups of three. The selector offers two of the four possible groups of shifts, one along A and one along B.';
    if (target.kernel==='imaginary' && BigInt(numerator)*rationalExample.source[1] === BigInt(denominator)*rationalExample.source[0]) {
      $('isogeny-detail').textContent += ' The exact target is λ′ = '+rationalExample.target.join('/')+'. The two nonzero kernel points share z = '+rationalExample.kernelX.join('/')+' and have conjugate coordinates over ℚ(√−6). Their subgroup defines the quotient over ℚ.';
    }
    $('matrix-value').textContent = '[ '+a[0]+'   '+b[0]+' ]\n[ '+a[1]+'   '+b[1]+' ]';
    const matrix = [[a[0],b[0]],[a[1],b[1]]];
    const kernelList = $('kernel-permutation');
    kernelList.replaceChildren();
    for (const kernel of kernels) {
      const image = transportKernel(kernel, matrix, quotientDegree);
      const entry = document.createElement('span');
      entry.textContent = kernelName(kernel)+' → '+kernelName(image);
      kernelList.append(entry);
    }
    $('loop-back').disabled = !word.length;
    $('loop-clear').disabled = !word.length;
    let limited = false;
    for (const button of document.querySelectorAll('[data-loop]')) {
      const next = cycle([...word,button.dataset.loop]);
      button.disabled = word.length >= 14 || next.some(n=>Math.abs(n)>maxWinding);
      limited ||= button.disabled;
    }
    $('winding-limit').hidden = !limited;
  }

  function refreshDescent() {
    const box = $('descent');
    box.hidden = tripleIndex !== 0;
    if (box.hidden) return;
    const selected = Array.from(box.querySelectorAll('input:checked'),input=>Number(input.value));
    const survivors = candidatesAfterPrimes(selected, Number($('curve-twist').value));
    $('descent-count').textContent = survivors.length+' of 16';
    $('survivors').textContent = 'd ∈ { '+survivors.join(', ')+' }';
  }

  function refreshProbe() {
    const [a,,c] = triples[tripleIndex];
    const p = Number($('probe-prime').value);
    const d = Number($('curve-twist').value);
    const sample = frobeniusProbe(a,c,p,d);
    if (!sample.good) {
      for (const id of ['point-count','frob-trace','frob-polynomial']) $(id).textContent = '—';
      $('fiber-detail').textContent = sample.reason;
      $('unit-roots').hidden = true;
      $('unit-explanation').textContent = 'This calculation needs a smooth elliptic fiber in odd characteristic. Choose a prime of good reduction to compare a period with its point count.';
      refreshDescent();
      return;
    }
    $('point-count').textContent = sample.points;
    $('frob-trace').textContent = sample.trace;
    $('frob-polynomial').textContent = 'T² '+(sample.trace===0?'':(sample.trace>0?'− ':'+ ')+Math.abs(sample.trace)+'T ')+'+ '+p;
    $('fiber-detail').textContent = 'λ ≡ '+sample.lambda+' mod '+p+' · '+(sample.ordinary?'ordinary':'supersingular')+' reduction. The trace is '+p+' + 1 − '+sample.points+' = '+sample.trace+'.';
    const roots = unitRootComparison(sample);
    $('unit-roots').hidden = !roots;
    $('unit-explanation').textContent = roots
      ? 'One calculation uses a p-adic period of the source curve. The other uses its point count. Their residues give the unit root of the Frobenius polynomial to two base-'+p+' digits.'
      : 'At this prime both roots have positive p-adic valuation. The point count still gives the polynomial above. A comparison of unit roots is available at an ordinary prime.';
    if (roots) {
      $('period-root').textContent = roots.periodRoot+' mod '+roots.modulus;
      $('count-root').textContent = roots.henselRoot+' mod '+roots.modulus;
      $('period-terms').textContent = 'Lift of λ = '+roots.teichmuller+'; signed period quotient = '+(roots.sign<0?'−':'')+roots.numerator+'/'+roots.denominator+' in ℤ/'+roots.modulus+'ℤ.';
    }
    refreshDescent();
  }
  for (const button of document.querySelectorAll('[data-loop]')) {
    button.onclick = ()=>{word.push(button.dataset.loop);refreshPath();repaint();};
  }
  $('loop-back').onclick = ()=>{word.pop();refreshPath();repaint();};
  $('loop-clear').onclick = ()=>{word=[];refreshPath();repaint();};
  $('quotient-kernel').onchange = ()=>{refreshPath();repaint();};
  $('probe-prime').onchange = refreshProbe;
  $('curve-twist').onchange = refreshProbe;
  $('descent').addEventListener('change',refreshDescent);
  return {
    setTriple(i) {
      tripleIndex = i;
      const [a,,c] = triples[i];
      sourceRatio = periodRatio(a/c);
      refreshPath();
      refreshProbe();
    },
    geometry() {
      const target = displayedFiber();
      return buildPeriodGeometry({tau:target.ratio,cycle:target.primitive,showTrace:true});
    }
  };
}

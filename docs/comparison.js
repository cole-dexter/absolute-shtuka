// Legendre-family experiments. Only changing the fiber or transported cycle
// rebuilds the 3D mesh. A constant quadratic twist is invisible over C.
import {periodRatio, transport} from './legendre.js';
import {buildPeriodGeometry} from './period-geometry.js';
import {frobeniusProbe, unitRootComparison} from './frobenius.js';
import {candidatesAfterPrimes} from './descent.js';
import {triples} from './models.js?v=legendre-1';

const $ = id => document.getElementById(id);
const symbols = {zero:'0', one:'1', infinity:'∞'};
const initialCycle = [0,1];
const maxWinding = 24;

export function createComparison(repaint) {
  let word = [];
  let tripleIndex = 0;

  function cycle(path = word) { return transport(initialCycle, path); }
  function refreshPath() {
    const v = cycle();
    const a = transport([1,0], word);
    const b = transport([0,1], word);
    $('loop-path').textContent = word.length ? word.map(key=>symbols[key]).join(' → ') : 'Starting fiber';
    $('class-value').textContent = '(' + v.join(', ') + ')';
    $('matrix-value').textContent = '[ '+a[0]+'   '+b[0]+' ]\n[ '+a[1]+'   '+b[1]+' ]';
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
    $('point-count').textContent = sample.points;
    $('frob-trace').textContent = sample.trace;
    $('frob-polynomial').textContent = 'T² '+(sample.trace===0?'':(sample.trace>0?'− ':'+ ')+Math.abs(sample.trace)+'T ')+'+ '+p;
    $('fiber-detail').textContent = 'λ ≡ '+sample.lambda+' mod '+p+' · '+(sample.ordinary?'ordinary':'supersingular')+' reduction';
    const roots = unitRootComparison(sample);
    $('unit-roots').hidden = !roots;
    $('unit-explanation').textContent = roots
      ? 'The hypergeometric period ratio and the lift of the point-count polynomial compute the same p-adic unit eigenvalue independently.'
      : 'Both Frobenius slopes are positive at this supersingular fiber. The point-count polynomial still exists, and there is no unit root to compare.';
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
  $('probe-prime').onchange = refreshProbe;
  $('curve-twist').onchange = refreshProbe;
  $('descent').addEventListener('change',refreshDescent);
  return {
    setTriple(i) {
      tripleIndex = i;
      const [a,,c] = triples[i];
      $('period-value').textContent = 'λ = '+a+'/'+c+'   ·   τ ≈ '+periodRatio(a/c).toFixed(5)+'i';
      refreshPath();
      refreshProbe();
    },
    geometry() {
      const [a,,c] = triples[tripleIndex];
      return buildPeriodGeometry({tau:periodRatio(a/c),cycle:cycle(),showTrace:true});
    }
  };
}

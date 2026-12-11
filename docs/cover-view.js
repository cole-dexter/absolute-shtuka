import {branches, compareBranch, weights} from './degree-three.js';
import {createCoverGeometry} from './cover-geometry.js';

const point = ({a,c}) => a+'/'+c;
const fraction = ({n,d}) => d===1 ? String(n) : n+'/'+d;
const byId = id => document.getElementById(id);

export function createCoverView(repaint, save) {
  const branch = byId('cover-branch');
  const rule = byId('cover-rule');
  const phase = byId('cover-turn');
  const controls = byId('cover-controls');
  let draw, current;
  for (const t of branches) {
    const {source,target} = compareBranch(t);
    branch.add(new Option('t = −'+(-t)+'  ·  '+point(source)+' → '+point(target),String(t)));
  }

  function compare() {
    const t = Number(branch.value);
    const pair = compareBranch(t,rule.value);
    const {source,target,ticks,area,pullback} = pair;
    if (current !== t) {
      draw = createCoverGeometry(pair);
      current = t;
      repaint();
    }
    byId('cover-support').textContent = source.primes.join(' × ')+' = '+source.radical;
    byId('cover-left').textContent = point(source);
    byId('cover-right').textContent = point(target);
    byId('cover-ticks').textContent = fraction(ticks);
    byId('cover-area').textContent = fraction(area);
    byId('cover-note').textContent = {
      once:'The ratios agree. Both curves have the same contact primes. Try counting each prime twice.',
      twice:'The extra factors cancel, so the ratios still agree. This rule fails the second test when the field changes.',
      none:'The ratios still agree. This comparison alone cannot tell us whether to count any primes.',
      depth:'The contact depths change across this map. The tangent ratio now differs from the area ratio.'
    }[rule.value];
    byId('cover-proof').textContent =
      'The two divisors for this rule are '+pair.left+' and '+pair.right+
      '. The derivative gives a tick ratio of '+fraction(ticks)+'. The integral differential pulls back by a factor of '+pullback+
      ', so the squared norm ratio is '+pullback+'² / 3 = '+fraction(area)+'.';
    byId('cover-local').textContent = {
      once:'When a contact depth doubles in a tame quadratic extension, counting once loses one lattice layer. This meets the trace bound of one.',
      twice:'In a tame quadratic extension the depth doubles. Counting twice loses 2 × 2 − 2 = 2 layers, exceeding the trace bound of one.',
      none:'Ignoring primes gives zero loss under extension. This violates the assumption that each contact has a positive weight.',
      depth:'Doubling a depth k also doubles its weight, so the loss is 2k − 2k = 0. This passes the local test but the ratios above disagree.'
    }[rule.value];
    byId('cover-periods').textContent = 'With real period 1, the imaginary period changes from '+
      source.ratio.toFixed(5)+'i to '+target.ratio.toFixed(5)+'i.';
  }

  function move() {
    const angle = Number(phase.value);
    byId('cover-position').textContent = angle+'°';
    phase.setAttribute('aria-valuetext',angle+' degrees on the target, '+(angle/3)+' degrees on the source');
    repaint();
  }

  for (const field of [branch,rule]) field.addEventListener('change',()=>{ compare(); save(); });
  phase.addEventListener('input',move);
  phase.addEventListener('change',save);

  return {
    show(visible) {
      controls.hidden = !visible;
      byId('cover-key').hidden = !visible;
      if (!visible) return;
      compare();
      move();
    },
    restore(query) {
      const params = new URLSearchParams(query);
      const t = Number(params.get('t'));
      branch.value = String(branches.includes(t) ? t : branches[0]);
      rule.value = weights.includes(params.get('rule')) ? params.get('rule') : weights[0];
      phase.value = String(Number(params.get('turn')) || 0);
    },
    hash() {
      const params = new URLSearchParams();
      if (Number(branch.value)!==branches[0]) params.set('t',branch.value);
      if (rule.value!==weights[0]) params.set('rule',rule.value);
      if (Number(phase.value)) params.set('turn',phase.value);
      return '#correspondence'+(params.size ? '?'+params : '');
    },
    geometry:()=>draw(Number(phase.value)/360)
  };
}

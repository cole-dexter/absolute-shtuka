// Each ruler uses the primitive tangent unit at its marked parameter point.
// Coordinates on that line and windings of a cycle on the torus are independent.
import {createHodgeTilt, legendreRulers} from './hodge-tilt.js?v=accuracy-1';

const [source, target] = legendreRulers;

export function createTangentRulers(host) {
  host.classList.add('tangent-rulers');
  host.setAttribute('role','group');
  host.setAttribute('aria-label','Chosen parameter tangents at 3 and differentials on the curves');
  host.innerHTML = `
    <div class="tr-head">
      <strong>Tangent rulers · p = 3</strong>
      <div class="tr-buttons">
        <button type="button" data-reverse aria-label="Reverse the tangent comparison">Reverse</button>
        <button type="button" data-map>Map one unit</button>
      </div>
    </div>
    <div class="tr-graph" aria-hidden="true">
      <div class="tr-endpoints"><span data-from></span><span data-to></span></div>
      <div class="tr-chart">
        <div class="tr-scale"><i>0</i><i>1</i><i>2</i><i>3</i></div>
        <div class="tr-track tr-upper"></div><div class="tr-track tr-lower"></div>
        <i class="tr-hit tr-source"></i><i class="tr-hit tr-target"></i>
        <i class="tr-particle"></i>
      </div>
    </div>
    <output class="tr-reading" aria-live="polite"></output>
    <details class="tr-calculation">
      <summary>Check the arithmetic</summary>
      <p>Write x = a/c in lowest terms and put b = c − a. This ruler uses ab/[c · rad(abc)] as one unit of tangent change in x. The radical multiplies each distinct prime once, giving 2 × 3 × 5 = 30 at both ends. The derivative compares the two parameters on the branch through t = −5.</p>
      <p data-equation></p>
    </details>
    <details class="hodge-tilt"></details>`;
  const el = selector => host.querySelector(selector);
  const hodgeTilt = el('.hodge-tilt');
  createHodgeTilt(hodgeTilt);
  const particle = el('.tr-particle');
  const reading = el('.tr-reading');
  let reverse = false, animation = null;

  function cancel() {
    animation?.cancel();
    animation = null;
    particle.hidden = true;
  }

  function show(backward = false) {
    cancel();
    reverse = backward;
    const [a,b] = reverse ? [target,source] : [source,target];
    el('[data-from]').textContent = a.point;
    el('[data-to]').textContent = b.point;
    // Both rulers span three of their own units. One third of one unit is
    // therefore one ninth of the width of the destination ruler.
    host.style.setProperty('--tr-destination',reverse ? '11.111111%' : '100%');
    reading.textContent = `1 unit at ${a.point} → ${reverse ? '⅓ unit' : '3 units'} at ${b.point}.`;
    el('[data-equation]').textContent = reverse
      ? `Inverting the parameter derivative gives (25/108) × ${a.unit} = (1/3) × ${b.unit}. This requires dividing by 3 on the rational tangent line. The dual isogeny acts on the elliptic curves themselves.`
      : `The forward derivative is 108/25. Applied to one source unit, (108/25) × ${a.unit} = 3 × ${b.unit}.`;
    host.hidden = false;
  }

  async function run({signal, reducedMotion, onReading} = {}) {
    cancel();
    if (host.hidden || signal?.aborted) return '';
    const text = reading.textContent;
    onReading?.(text);
    if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !particle.animate) return text;
    particle.hidden = false;
    const movement = particle.animate([
      {left:'33.333333%', top:'var(--tr-start)', offset:0},
      {left:'33.333333%', top:'var(--tr-start)', offset:.15},
      {left:'var(--tr-destination)', top:'var(--tr-end)', offset:.85},
      {left:'var(--tr-destination)', top:'var(--tr-end)', offset:1}
    ], {duration:1100, easing:'ease-in-out'});
    animation = movement;
    const abort = () => movement.cancel();
    signal?.addEventListener('abort',abort,{once:true});
    try {
      await movement.finished;
      return text;
    } catch (error) {
      if (error.name === 'AbortError') return '';
      throw error;
    } finally {
      signal?.removeEventListener('abort',abort);
      if (animation === movement) cancel();
    }
  }

  el('[data-map]').onclick = () => run();
  el('[data-reverse]').onclick = () => { show(!reverse); run(); };
  function setHodgeOpen(open) { hodgeTilt.open = open; }
  function hodgeOpen() { return hodgeTilt.open; }
  function hide() { cancel(); setHodgeOpen(false); host.hidden = true; }
  hide();
  return {show, run, hide, cancel, setHodgeOpen, hodgeOpen};
}

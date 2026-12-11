import test from 'node:test';
import assert from 'node:assert/strict';
import {createTourActions} from '../docs/tour-actions.js';
import {tourStops} from '../docs/tour-stops.js';

function cueScene(t) {
  const nodes = new Map();
  function field(id) {
    if (!nodes.has(id)) nodes.set(id, Object.assign(new EventTarget(), {value:'', textContent:''}));
    return nodes.get(id);
  }
  const twist=field('twist'), angle=field('unified-angle'), links=field('unified-conjecture');
  Object.assign(twist, {min:'0', step:'2', value:'100'});
  Object.assign(angle, {min:'0', step:'1', value:'0'});
  twist.addEventListener('input', () => { field('twistval').textContent = twist.value+'%'; });
  field('unified-reset').click = () => {angle.value='0';links.checked=true;};

  const frames = new Set(), timers = new Set();
  const globals = {
    document:{getElementById:field,querySelector:field},
    requestAnimationFrame:fn => { frames.add(fn); return fn; },
    cancelAnimationFrame:fn => frames.delete(fn),
    setTimeout:fn => { timers.add(fn); return fn; },
    clearTimeout:fn => timers.delete(fn)
  };
  for (const [key, value] of Object.entries(globals)) {
    const previous=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true});
    t.after(() => previous ? Object.defineProperty(globalThis,key,previous) : delete globalThis[key]);
  }
  function frame(at) {
    const pending=[...frames];
    frames.clear();
    pending.forEach(fn=>fn(at));
  }
  async function endPause() {
    assert.equal(timers.size, 1);
    [...timers][0]();
    await Promise.resolve();
  }
  return {actions:createTourActions({}), field, angle, twist, links, frame, endPause, frames};
}

test('weave cue samples elapsed time, follows slider steps, and skips missed frames', async t => {
  const s=cueScene(t), values=[];
  s.twist.addEventListener('input',()=>values.push(Number(s.twist.value)));
  const finished=s.actions.run({action:'weave'});
  for(let ms=0;ms<=700;ms+=5) s.frame(ms);
  assert.ok(Math.abs(Number(s.twist.value)-60)<=4);
  assert.ok(values.length>8 && values.length<=17);
  assert.ok(values.every((v,i)=>v%2===0 && (i===0 || values[i-1]>v)));
  const count=values.length;
  s.frame(3200);
  assert.match(await finished,/Visual twist 20%/);
  assert.equal(values.length,count+1);
  assert.equal(s.frames.size,0);
});

test('interrupting a 4D turn leaves the current angle in the manual controls', async t => {
  const s=cueScene(t);
  const stop=new AbortController();
  const finished=s.actions.run({action:'unified'}, {signal:stop.signal});
  await s.endPause();
  s.frame(100);
  s.frame(850);
  assert.equal(s.angle.value,'30');
  stop.abort();
  s.frame(1900);
  assert.equal(await finished,undefined);
  assert.equal(s.frames.size,0);
  assert.equal(s.angle.value,'30');
  assert.equal(s.links.checked,false);
  // Replay with reduced motion still reaches the ordinary mathematical endpoint.
  assert.match(await s.actions.run({action:'unified'}, {reducedMotion:true}), /60°/);
  assert.equal(s.links.checked,true);
  assert.equal(s.frames.size,0);
});

test('the differential stops use the selected degree-three quotient and operate the manual controls', async t => {
  const s = cueScene(t);
  s.field('loop-clear').click = () => {};
  const tangent = s.field('.hodge-tilt input');
  Object.assign(tangent, {min:'-4',max:'4',step:'1',value:'4'});
  const units = s.field('.isogeny-comparison select');
  units.value = 'legendre';
  const changes = [];
  tangent.addEventListener('input', () => changes.push(tangent.value));
  units.addEventListener('change', () => changes.push(units.value));

  const hodge = tourStops.find(stop => stop.route === '#comparison/hodge');
  const norms = tourStops.find(stop => stop.route === '#comparison/norms');
  const abort = new AbortController();
  const running = s.actions.run(hodge, {signal:abort.signal});
  s.frame(0);
  s.frame(800);
  assert.equal(tangent.value, '2');
  abort.abort();
  assert.equal(await running, undefined);
  assert.equal(tangent.value, '2');
  assert.equal(s.frames.size, 0);

  changes.length = 0;
  assert.equal(await s.actions.run(hodge, {reducedMotion:true}), hodge.result);
  assert.deepEqual(changes, ['0','4']);
  assert.equal(s.field('quotient-kernel').value, 'imaginary');
  changes.length = 0;
  assert.equal(await s.actions.run(norms, {reducedMotion:true}), norms.result);
  assert.deepEqual(changes, ['minimal','legendre']);
  assert.equal(s.field('quotient-kernel').value, 'imaginary');
});

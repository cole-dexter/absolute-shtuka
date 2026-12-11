import test from 'node:test';
import assert from 'node:assert/strict';
import {tourStops} from '../docs/tour-stops.js';
import {annotationFor} from '../docs/tour-callouts.js';
import {createTourActions} from '../docs/tour-actions.js';

test('every stop opens with one concrete target and an explanation', () => {
  for (const {action} of tourStops) {
    const note=annotationFor(action);
    assert.ok(note, action);
    assert.notEqual(Boolean(note.target), Boolean(note.selector), action);
    assert.ok(note.title.length > 0 && note.text.length > 0, action);
  }
  assert.equal(annotationFor('whole-tour'), null);
  assert.equal(annotationFor('shell','outside'), null);
});

function cueFixture(t) {
  const nodes=new Map(), selected=[], timers=new Set();
  function node(key) {
    if (!nodes.has(key)) nodes.set(key, Object.assign(new EventTarget(), {
      value:'0', textContent:key==='detail' ? 'The local term is log 5.' : '',
      click(){}, querySelectorAll:()=>[{textContent:'5'}]
    }));
    return nodes.get(key);
  }
  const replacements={
    document:{querySelector:node,getElementById:node},
    setTimeout:fn=>{timers.add(fn);return fn;},
    clearTimeout:fn=>timers.delete(fn)
  };
  for (const [name,value] of Object.entries(replacements)) {
    const previous=Object.getOwnPropertyDescriptor(globalThis,name);
    Object.defineProperty(globalThis,name,{value,configurable:true});
    t.after(()=>previous?Object.defineProperty(globalThis,name,previous):delete globalThis[name]);
  }
  async function nextBeat() {
    assert.equal(timers.size,1);
    [...timers][0]();
    await Promise.resolve();
  }
  return {actions:createTourActions({selectSite:i=>selected.push(i)}), nextBeat, selected, timers};
}

test('the shell cue follows a single leader and preserves static reading beats under reduced motion', async t => {
  const {actions, nextBeat, selected}=cueFixture(t);
  const targets=[];
  const done=actions.run({action:'shell'}, {
    reducedMotion:true, onAnnotation:phase=>targets.push(annotationFor('shell',phase).target)
  });
  assert.deepEqual(targets,['shellWeave']);
  await nextBeat();
  assert.deepEqual(targets,['shellWeave','shellThread']);
  await nextBeat();
  assert.match(await done,/ring A/);
  assert.deepEqual(selected,[0]);
  assert.deepEqual(targets,['shellWeave','shellThread','shellRing']);
});

test('stopping mid-cue holds the annotation; replay starts at the first feature', async t => {
  const {actions, nextBeat, timers}=cueFixture(t);
  const stop=new AbortController(), phases=[];
  const first=actions.run({action:'shell'},{signal:stop.signal,onAnnotation:p=>phases.push(p)});
  await nextBeat();
  stop.abort();
  await first;
  assert.equal(timers.size,0);
  assert.deepEqual(phases,['start','thread']);
  const replay=actions.run({action:'shell'},{onAnnotation:p=>phases.push(p)});
  assert.deepEqual(phases,['start','thread','start']);
  actions.cancel();
  await replay;
  assert.equal(timers.size,0);
});

test('Vojta first marks the three fine hoops, then the single counted collar', async t => {
  const {actions,nextBeat}=cueFixture(t);
  const targets=[];
  const done=actions.run({action:'truncate'},{onAnnotation:p=>targets.push(annotationFor('truncate',p).target)});
  assert.deepEqual(targets,['prime5Depth']);
  await nextBeat();
  await done;
  assert.deepEqual(targets,['prime5Depth','prime5Collar']);
});

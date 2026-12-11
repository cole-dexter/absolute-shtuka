import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTour} from '../docs/tour.js';
import {createTourActions} from '../docs/tour-actions.js';
import {tourStops} from '../docs/tour-stops.js';

// Exercise the controller without a rendering engine or real-time delays.
function guide(t, {reducedMotion = false, hash = '', runAction = () => 'Observed'} = {}) {
  class Control extends EventTarget {
    append() {}
    focus() {}
    scrollIntoView() {}
    setAttribute(name, value) { this[name] = value; }
    removeAttribute(name) { delete this[name]; }
  }
  const elements = new Map();
  const element = id => {
    if (!elements.has(id)) elements.set(id, new Control());
    return elements.get(id);
  };
  const location = {hash};
  const writeHash = (_, __, target) => { location.hash = target; };
  const timers = new Set();
  const globals = {
    location,
    history: {replaceState: writeHash, pushState: writeHash},
    localStorage: {getItem() {}, setItem() {}},
    Option: Control,
    document: Object.assign(new EventTarget(), {getElementById: element, createElement: () => new Control()}),
    window: Object.assign(new EventTarget(), {
      matchMedia: () => Object.assign(new EventTarget(), {matches: reducedMotion}),
      setTimeout: callback => { timers.add(callback); return callback; },
      clearTimeout: callback => timers.delete(callback)
    })
  };
  for (const [key, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, {value, configurable: true});
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, key, previous);
      else delete globalThis[key];
    });
  }
  const tour = createTour({enterStop() {}, leaveStop() {}, runAction});
  const click = id => element(id).dispatchEvent(new Event('click'));
  const route = () => tour.handleRoute(location.hash);
  return {tour, click, route, timers, element, location};
}

test('Start autoplays, jumping and reopening pause, and finishing restores the model', t => {
  const g = guide(t);
  g.click('tour-start');
  assert.equal(g.timers.size, 1);
  assert.equal(g.location.hash, '#tour/' + tourStops[0].id);
  const last = tourStops.at(-1);
  g.element('tour-select').value = last.id;
  g.element('tour-select').dispatchEvent(new Event('change'));
  assert.equal(g.timers.size, 0);
  g.click('tour-next');
  assert.equal(g.tour.active, false);
  assert.equal(g.location.hash, last.route);
  g.click('tour-open');
  assert.equal(g.timers.size, 0);
  assert.equal(g.location.hash, '#tour/' + tourStops[0].id);
});

for (const [hash, reducedMotion, autoplay] of [
  ['#tour', false, true], ['#tour', true, false], ['#tour/' + tourStops[1].id, false, false]
]) {
  test('tour entry ' + hash + ' (reduced motion ' + reducedMotion + ')', t => {
    const g = guide(t, {hash, reducedMotion});
    assert.equal(g.route(), true);
    assert.equal(g.tour.active, true);
    assert.equal(g.timers.size, Number(autoplay));
    assert.equal(g.element('tour-play')['aria-pressed'], String(autoplay));
  });
}

test('skipping the invitation keeps the manual route and the tour can still be opened or exited', t => {
  const g = guide(t, {hash: '#observatory'});
  g.click('tour-skip');
  assert.equal(g.tour.active, false);
  assert.equal(g.location.hash, '#observatory');
  assert.equal(g.element('tour-welcome').hidden, true);
  assert.equal(g.timers.size, 0);
  g.click('tour-open');
  assert.equal(g.tour.active, true);
  g.click('tour-exit');
  assert.equal(g.tour.active, false);
  assert.equal(g.element('tour-panel').hidden, true);
  assert.equal(g.location.hash, '#observatory');
  assert.equal(g.timers.size, 0);
});

test('leaving a running demonstration aborts it and blocks stale readings', async t => {
  let pending;
  const g = guide(t, {runAction: (_, context) => new Promise(resolve => { pending = {...context, resolve}; })});
  g.click('tour-start');
  g.click('tour-cue');
  pending.onReading('Measuring');
  assert.equal(g.element('tour-result').textContent, 'Measuring');
  g.click('tour-next');
  assert.equal(pending.signal.aborted, true);
  pending.onReading('Previous scene');
  pending.resolve('Previous scene');
  await Promise.resolve();
  assert.equal(g.element('tour-result').textContent, '');
});

test('the connected cutaway leads to the bare form and Finish leaves that form open', t => {
  const g = guide(t, {hash: '#tour/unified-model'});
  g.route();
  g.click('tour-next');
  assert.equal(g.location.hash, '#tour/bare-form');
  assert.equal(g.element('tour-next').textContent, 'Finish tour');
  g.click('tour-back');
  assert.equal(g.location.hash, '#tour/unified-model');
  g.click('tour-next');
  g.click('tour-next');
  assert.equal(g.location.hash, '#unified/bare');
});

test('the bare-form orbit respects reduced motion, cleans up on interruption, and stops on completion', async t => {
  const changes = [];
  const actions = createTourActions({setTurntable: value => changes.push(value)});
  const stop = tourStops.at(-1);
  assert.equal(await actions.run(stop, {reducedMotion: true}), stop.result);
  assert.deepEqual(changes, []);

  let finish;
  t.mock.method(globalThis, 'setTimeout', callback => { finish = callback; return 0; });
  const interrupted = actions.run(stop);
  const replay = actions.run(stop);
  await interrupted;
  assert.deepEqual(changes, [true, false, true]);
  finish();
  assert.equal(await replay, stop.result);
  assert.deepEqual(changes, [true, false, true, false]);
});

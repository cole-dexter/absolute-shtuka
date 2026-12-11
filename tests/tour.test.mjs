import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTour} from '../docs/tour.js';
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

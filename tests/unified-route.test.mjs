import test from 'node:test';
import assert from 'node:assert/strict';
import {readUnifiedRoute, unifiedHash} from '../docs/unified-route.js';
import {unifiedStations} from '../docs/unified-model.js';

test('a shared link restores its station, projection and evidence settings', () => {
  for (const station of ['whole', ...unifiedStations.map(({id}) => id)]) {
    for (const angle of [0, 33, 90]) {
      for (const showConjecture of [true, false]) {
        const settings = {selected:station, angle, showConjecture};
        const [path, query] = unifiedHash(settings).slice(1).split('?');
        const [mode, selected] = path.split('/');
        assert.equal(mode, 'unified');
        assert.deepEqual(readUnifiedRoute(selected, query), settings);
      }
    }
  }
});

test('incomplete or malformed links open a usable projection', () => {
  const defaults = {selected:'whole', angle:0, showConjecture:true};
  assert.equal(unifiedHash(defaults), '#unified');
  assert.deepEqual(readUnifiedRoute('unknown', 'angle=nope'), defaults);
  assert.equal(readUnifiedRoute('fiber', 'angle=-1').angle, 0);
  assert.equal(readUnifiedRoute('fiber', 'angle=200').angle, 90);
  assert.equal(readUnifiedRoute('fiber', 'angle=3.6').angle, 4);
});

test('the bare form shares a presentation route independent of the exploded station settings', () => {
  const state=readUnifiedRoute('bare','angle=80&links=off');
  assert.deepEqual(state,{bare:true});
  assert.equal(unifiedHash(state),'#unified/bare');
  assert.equal(unifiedHash({bare:true,selected:'pendulum',angle:80,showConjecture:false}),'#unified/bare');
});

test('an inspection link opens at a held percentage in either presentation', () => {
  for (const percent of [0, 50, 58.3, 100]) {
    for (const station of ['bare', 'fiber']) {
      const state = readUnifiedRoute(station, 'assembly=' + percent);
      assert.equal(state.assembly, percent);
      assert.equal(unifiedHash(state), '#unified/' + station + '?assembly=' + percent);
    }
  }
  for (const invalid of ['', 'NaN', '-1', '101', '1/2']) {
    assert.deepEqual(readUnifiedRoute('bare', 'assembly=' + invalid), {bare:true});
  }
});

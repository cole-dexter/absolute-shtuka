import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createComparison} from '../docs/comparison.js';

test('a prime can give ordinary, supersingular, or unavailable data as the source fiber changes', () => {
  const elements = new Map();
  const makeElement = () => ({
    value:'', textContent:'', hidden:false,
    addEventListener() {}, querySelectorAll:() => [], replaceChildren() {}, append() {}
  });
  const get = id => {
    if (!elements.has(id)) elements.set(id,makeElement());
    return elements.get(id);
  };
  globalThis.document = {getElementById:get, querySelectorAll:() => [], createElement:makeElement};
  try {
    get('quotient-kernel').value = 'original';
    get('curve-twist').value = '1';
    get('probe-prime').value = '7';
    const view = createComparison(() => {});
    view.setTriple(0);
    assert.equal(get('unit-roots').hidden,false);
    assert.equal(get('period-root').textContent,'10 mod 49');
    get('probe-prime').value = '11';
    get('probe-prime').onchange();
    assert.equal(get('unit-roots').hidden,true);
    assert.match(get('fiber-detail').textContent,/supersingular/);
    assert.equal(get('frob-polynomial').textContent,'T² + 11');

    for (const prime of [2,3,5]) {
      get('probe-prime').value = String(prime);
      get('probe-prime').onchange();
      assert.equal(get('unit-roots').hidden,true);
      for (const id of ['point-count','frob-trace','frob-polynomial']) assert.equal(get(id).textContent,'—');
      assert.doesNotMatch(get('fiber-detail').textContent,/supersingular|null/);
    }
    view.setTriple(1);
    assert.match(get('fiber-detail').textContent,/ordinary reduction/);
    assert.equal(get('point-count').textContent,8);
    assert.equal(get('unit-roots').hidden,false);
  } finally {
    delete globalThis.document;
  }
});

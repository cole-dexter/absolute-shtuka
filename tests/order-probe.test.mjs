import assert from 'node:assert/strict';
import test from 'node:test';
import {adaptive, fixed} from '../docs/order-witnesses.js';
import {orderReading, orderRoute} from '../docs/order-probe.js';

const marks = Array.from({length: 32}, (_, j) => j);
const query = (mode, j, step) => orderReading({mode, j, step});

// Independently enumerate on the short model Y²=X³−7120X+16, X=4x, Y=8y+4.
// Find orders by repeated addition, without using the group size factors.
function shortModel(q) {
  const square = new Uint8Array(q);
  const inverse = new Uint32Array(q);
  inverse[1] = 1;
  for (let i = 2; i < q; i++) {
    inverse[i] = q - Math.floor(q/i)*inverse[q%i] % q;
    assert.equal(i*inverse[i] % q, 1);
  }
  for (let y = 0; y < q; y++) square[y*y % q]++;
  const mod = n => (n % q + q) % q;
  let size = 1;
  for (let x = 0; x < q; x++) size += square[mod(x*(x*x%q-7120)+16)];
  function add(P,Q) {
    if (!P || !Q) return P || Q;
    const [x,y] = P, [u,v] = Q;
    if (x === u && (y+v)%q === 0) return null;
    const m = x === u ? mod(mod(3*x*x-7120)*inverse[2*y%q]) : mod((y-v)*inverse[mod(x-u)]);
    const z = mod(m*m - x - u);
    return [z, mod(m*(x-z) - y)];
  }
  const V = [mod(-68), 412%q];
  const points = [[0,4]];
  while (points.length < 32) points.push(add(add(points.at(-1),V),V));
  function verify(j, order) {
    assert.equal(size % order, 0);
    const P = points[j];
    let R = P;
    for (let i = 1; i < order; i++) {
      if (!R) assert.fail('An earlier return to the origin was missed.');
      R = add(R,P);
    }
    assert.equal(R,null);
  }
  return {size, verify};
}

test('every displayed prime, group size and order passes an independent enumeration', () => {
  const models = new Map();
  const skip = new Set([2,3,5,31,37,1777,2767]);
  const counts = new Uint32Array(220148), composite = new Uint8Array(counts.length);
  for (let q = 2; q < counts.length; q++) {
    if (!composite[q]) for (let i = q*q; i < counts.length; i += q) composite[i] = 1;
    counts[q] = counts[q-1] + (!composite[q] && !skip.has(q) ? 1 : 0);
  }
  assert.equal(counts[100000], 9585);
  for (const [q,size,index] of [...fixed,...adaptive]) {
    assert.equal(composite[q], 0);
    assert(!skip.has(q));
    if (index) assert.equal(index, counts[q]);
    if (!models.has(q)) models.set(q, shortModel(q));
    assert.equal(size, models.get(q).size);
  }
  for (const j of marks) {
    const seen = new Set();
    for (const [mode, k] of [['fixed',31],['adaptive',5]]) {
      for (const {q,order,odd} of query(mode,j,k).log) {
        assert.equal(odd, order%2);
        if (!seen.has(q)) models.get(q).verify(j, order);
        seen.add(q);
      }
    }
  }
});

test('five adaptive queries halve every surviving residue class using only previous answers', () => {
  const seen = new Set();
  for (const j of marks) {
    const answers = [];
    for (let step = 0; step <= 5; step++) {
      const {possible,next,log} = query('adaptive',j,step);
      assert.deepEqual(possible, marks.filter(i => (j-i) % (2**step) === 0));
      assert.equal(next, step === 5 ? null : adaptive[2**step-1 + possible[0]][0]);
      if (next) seen.add(next);
      assert.deepEqual(log.map(r => r.odd), answers);
      if (!next) break;
      const row = query('adaptive',j,step+1).log.at(-1);
      assert.equal(row.q, next);
      answers.push(row.odd);
    }
  }
  assert.equal(seen.size, 31);
});

test('each fixed prime splits one group and the last prime separates 12 from 28', () => {
  for (let step = 0; step <= 31; step++) {
    const results = marks.map(j => query('fixed', j, step));
    const words = results.map(({log}) => log.map(r => r.odd).join(''));
    assert.equal(new Set(words).size, step + 1);
    for (const j of marks) {
      assert.deepEqual(results[j].possible, marks.filter(i => words[i] === words[j]));
      if (step) assert.equal(results[j].log.at(-1).q, fixed[step-1][0]);
    }
  }
  assert.deepEqual(query('fixed',12,30).possible, [12,28]);
  assert.equal(query('fixed',12,30).next, 220147);
  assert.deepEqual(query('fixed',13,30).possible, [13]);
  assert.equal(query('fixed',13,30).log.at(-1).order, 1029);
  assert.equal(query('fixed',12,31).log.at(-1).order, 130);
  assert.equal(query('fixed',28,31).log.at(-1).order, 3445);
});

test('links preserve valid mark, mode and step and sanitize malformed fields', () => {
  const initial = {mode: 'adaptive', j: 12, step: 4};
  assert.deepEqual(orderRoute(), initial);
  assert.deepEqual(orderRoute('mode=other&step=6&j=32'), initial);
  assert.deepEqual(orderRoute('j=-4&step=1e0'), initial);
  assert.deepEqual(orderRoute('mode=fixed&j=13&step=31'), {mode:'fixed', j:13, step:31});
  assert.deepEqual(orderRoute('mode=fixed&j=28&step=32'), {mode:'fixed', j:28, step:30});
  assert.deepEqual(orderRoute('j=0&step=0'), {mode:'adaptive', j:0, step:0});
  for (const changes of [{mode:'x'}, {j:32}, {step:-1}, {step:2.5}, {step:6}])
    assert.throws(() => orderReading({...initial,...changes}), RangeError);
});

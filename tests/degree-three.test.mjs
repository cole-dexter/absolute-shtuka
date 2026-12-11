import {test} from 'node:test';
import assert from 'node:assert/strict';
import {branches,compareBranch} from '../docs/degree-three.js';
import {degreeThreeParameters} from '../docs/isogeny.js';
import {primeFactors} from '../docs/models.js';
import {coverPoints,createCoverGeometry} from '../docs/cover-geometry.js';

test('the displayed branches carry the imaginary cycle three times and preserve prime support',()=>{
  for (const t of branches) {
    const {source,target,area} = compareBranch(t);
    assert.ok(Math.abs(source.ratio / target.ratio - 3) < 1e-12);
    assert.deepEqual(source.primes,target.primes);
    for (const rule of ['none','once','twice']) {
      assert.deepEqual(compareBranch(t,rule).ticks,area);
    }
    assert.notDeepEqual(compareBranch(t,'depth').ticks,area);
  }
  assert.deepEqual(compareBranch(-5).area,{n:3,d:1});
  assert.deepEqual(compareBranch(-4).area,{n:1,d:3});
  assert.deepEqual(compareBranch(-5,'depth').ticks,{n:27,d:100});
  assert.throws(()=>compareBranch(-2),RangeError);
  assert.throws(()=>compareBranch(-5,'missing'),RangeError);
});

test('three distinct preimages follow one point and permute after a full trip',()=>{
  const first = coverPoints(0);
  for (let tick=0;tick<=120;tick++) {
    const {source,target} = coverPoints(tick/120);
    for (const [i,[u,v]] of source.entries()) {
      assert.equal(u,target[0]);
      assert.ok(Math.abs(3*v-target[1]-i)<1e-12);
      assert.ok(Math.abs(v-source[0][1]-i/3)<1e-12);
    }
  }
  const last = coverPoints(1);
  assert.ok(Math.abs(last.target[1]-first.target[1]-1)<1e-12);
  assert.ok(Math.abs(last.source[0][1]-first.source[1][1])<1e-12);
});

test('orbit updates move the marker buffers and fallback rings, keeping the tori fixed',()=>{
  const draw = createCoverGeometry(compareBranch(-5));
  const scene = draw(0);
  const original = scene.positions.slice();
  const middle = scene.movingPositionStart;
  const paths = scene.paths.slice(-8).map(p=>p.points[0]);
  const {image,preimage} = scene.tourTargets;
  assert.ok(scene.indices.every(i=>i < scene.positions.length/3));
  draw(.5);
  assert.deepEqual(scene.positions.subarray(0,middle), original.subarray(0,middle));
  assert.notDeepEqual(scene.positions.subarray(middle),original.subarray(middle));
  assert.ok(scene.positions.every(Number.isFinite));
  scene.paths.slice(-8).forEach((path,i)=>assert.notDeepEqual(path.points[0],paths[i]));
  draw(1);
  assert.ok(Math.hypot(...image.map((v,i)=>v-scene.tourTargets.image[i]))<1e-12);
  assert.notDeepEqual(scene.tourTargets.preimage,preimage);
});

function support([a,c]) {
  const primes = [a,c-a,c].flatMap(n=>primeFactors(Math.abs(Number(n))));
  return primes.sort((x,y)=>x-y);
}

function valuation(n) {
  let count = 0;
  while (n % 3n === 0n) { n /= 3n; count++; }
  return count;
}

test('rational branches including both cancellation cases agree with the family identities',()=>{
  // Every primitive pair is tested directly. Nonprimitive inputs also
  // exercise reduction by the public parameter function.
  for (let m=-35n;m<=35n;m++) for (let n=1n;n<=25n;n++) {
    if ([m,m-n,m+n,m+2n*n,2n*m+n].includes(0n)) continue;
    const {source,target} = degreeThreeParameters(m,n);
    const [a,c] = source;
    const [b,d] = target;
    assert.deepEqual(support(source),support(target));
    const localIndex = valuation(m-n) - valuation(m+n)
      + Math.ceil(valuation(c)/2) - Math.ceil(valuation(d)/2);
    assert.ok(localIndex===0 || localIndex===1);
    const index = 3n**BigInt(localIndex);
    assert.equal(c*(m-n)**2n,d*(m+n)**2n*index**2n);
    assert.equal((m+2n*n)**2n*(c-a),m*m*(d-b)*index**2n);
  }
});

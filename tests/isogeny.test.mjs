import {test} from 'node:test';
import assert from 'node:assert/strict';
import {monodromyMatrices, periodRatio} from '../docs/legendre.js';
import {cyclicSubgroups, degreeThreeParameters, quotientFiber, transportKernel} from '../docs/isogeny.js';

function apply(matrix,[x,y]) {
  return matrix.map(([a,b])=>a*x+b*y);
}

test('p + 1 lines partition all nonzero p-torsion points', () => {
  for (const p of [3,5,7,11,31]) {
    const lines = cyclicSubgroups(p);
    const points = new Set();
    assert.equal(lines.length,p+1);
    for (const [a,b] of lines) {
      for (let k=1;k<p;k++) {
        const point = [k*a%p,k*b%p].join(',');
        assert.ok(!points.has(point) && point !== '0,0');
        points.add(point);
      }
    }
    assert.equal(points.size,p*p-1);
  }
});

test('axis quotients have the stated periods, degree and dual in both directions', () => {
  const t=1.375;
  for (const p of [3,5,7,13]) {
    for (const kernel of ['real','imaginary']) {
      const q=quotientFiber(t,p,kernel,[0,1]);
      assert.equal(q.degree,p);
      assert.ok(Math.abs(q.ratio - (kernel==='real'?p*t:t/p)) < 1e-13);
      for (const v of [[1,0],[0,1],[3,-7]]) {
        assert.deepEqual(apply(q.map,apply(q.dual,v)),v.map(n=>p*n));
        assert.deepEqual(apply(q.dual,apply(q.map,v)),v.map(n=>p*n));
      }
      const returnAlongDual=quotientFiber(q.ratio,p,kernel==='real'?'imaginary':'real');
      assert.ok(Math.abs(returnAlongDual.ratio-t)<1e-13);
      assert.deepEqual(returnAlongDual.map,q.dual);
    }
  }
});

test('image records the full marked cycle, primitive slope and covering multiplicity', () => {
  const real=quotientFiber(1,7,'real',[1,0]);
  assert.deepEqual(real.cycle,[7,0]);
  assert.deepEqual(real.primitive,[1,0]);
  assert.equal(real.multiplicity,7);
  const imaginary=quotientFiber(1,7,'imaginary',[1,-1]);
  assert.deepEqual(imaginary.primitive,[1,-7]);
  assert.equal(imaginary.multiplicity,1);
  const baseline=quotientFiber(2,7,'original',[-2,4]);
  assert.equal(baseline.ratio,2);
  assert.equal(baseline.degree,1);
  assert.deepEqual(baseline.map,[[1,0],[0,1]]);
  assert.deepEqual(baseline.primitive,[-1,2]);
  assert.equal(baseline.multiplicity,2);
  assert.deepEqual(quotientFiber(1,3,'real',[0,0]).primitive,[0,0]);
});

test('singular ratios, invalid kernels and nonprime isogeny degrees are rejected', () => {
  for (const p of [0,1,2,9,15]) assert.throws(()=>cyclicSubgroups(p),RangeError);
  assert.throws(()=>quotientFiber(0,7),RangeError);
  assert.throws(()=>quotientFiber(1,7,'diagonal'),RangeError);
  assert.throws(()=>quotientFiber(1,7,'real',[Number.MAX_SAFE_INTEGER,0]),RangeError);
});

test('the two shears act transitively on all four degree-three kernels and have no common fixed line', () => {
  const p=3, lines=cyclicSubgroups(p);
  const {zero,one,infinity}=monodromyMatrices;
  assert.deepEqual(transportKernel([1,0],one,p),[1,1]);
  assert.deepEqual(transportKernel([0,1],zero,p),[1,2]);
  for(const matrix of [zero,one,infinity]){
    const permutation=lines.map(line => transportKernel(line,matrix,p).join(','));
    assert.equal(new Set(permutation).size,p+1);
  }
  const visited=new Set();
  const queue=[[1,0]];
  for (let i=0;i<queue.length;i++){
    const line=queue[i], key=line.join(',');
    if (visited.has(key)) continue;
    visited.add(key);
    for (const matrix of [zero,one]) queue.push(transportKernel(line,matrix,p));
  }
  assert.equal(visited.size,p+1);
  for (const line of lines){
    const endpoint=[zero,one,infinity].reduce((v,m)=>transportKernel(v,m,p),line);
    assert.deepEqual(endpoint,line);
    assert.ok([zero,one].some(m=>transportKernel(line,m,p).join(',') !== line.join(',')));
  }
  assert.throws(()=>transportKernel([3,0],zero,p),RangeError);
  assert.throws(()=>transportKernel([1,0],[[1,0],[0,0]],p),RangeError);
});


test('algebraic 3-isogeny sends the default fiber to 27/32 and has the displayed period ratio', () => {
  const {source, target, kernelX} = degreeThreeParameters(-5n);
  assert.deepEqual(source,[3n,128n]);
  assert.deepEqual(target,[27n,32n]);
  assert.deepEqual(kernelX,[-1n,24n]);
  const dual = degreeThreeParameters(-1n,3n);
  assert.deepEqual(dual.source,target);
  assert.deepEqual(dual.target,source);
  assert.deepEqual(degreeThreeParameters(25n,-5n),degreeThreeParameters(-5n));
  const [a,c] = source, [z,w] = kernelX;
  // The two kernel points are conjugate over Q(√−6), although their
  // subgroup (and hence its quotient) is rational over Q.
  assert.equal(z*(z-w)*(z*c-a*w)*1152n**2n,-6n*25n**2n*w**3n*c);
  // Clear denominators in the Legendre 3-division polynomial at the selected point.
  assert.equal(3n*z**4n*c**2n - 4n*(c+a)*z**3n*w*c + 6n*a*z**2n*w**2n*c - a**2n*w**4n,0n);
  assert.ok(Math.abs(periodRatio(27/32) - periodRatio(3/128)/3) < 1e-13);
  for (const [n,m] of [[1n,0n],[1n,1n],[-1n,1n],[-1n,2n],[0n,1n],[-2n,1n]]) {
    assert.throws(()=>degreeThreeParameters(n,m),RangeError);
  }
});

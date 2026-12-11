import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildBaseGeometry} from '../docs/base-geometry.js';
import {buildPeriodGeometry} from '../docs/period-geometry.js';
import {periodRatio} from '../docs/legendre.js';
import {scalarTwistOverExtension} from '../docs/base-view.js';

const roundNorm = p => Math.hypot(...p);
const difference = (a,b) => a.map((v,i)=>v-b[i]);
const dot = (a,b) => a.reduce((s,v,i)=>s+v*b[i],0);

test('all three diagrams have valid indexed meshes, bounded unit normals and usable fallback paths',()=>{
  for(const [scene,count] of [['family',4],['legs',3],['analogy',3]]) {
    const g=buildBaseGeometry({scene});
    assert.equal(g.positions.length,g.normals.length);
    assert.equal(g.positions.length,g.colors.length);
    assert.equal(g.indices.length%3,0);
    assert.ok(g.positions.every(Number.isFinite));
    assert.ok(g.indices.every(i=>i<g.positions.length/3));
    for(let i=0;i<g.normals.length;i+=3) assert.ok(Math.abs(Math.hypot(...g.normals.subarray(i,i+3))-1)<1e-5);
    assert.equal(g.anchors.length,count);
    assert.ok(g.paths.length>10);
    for(const p of g.paths) {
      assert.ok(p.points.length>=2 && p.radius>0);
      if(p.closed) assert.ok(roundNorm(difference(p.points[0],p.points.at(-1)))<1e-10);
    }
  }
});

test('changing the base parameter keeps punctures fixed and changes the conformal torus',()=>{
  const geometry = [1/8,1/2,7/8].map(lambda=>buildBaseGeometry({scene:'family',lambda}));
  const punctures=geometry[0].anchors.slice(0,3);
  const center=punctures[0].map((v,i)=>(v+punctures[2][i])/2);
  const r=roundNorm(difference(punctures[0],center));
  const zero=difference(punctures[0],center), one=difference(punctures[1],center);
  // The three real punctures have spherical angles π (0,∞) and π/2 (0,1).
  assert.ok(Math.abs(r-roundNorm(one))<1e-10);
  assert.ok(Math.abs(dot(zero,one))<1e-10);
  for(const [i,lambda] of [1/8,1/2,7/8].entries()){
    const g=geometry[i];
    assert.deepEqual(g.anchors.slice(0,3),punctures);
    const marker=g.paths.find(path=>path.closed && Math.abs(path.radius-.055*.27)<1e-10);
    const first=marker.points[0], opposite=marker.points[(marker.points.length-1)/2];
    const direction=first.map((x,k)=>(x+opposite[k])/2-center[k]);
    // On the marked real quadrant, the spherical angle from zero is 2 atan(λ).
    const angle=Math.atan2(dot(direction,one),dot(direction,zero));
    assert.ok(Math.abs(angle-2*Math.atan(lambda))<1e-10);
    const fiber=buildPeriodGeometry({tau:periodRatio(lambda),showTrace:false});
    const start=g.positions.length-fiber.positions.length;
    const p=g.positions.subarray(start,start+3), q=fiber.positions.subarray(0,3);
    for(let j=0;j<fiber.positions.length;j+=2703){
      for(let k=0;k<3;k++) assert.ok(Math.abs((g.positions[start+j+k]-p[k])-.51*(fiber.positions[j+k]-q[k]))<1e-6);
    }
  }
  assert.throws(()=>buildBaseGeometry({scene:'family',lambda:1}),RangeError);
  assert.throws(()=>buildBaseGeometry({scene:'other'}),RangeError);
});

test('disjoint local lattice stacks show the exact signed shifts from each local unit ring',()=>{
  const g=buildBaseGeometry({scene:'legs'});
  const hoops=g.paths.filter(p=>p.closed && p.radius===.026);
  assert.equal(g.paths.filter(p=>p.closed && p.radius===.033).length,3);
  assert.ok(g.paths.every(p => Math.max(...p.points.map(v=>v[0]))-Math.min(...p.points.map(v=>v[0])) < 1));
  for(const [i,ys] of [[0,[.65]],[1,[.65]],[2,[-1.30,-.65]]]){
    const center=g.anchors[i];
    const local=hoops.filter(p=>Math.abs(p.points[0][0]-center[0])<.5);
    assert.deepEqual(local.map(p=>p.points[0][1]),ys);
  }
});

test('the cutaway has three connectors from the sculpture to distinct points on the shell',()=>{
  const g=buildBaseGeometry({scene:'analogy'});
  const leads=g.paths.filter(p=>p.points.length===2 && p.radius===.022);
  assert.equal(leads.length,3);
  const radius=roundNorm(g.anchors[0]);
  for(const [i,lead] of leads.entries()){
    assert.deepEqual(lead.points[1],g.anchors[i]);
    assert.ok(Math.abs(roundNorm(lead.points[1])-radius)<1e-10);
    assert.ok(roundNorm(lead.points[0])<radius-.3);
    // Each lead begins on an actual woven path, not a floating annotation.
    assert.ok(g.paths.some(p=>p.role==='weave' && p.points.some(v=>roundNorm(difference(v,lead.points[0]))<1e-10)));
  }
});

test('shell highlights retain all pick targets and distinguish the selected strand from the global trace',()=>{
  const original=buildBaseGeometry({scene:'analogy'});
  const trace=g=>g.paths.find(path=>path.role==='proposed-comparison').color;
  assert.ok(original.paths.filter(p=>p.role==='proposed-comparison').every(p=>!p.closed));
  const rim=g=>g.paths.find(path=>path.closed && path.radius===.026).color;
  const leads=g=>g.paths.filter(path=>path.points.length===2 && path.radius===.022).map(path=>path.color);
  const [copper]=leads(original);
  assert.notDeepEqual(trace(original),copper);
  for(const part of ['weave','shell','contact']){
    const current=buildBaseGeometry({scene:'analogy',shellPart:part,contact:1});
    assert.deepEqual(current.anchors,original.anchors);
    assert.deepEqual(current.positions,original.positions);
    assert.equal(trace(current).every((c,i)=>c===trace(original)[i]),part==='weave');
    assert.equal(rim(current).every((c,i)=>c===rim(original)[i]),part==='shell');
    for(const [index,color] of leads(current).entries()){
      assert.equal(color.every((c,i)=>c===copper[i]),part==='contact' && index===1);
    }
  }
});

test('the affine chart places λ proportionally between 0 and 1, omits infinity, and keeps the torus fixed',()=>{
  for(const lambda of [1/8,1/2,7/8]){
    const planar=buildBaseGeometry({scene:'family',chart:'plane',lambda});
    const sphere=buildBaseGeometry({scene:'family',chart:'sphere',lambda});
    const [zero,one,infinityGuide]=planar.anchors;
    const real=difference(one,zero);
    const marker=planar.paths.find(path=>path.closed && Math.abs(path.radius-.055*.27)<1e-10);
    const middle=(marker.points.length-1)/2;
    const selected=marker.points[0].map((x,i)=>(x+marker.points[middle][i])/2);
    assert.ok(Math.abs(dot(difference(selected,zero),real)/dot(real,real)-lambda)<1e-10);
    const finitePunctures=planar.paths.filter(path=>path.closed && path.radius===.023);
    assert.equal(finitePunctures.length,2);
    assert.ok(planar.paths.some(path=>path.points.length===3 && path.points[1]===infinityGuide));
    const fiber=buildPeriodGeometry({tau:periodRatio(lambda),showTrace:false});
    assert.deepEqual(planar.positions.subarray(-fiber.positions.length),sphere.positions.subarray(-fiber.positions.length));
    assert.deepEqual(planar.anchors[3],sphere.anchors[3]);
    assert.ok(planar.indices.every(i=>i<planar.positions.length/3));
  }
  assert.throws(()=>buildBaseGeometry({scene:'family',chart:'other'}),RangeError);
});

test('the scalar forms first become isomorphic over the quartic coefficient extension', () => {
  for(let d=1; d<=12; d++) {
    // In a cyclic group of order 5^d−1, 2 is a fourth power precisely
    // if 2^((5^d−1)/4)=1. Compute it in F_5 with binary exponentiation.
    let exponent=(5n**BigInt(d)-1n)/4n, value=1n, factor=2n;
    while(exponent) {
      if(exponent%2n) value=value*factor%5n;
      factor=factor*factor%5n;
      exponent/=2n;
    }
    assert.equal(scalarTwistOverExtension(d).isomorphic, value===1n);
  }
  assert.deepEqual([1,2,3,4].map(d=>scalarTwistOverExtension(d).multiplier),[2,4,3,1]);
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildPeriodGeometry} from '../docs/period-geometry.js';
import {periodRatio} from '../docs/legendre.js';
import {quotientFiber} from '../docs/isogeny.js';

test('stereographic period tori are finite, indexed, and seam-closed',()=>{
  // This interval includes Im τ for λ=3/128, 1/9 and 1/81.
  for(const tau of [1,1.56,2.07,2.28,3]){
    const g=buildPeriodGeometry({tau,cycle:[-3,2]});
    assert.equal(g.positions.length,g.normals.length);
    assert.equal(g.positions.length,g.colors.length);
    assert.ok(g.positions.every(Number.isFinite));
    assert.ok(g.indices.every(i=>i<g.positions.length/3));
    assert.equal(g.indices.length%3,0);
    for(let i=0;i<g.normals.length;i+=3)
      assert.ok(Math.abs(Math.hypot(g.normals[i],g.normals[i+1],g.normals[i+2])-1)<1e-5);
    for(const p of g.paths.filter(p=>p.closed))assert.deepEqual(p.points[0],p.points.at(-1));
  }
});
test('opposite oriented cycles visit the same points in reverse order, with separate directional marks',()=>{
  const g=buildPeriodGeometry({tau:2,cycle:[2,-1]});
  const h=buildPeriodGeometry({tau:2,cycle:[-2,1]});
  const lastLoop=mesh=>mesh.paths.filter(p=>p.closed).at(-1).points;
  const a=lastLoop(g), b=lastLoop(h);
  assert.ok(a.includes(g.tourTargets.cycle),'arrow tip is an actual sample on the gold cycle');
  assert.ok(g.paths.filter(p=>p.closed).at(-2).points.includes(g.tourTargets.cycleB));
  assert.ok(!('cycle' in buildPeriodGeometry({tau:2,showTrace:false}).tourTargets));
  for(let i=0;i<a.length;i++)
    assert.ok(a[i].every((x,j)=>Math.abs(x-b.at(-1-i)[j])<1e-12));
  assert.notDeepEqual(g.paths.at(-1).points,h.paths.at(-1).points);
});
test('turning off the trace keeps both basis loops, and ratio changes the torus',()=>{
  const g=buildPeriodGeometry({tau:2,cycle:[0,1],showTrace:false});
  const h=buildPeriodGeometry({tau:2,cycle:[0,1],showTrace:true});
  assert.equal(h.paths.length-g.paths.length,4);
  const firstPoint=mesh=>mesh.positions.slice(0,3);
  assert.notDeepEqual(firstPoint(g),firstPoint(buildPeriodGeometry({tau:1,showTrace:false})));
});
test('projected chart preserves the period ratio of the two coordinate tangent lengths locally',()=>{
  const tau=2.2,{positions}=buildPeriodGeometry({tau,showTrace:false});
  // The first surface patch is sampled on 72×120 periodic parameter lines.
  const point=(u,v)=>Array.from(positions.slice(3*(u*120+v),3*(u*120+v)+3));
  const delta=(x,y)=>x.map((v,i)=>v-y[i]);
  for(const u of [4,15,32,51,68]){
    const a=delta(point(u+1,19),point(u-1,19));
    const b=delta(point(u,20),point(u,18));
    const ratio=120*Math.hypot(...b)/(72*Math.hypot(...a));
    assert.ok(Math.abs(ratio-tau)<.02);
    assert.ok(Math.abs(a.reduce((sum,x,i)=>sum+x*b[i],0))/(Math.hypot(...a)*Math.hypot(...b))<.001);
  }
});

test('every source and displayed quotient recovers the marked modulus from its actual torus silhouette',()=>{
  for (const lambda of [3/128,1/9,1/81]) {
    for (const kernel of ['original','real','imaginary']) {
      const {ratio} = quotientFiber(periodRatio(lambda),3,kernel);
      const {positions} = buildPeriodGeometry({tau:ratio,showTrace:false});
      // At the two equators the Euclidean distances to the center are
      // R+r and R−r. For a stereographic product torus R/r=√(1+Im(τ)²).
      // Rotation and the uniform fit to camera cancel in this ratio.
      const distanceAt = row => {
        const k = 3*120*row;
        return Math.hypot(positions[k],positions[k+1],positions[k+2]);
      };
      const far = distanceAt(18), near = distanceAt(54);
      const aspect = (far+near)/(far-near);
      assert.ok(Math.abs(Math.sqrt(aspect**2-1)-ratio) < 3e-6);
    }
  }
});

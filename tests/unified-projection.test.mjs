import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SceneMesh} from '../docs/base-geometry.js';
import {createUnifiedFiber,drawUnifiedFiber,unifiedPeriodRatio} from '../docs/unified-projection.js';

const difference=(v,w)=>v.map((x,i)=>x-w[i]);
const length=v=>Math.hypot(...v);
const dot=(v,w)=>v.reduce((sum,x,i)=>sum+x*w[i],0);

test('rotated source and quotient preserve closure, conformal periods and finite framing',()=>{
  const center=[2,1,-.4], scale=.78, step=1e-6;
  for (const tau of [unifiedPeriodRatio,unifiedPeriodRatio/3]) {
    for (const angle of [0,15,30,45,60,90,180,270,360]) {
      const {sample,point}=createUnifiedFiber({tau,angle,center,scale});
      for (const u of [0,.07,.25,.42,.78]) for (const v of [0,.12,.27,.57,.76]) {
        const p=point(u,v);
        assert.ok(length(difference(p,point(u+1,v)))<1e-12);
        assert.ok(length(difference(p,point(u,v+1)))<1e-12);
        assert.ok(length(difference(p,center))<=scale+1e-12);
        const du=difference(point(u+step,v),point(u-step,v));
        const dv=difference(point(u,v+step),point(u,v-step));
        assert.ok(Math.abs(length(dv)/length(du)-tau)<1e-8);
        assert.ok(Math.abs(dot(du,dv)/(length(du)*length(dv)))<1e-8);
        const {normal}=sample(u,v);
        assert.ok(Math.abs(length(normal)-1)<1e-11);
        assert.ok(Math.abs(dot(normal,du)/length(du))<1e-8);
        assert.ok(Math.abs(dot(normal,dv)/length(dv))<1e-8);
      }
    }
  }
});

test('fourth-coordinate rotation changes projected proportions beyond camera rotation or uniform zoom',()=>{
  function proportions(angle) {
    const {point}=createUnifiedFiber({angle});
    const near=length(difference(point(0,0),point(0,.5)));
    const far=length(difference(point(.5,0),point(.5,.5)));
    return near/far;
  }
  assert.ok(Math.abs(proportions(0)-1)<1e-12);
  assert.ok(Math.abs(proportions(65)-1)>.05);
  assert.ok(Math.abs(proportions(360)-proportions(0))<1e-12);
});

test('both drawn fibers retain the two closed marked cycles with indexed, finite geometry',()=>{
  for (const compact of [false,true]) {
    const geometry=new SceneMesh();
    const fiber=createUnifiedFiber({angle:90,tau:compact ? unifiedPeriodRatio/3 : unifiedPeriodRatio});
    drawUnifiedFiber(geometry,fiber,{compact});
    const g=geometry.finish();
    assert.ok(g.positions.length/3<10000);
    assert.ok(g.positions.every(Number.isFinite));
    assert.ok(g.normals.every(Number.isFinite));
    assert.ok(g.indices.every(i=>i<g.positions.length/3));
    const cycles=g.paths.slice(-2);
    assert.equal(cycles.length,2);
    for (const cycle of cycles) {
      assert.ok(cycle.closed);
      assert.deepEqual(cycle.points[0],cycle.points.at(-1));
    }
    assert.notDeepEqual(cycles[0].points[3],cycles[1].points[3]);
  }
});

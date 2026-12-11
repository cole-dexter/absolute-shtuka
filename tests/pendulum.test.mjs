import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildPendulumGeometry, pendulumSample} from '../docs/pendulum.js';

const close=(a,b,tolerance=1e-11)=>assert.ok(Math.abs(a-b) < tolerance, String(a)+' ≠ '+String(b));
const amplitudes=[1/8,1/2,7/8];

test('every sampled bob conserves physical energy and lies on the Legendre curve',()=>{
  for(const lambda of amplitudes) for(let phase=0;phase<=360;phase+=3) {
    const {angle,velocity,z,y}=pendulumSample(lambda,phase);
    close(.5*velocity**2+1-Math.cos(angle),2*lambda);
    close(y*y,z*(z-1)*(z-lambda));
    close(y,.25*Math.sin(angle)*velocity);
  }
});

test('the squared-coordinate map covers the bounded oval twice per oscillation',()=>{
  const lambda=1/2;
  const start=pendulumSample(lambda,0);
  close(start.velocity,0); close(start.angle,Math.PI/2);
  for(const phi of [0,17,45,100]) {
    const a=pendulumSample(lambda,phi), b=pendulumSample(lambda,phi+180);
    close(a.angle,-b.angle); close(a.velocity,-b.velocity);
    close(a.z,b.z); close(a.y,b.y);
  }
  const bottom=pendulumSample(lambda,90);
  close(bottom.angle,0); close(bottom.z,0); close(bottom.y,0);
  assert.ok(bottom.velocity<0);
});

test('computed periods agree with independent quadrature of physical elapsed time',()=>{
  for(const lambda of amplitudes) {
    const bins=2048;
    let mean=0;
    for(let j=0;j<bins;j++) {
      const phi=(j+.5)*2*Math.PI/bins;
      mean+=1/Math.sqrt(1-lambda*Math.cos(phi)**2)/bins;
    }
    close(pendulumSample(lambda,25).periodRatio,mean);
  }
  close(pendulumSample(.5,0).periodRatio,1.1803405990160962);
  for(const lambda of [-1,0,1,2,NaN]) assert.throws(()=>pendulumSample(lambda,30),RangeError);
  assert.throws(()=>pendulumSample(.5,Infinity),RangeError);
});

test('the two inspection points track a physical bob and its double-covered oval',()=>{
  for(const lambda of amplitudes) {
    const a=buildPendulumGeometry({lambda,phase:30}), b=buildPendulumGeometry({lambda,phase:210});
    assert.equal(a.anchors.length,2);
    assert.notDeepEqual(a.anchors[0],b.anchors[0]);
    b.anchors[1].forEach((v,i)=>close(v,a.anchors[1][i]));
    assert.equal(a.positions.length,a.normals.length);
    assert.equal(a.colors.length,a.positions.length);
    assert.ok(a.positions.every(Number.isFinite));
    assert.ok(a.normals.every(Number.isFinite));
    assert.ok(a.indices.every(i=>i<a.positions.length/3));
    assert.ok(a.paths.some(p=>p.closed));
    assert.ok(a.paths.every(p=>p.points.every(v=>v.every(Number.isFinite))));
  }
});

test('the outlined bob is the actual bob a half-period later, and both select one curve point',()=>{
  for(const phi of [0,37,90,180,272]) {
    const now=buildPendulumGeometry({lambda:3/128,phase:phi});
    const later=buildPendulumGeometry({lambda:3/128,phase:phi+180});
    const ring=now.paths.find(path=>path.closed && path.radius===.013 && path.points.length===37);
    const center=ring.points[0].map((value,k)=>(value+ring.points[18][k])/2);
    center.forEach((v,k)=>close(v,later.anchors[0][k]));
    now.anchors[1].forEach((v,k)=>close(v,later.anchors[1][k]));
    // Turning points have no speed arrow; at the vertical both states
    // occupy the same position and the two tangents point opposite ways.
    const arrows=now.paths.filter(p=>!p.closed && p.points.length===3 && p.radius===.012);
    assert.equal(arrows.length,phi%180===0?0:2);
    if(phi===90) close(arrows[0].points[1][0]+arrows[1].points[1][0],2*center[0]);
  }
});

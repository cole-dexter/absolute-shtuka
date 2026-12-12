import {test} from 'node:test';
import assert from 'node:assert/strict';
import {contacts, dialSize, transferHash, transferModel, transferReading, transferRoute} from '../docs/transfer.js';
import {buildTransferGeometry} from '../docs/transfer-geometry.js';

test('the rank-21 points have equal point counts and unequal contact depths',()=>{
  assert.deepEqual(contacts,[
    {p:163,count:189,trace:-25,x:1015653,depth:1},
    {p:181,count:189,trace:-7,x:3800276,depth:2}
  ]);
  for(const {p,x,depth} of contacts) {
    assert.equal(x%(p**depth),0);
    assert.notEqual(x%(p**(depth+1)),0);
  }
  for(const full of [false,true]) {
    const r=transferReading({view:'pair',full});
    assert.deepEqual(r.factors.map(c=>c.exponent),[1,full?2:1]);
    assert.equal(r.radical,29503);
    assert.equal(r.minimum,full?5340043:29503);
    assert.equal(r.ratio,full?181:1);
  }
});

test('one or two shifts recover the scalar map on every order-19 input pair',()=>{
  assert.equal(dialSize,19);
  const residue=n=>((n%19)+19)%19;
  for(const [p,a] of [[163,-25],[181,-7]]) for(const steps of [1,2]) {
    for(let x=0;x<19;x++) for(let y=0;y<19;y++) {
      const {trace,minimum,ghosts}=transferReading({view:'jet',p,steps,x,y});
      assert.equal(trace,a);
      assert.equal(minimum,p**steps);
      // Expand the first two rows directly, independently of the iterated shift.
      const first=steps===1?[a*x-y,p*x]:[(a*a-p)*x-a*y,p*(a*x-y)];
      assert.deepEqual(ghosts.slice(0,2),first.map(residue));
      assert.deepEqual(ghosts.slice(steps),[minimum*x,minimum*y].map(residue));
      for(let j=0;j<steps;j++)
        assert.equal(ghosts[j+2],residue(a*ghosts[j+1]-p*ghosts[j]));
    }
  }
});

test('deep links preserve the visible settings and reject malformed jet inputs',()=>{
  for(const hash of ['#transfer','#transfer?count=once',
    '#transfer/jet?p=163&steps=2&x=18&y=0','#transfer/jet?p=181&steps=1&x=3&y=7']) {
    const [path,query]=hash.split('?');
    assert.equal(transferHash(transferRoute(path.split('/')[1],query)),hash);
  }
  assert.equal(transferHash(transferRoute('other','count=0')),'#transfer');
  const initial=transferRoute('jet');
  assert.deepEqual(transferRoute('jet','p=5&steps=3&x=-1&y=19'),initial);
  assert.deepEqual(transferRoute('jet','x=1.2&y=1e1'),initial);
  for(const invalid of [{view:'other'},{p:5},{steps:0},{steps:3},{x:NaN},{x:-1},{y:19},{y:1.5}])
    assert.throws(()=>transferReading({...initial,...invalid}),RangeError);
});

const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const point=p=>p.length===3 && p.every(Number.isFinite);
function checkMesh(settings) {
  const mesh=buildTransferGeometry(transferReading(settings));
  const {positions,normals,colors,indices,anchors,stationBounds,paths,tourTargets}=mesh;
  assert.ok(positions.length>0 && positions.length%3===0);
  for(const data of [positions,normals,colors]) {
    assert.equal(data.length,positions.length);
    assert.ok(data.every(Number.isFinite));
  }
  assert.ok(indices.length>0 && indices.length%3===0);
  assert.ok(indices.every(i=>i<positions.length/3));
  assert.equal(anchors.length,transferModel(settings).labels.length);
  assert.equal(stationBounds.length,anchors.length);
  stationBounds.forEach(({center,radius},i)=>{
    assert.ok(point(center) && point(anchors[i]));
    assert.ok(Number.isFinite(radius) && distance(center,anchors[i])<radius);
  });
  assert.ok(Object.values(tourTargets).every(point));
  assert.ok(paths.every(p=>p.points.length>1 && p.points.every(point) && p.radius>0));
  return mesh;
}

test('every ticked band contributes its own prime and the hands point to the displayed Witt digits',()=>{
  for(const full of [false,true]) {
    const {bands,paths,tourTargets}=checkMesh({view:'pair',full});
    assert.deepEqual(bands,full?[163,181,181]:[163,181]);
    assert.equal('layer181' in tourTargets,full);
    const ticks=paths.filter(path=>path.points.length===2);
    assert.equal(ticks.length,bands.reduce((a,b)=>a+b));
    for(const [p,index] of [[163,23],[181,163+(full?181+73:0)]]) {
      const [start,end]=ticks[index].points;
      const midpoint=start.map((x,j)=>(x+end[j])/2);
      assert.ok(distance(midpoint,tourTargets['dial'+p])<1e-10);
    }
  }
});

test('each ghost clock has 19 ticks and a hand aligned with the computed residue',()=>{
  for(const steps of [1,2]) {
    const settings={view:'jet',p:181,steps,x:0,y:18};
    const {paths,tourTargets}=checkMesh(settings);
    const {ghosts}=transferReading(settings);
    const lines=paths.filter(path=>path.points.length===2).map(path=>path.points);
    assert.equal(lines.length,20*ghosts.length);
    ghosts.forEach((g,i)=>{
      const [center,tip]=lines[20*i+19];
      assert.deepEqual(tip,tourTargets['ghost'+i]);
      const direction=([a,b])=>a.map((x,j)=>(b[j]-x)/distance(a,b));
      assert.ok(distance(direction([center,tip]),direction(lines[20*i+g]))<1e-10);
    });
  }
});

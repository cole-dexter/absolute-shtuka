import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildUnifiedGeometry,unifiedStationIds} from '../docs/unified-geometry.js';
import {unifiedStations} from '../docs/unified-model.js';
import {createUnifiedFiber,unifiedPeriodRatio} from '../docs/unified-projection.js';

const distance=(p,q)=>Math.hypot(...p.map((v,i)=>v-q[i]));
function near(p,q,epsilon=1e-10) {
  assert.ok(distance(p,q)<epsilon, `point ${p} is not within ${epsilon} of ${q}`);
}
const sourceFiber=angle=>createUnifiedFiber({angle,center:[1.24,.10,.68],scale:.82});

test('the complete WebGL mesh and fallback paths have matching, pickable stations',()=>{
  const mesh=buildUnifiedGeometry();
  const size=mesh.positions.length/3;
  assert.ok(size>0 && size<80000);
  assert.equal(mesh.positions.length,mesh.normals.length);
  assert.equal(mesh.positions.length,mesh.colors.length);
  for(const data of [mesh.positions,mesh.colors,mesh.normals])assert.ok(data.every(Number.isFinite));
  assert.equal(mesh.indices.length%3,0);
  assert.ok(mesh.indices.every(i=>i<size));
  assert.deepEqual(unifiedStations.map(station=>station.id),unifiedStationIds);
  assert.equal(mesh.anchors.length,unifiedStationIds.length);
  assert.deepEqual(unifiedStationIds.map(id=>mesh.tourTargets[id]),mesh.anchors);
  const points=mesh.paths.flatMap(path=>{
    assert.ok(path.points.length>1 && path.radius>0);
    assert.ok(path.points.every(p=>p.length===3 && p.every(Number.isFinite)));
    return path.points;
  });
  assert.equal(mesh.stationBounds.length,mesh.anchors.length);
  for(const [i,p] of mesh.anchors.entries()) {
    const {center,radius}=mesh.stationBounds[i];
    assert.ok(center.every(Number.isFinite) && Number.isFinite(radius) && radius>0);
    assert.ok(distance(center,p)<=radius, 'the station camera includes its selected mark');
    assert.ok(mesh.anchors.slice(0,i).every(q=>distance(p,q)>.15));
    if(unifiedStationIds[i]==='fiber')near(p,sourceFiber(0).point(.24,.37));
    else assert.ok(points.some(q=>distance(p,q)<1e-10));
  }
});

test('the arithmetic, quotient, reduction and physical paths meet the correct marked points',()=>{
  const imageFiber=createUnifiedFiber({center:[1.03,1.59,-.06],scale:.52,tau:unifiedPeriodRatio/3});
  // F(π/2 + 32°, sqrt(3/128)) / (2 K(sqrt(3/128))) at the bob's drawn phase.
  const ellipticLogarithm=.67862757097855032566;
  for(const angle of [0,49,90]) {
    const source=sourceFiber(angle), mesh=buildUnifiedGeometry({angle});
    const [inputInlay,reductionInlay,energyInlay,prime,quotient,reduction,pendulum]=mesh.paths.slice(-7);
    const station=id=>mesh.anchors[unifiedStationIds.indexOf(id)];
    near(prime.points[0],station('primes'));
    near(prime.points.at(-1),inputInlay.points[0]);
    near(inputInlay.points.at(-1),source.point(.5,.5));
    near(quotient.points[0],source.point(.25,.25));
    near(quotient.points.at(-1),imageFiber.point(.25,3*.25));
    near(quotient.points.at(-1),station('quotient'));
    near(reduction.points[0],reductionInlay.points[0]);
    near(reductionInlay.points.at(-1),source.point(0,0));
    near(reduction.points.at(-1),station('frobenius'));
    near(pendulum.points[0],station('pendulum'));
    near(pendulum.points.at(-1),energyInlay.points[0]);
    near(energyInlay.points.at(-1),source.point(ellipticLogarithm,.5));
    near(station('fiber'),source.point(.24,.37));
  }
});

test('the two jet dials branch from the shared fraction and point to the first nonzero Witt digits',()=>{
  const mesh=buildUnifiedGeometry({selected:'jets',showConjecture:false});
  const lead=mesh.assemblyLeads.find(run=>run.to==='jets');
  assert.equal(lead.from,'primes');
  near(mesh.paths[lead.path].points[0],mesh.tourTargets.primes);
  near(mesh.paths[lead.path].points.at(-1),mesh.tourTargets.jets);

  const k=mesh.assemblyParts.findIndex(part=>part.id==='jets');
  const paths=mesh.paths.slice(mesh.assemblyParts[k-1].pathEnd,mesh.assemblyParts[k].pathEnd);
  const hands=paths.filter(path=>path.points.length===3);
  assert.equal(hands.length,2);
  const direction=([start,end])=>{
    const length=distance(start,end);
    return start.map((v,i)=>(end[i]-v)/length);
  };
  const radius=({points})=>distance(points[0],points[(points.length-1)/2])/2;
  let start=0;
  for(const [i,[prime,digit]] of [[163,23],[181,73]].entries()){
    const hand=hands[i];
    const face=paths.slice(start,paths.indexOf(hand));
    const ticks=face.filter(path=>path.points.length===2 && distance(...path.points)<.1);
    assert.equal(ticks.length,prime);
    near(direction(hand.points.slice(1)),direction(ticks[digit].points));
    const rings=face.filter(path=>path.closed && radius(path)>.2);
    assert.equal(rings.length,i+1);
    const [,center,tip]=hand.points;
    assert.ok(Math.abs(distance(center,tip)-radius(rings.at(-1)))<1e-9);
    start=paths.indexOf(hand)+1;
  }
  const links=unifiedStations.find(s=>s.id==='jets').links.map(link=>link.href);
  assert.ok(links.includes('#transfer') && links.includes('#research/transfer'));
});

test('both rational identities specialize to the same untwisted point at seven',()=>{
  for(const selected of ['quotient','frobenius']){
    const mesh=buildUnifiedGeometry({selected,showConjecture:false});
    const reduction=mesh.assemblyLeads.find(run=>run.from==='quotient' && run.to==='frobenius');
    const quota=mesh.assemblyParts.find(part=>part.id==='quotient');
    const inlay=mesh.paths[quota.pathEnd-1];
    const fiber=createUnifiedFiber({center:[1.03,1.59,-.06],scale:.52,tau:unifiedPeriodRatio/3});
    near(inlay.points.at(-1),fiber.point(0,0));
    near(inlay.points[0],mesh.paths[reduction.path].points[0]);
    const other=mesh.assemblyLeads.find(run=>run.from==='fiber' && run.to==='frobenius');
    near(mesh.paths[reduction.path].points.at(-1),mesh.paths[other.path].points.at(-1));
    assert.ok((3-5*128)%7===0);
    assert.ok((27-5*32)%7===0);
  }
});

test('hiding proposed connections removes the dashed trace and bridges while preserving the calculated paths',()=>{
  const complete=buildUnifiedGeometry();
  const exact=buildUnifiedGeometry({showConjecture:false});
  assert.deepEqual(exact.anchors,complete.anchors);
  const dashed=complete.paths.filter(path=>path.points.length===4 && path.color[0]===.98);
  assert.ok(dashed.length>=8);
  assert.ok(dashed.some(p=>distance(p.points[0],complete.anchors[1])<1e-10));
  assert.ok(dashed.some(p=>distance(p.points.at(-1),complete.anchors[2])<1e-10));
  assert.equal(exact.paths.length+dashed.length,complete.paths.length);
  assert.deepEqual(complete.paths.filter(p=>!dashed.includes(p)),exact.paths);
  const turned=buildUnifiedGeometry({angle:70,selected:'pendulum',showConjecture:false});
  for(const [i,p] of exact.anchors.entries()){
    if(unifiedStationIds[i]==='fiber')assert.ok(distance(p,turned.anchors[i])>.1);
    else near(p,turned.anchors[i]);
  }
  assert.throws(()=>buildUnifiedGeometry({angle:NaN}),RangeError);
  assert.throws(()=>buildUnifiedGeometry({selected:'missing'}),RangeError);
  assert.throws(()=>buildUnifiedGeometry({showConjecture:0}),TypeError);
});

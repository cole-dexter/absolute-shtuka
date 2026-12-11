import test from 'node:test';
import assert from 'node:assert/strict';
import {buildUnifiedGeometry,unifiedStationIds} from '../docs/unified-geometry.js';
import {buildBareGeometry} from '../docs/bare-geometry.js';
import {createAssemblyGeometry} from '../docs/assembly-geometry.js';

function cornerError(frame, source, offset, attribute) {
  let max=0;
  for(let i=0;i<source.indices.length;i++){
    const a=3*frame.indices[offset+i], b=3*source.indices[i];
    for(let k=0;k<3;k++)max=Math.max(max,Math.abs(frame[attribute][a+k]-source[attribute][b+k]));
  }
  return max;
}

function maxFaceArea(mesh,begin,end) {
  const p=mesh.positions, index=mesh.indices;
  let max=0;
  for(let i=begin;i<end;i+=3){
    const a=3*index[i], b=3*index[i+1], c=3*index[i+2];
    const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
    const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];
    max=Math.max(max,Math.abs(y*w-z*v),Math.abs(z*u-x*w),Math.abs(x*v-y*u));
  }
  return max;
}

test('both limits reproduce the actual indexed models, including a rotated and selected exploded station', () => {
  const a=buildUnifiedGeometry({angle:58,selected:'fiber',showConjecture:false});
  const b=buildBareGeometry(), assembly=createAssemblyGeometry(a,b), border=a.indices.length;
  assert.equal(assembly.sample(0),a);
  assert.equal(assembly.sample(1),b);
  const start=assembly.sample(.000001);
  assert.equal(start.indices.length,a.indices.length+b.indices.length);
  for(const key of ['positions','normals','colors'])assert.ok(cornerError(start,a,0,key)<2e-6,key);
  assert.ok(maxFaceArea(start,border,start.indices.length)<1e-6,'incoming pieces open from zero-area folds');
  const end=assembly.sample(.999999);
  for(const key of ['positions','normals','colors'])assert.ok(cornerError(end,b,border,key)<2e-6,key);
  assert.ok(maxFaceArea(end,0,border)<1e-6,'outgoing faces fold to zero area at the final surface');
});

test('each collar travels from a distinct station and closes a real cut in the body', () => {
  const a=buildUnifiedGeometry(), b=buildBareGeometry(), assembly=createAssemblyGeometry(a,b);
  const border=a.indices.length, frame=assembly.sample(.001), body=b.throatOffsets[0];
  const bodyCopies=new Map();
  for(let i=0;i<body;i++)bodyCopies.set(b.indices[i],frame.indices[border+i]);
  const pairs=[];
  for(const [port,id] of ['classical','primes','frobenius'].entries()){
    const first=b.throatOffsets[port], last=b.throatOffsets[port+1];
    const members=new Set(), rim=new Map();
    for(let i=first;i<last;i++){
      const original=b.indices[i], copy=frame.indices[border+i];
      members.add(copy);
      if(bodyCopies.has(original))rim.set(copy,bodyCopies.get(original));
    }
    const mean=[0,0,0];
    for(const v of members)for(let k=0;k<3;k++)mean[k]+=frame.positions[3*v+k]/members.size;
    const center=a.stationBounds[unifiedStationIds.indexOf(id)].center;
    assert.ok(Math.hypot(...mean.map((v,i)=>v-center[i]))<.04,'collar opens at '+id);
    assert.ok(rim.size>100);
    for(const [x,y] of rim)assert.notEqual(x,y,'a mobile collar has an independent rim');
    pairs.push([...rim]);
  }
  function separation(t,rim){
    const p=assembly.sample(t).positions;
    let sum=0;
    for(const [x,y] of rim)sum+=Math.hypot(p[3*x]-p[3*y],p[3*x+1]-p[3*y+1],p[3*x+2]-p[3*y+2]);
    return sum/rim.length;
  }
  for(const rim of pairs){
    assert.ok(separation(.62,rim)>.16,'collar is visibly separated in the assembly');
    assert.ok(separation(.87,rim)<separation(.62,rim),'the two edges travel together');
    assert.ok(separation(.99999,rim)<2e-6,'every seam closes to the same coordinates');
  }
});

test('reversing the assembly retraces the same surface and keeps fallback strands attached', () => {
  const a=buildUnifiedGeometry(), b=buildBareGeometry(), assembly=createAssemblyGeometry(a,b);
  const middle=assembly.sample(.56), copy=middle.positions.slice();
  assert.ok(middle.positions.every(Number.isFinite));
  const edges=middle.assemblyEdges;
  assert.ok(edges.length>4000 && edges.length<=2*6400);
  assert.ok(edges.every(v=>v<middle.positions.length/3));
  assert.ok(edges.some(v=>v>=a.positions.length/3) && edges.some(v=>v<a.positions.length/3));
  const after=assembly.sample(.73);
  assert.equal(after,middle,'interior buffers are reused');
  assert.notDeepEqual(after.positions.subarray(0,9),copy.subarray(0,9));
  assert.deepEqual(assembly.sample(.56).positions,copy);
});

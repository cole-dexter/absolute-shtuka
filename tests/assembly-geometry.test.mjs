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
  const wire=middle.assemblyWire;
  const strokes=wire.positions.slice();
  assert.ok(wire.positions.every(Number.isFinite));
  assert.equal(wire.radii.length,wire.positions.length/6);
  const after=assembly.sample(.73);
  assert.equal(after,middle,'interior buffers are reused');
  assert.notDeepEqual(after.positions.subarray(0,9),copy.subarray(0,9));
  assert.deepEqual(assembly.sample(.56).positions,copy);
  assert.deepEqual(wire.positions,strokes);
});

test('visible panels carry normals perpendicular to their deformed surface', () => {
  const a=buildUnifiedGeometry(), b=buildBareGeometry(), assembly=createAssemblyGeometry(a,b);
  for(const t of [.30,.50,.79]){
    const {indices,positions:p,normals:n}=assembly.sample(t);
    let total=0, outside=0;
    for(let i=a.indices.length;i<indices.length;i+=3){
      const j=indices[i]*3,k=indices[i+1]*3,l=indices[i+2]*3;
      const x=p[k]-p[j],y=p[k+1]-p[j+1],z=p[k+2]-p[j+2];
      const u=p[l]-p[j],v=p[l+1]-p[j+1],w=p[l+2]-p[j+2];
      const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u,area=Math.hypot(nx,ny,nz);
      const ax=n[j]+n[k]+n[l],ay=n[j+1]+n[k+1]+n[l+1],az=n[j+2]+n[k+2]+n[l+2];
      total+=area;
      if(nx*ax+ny*ay+nz*az<Math.SQRT1_2*area*Math.hypot(ax,ay,az))outside+=area;
    }
    assert.ok(outside/total<.012,'normals follow over 98.8% of the visible surface area at '+t);
  }
});

test('fallback streams the true strand centerlines and suppresses every completely folded stroke', () => {
  const a=buildUnifiedGeometry(), b=buildBareGeometry(), assembly=createAssemblyGeometry(a,b);
  const wire=assembly.sample(.000001).assemblyWire;
  let edge=0;
  for(const {points,color,radius} of a.paths){
    const stride=Math.max(1,Math.ceil(points.length/160));
    for(let j=0;j<points.length-1;j+=stride,edge++){
      const k=6*edge, l=Math.min(points.length-1,j+stride);
      for(let axis=0;axis<3;axis++){
        assert.ok(Math.abs(wire.positions[k+axis]-points[j][axis])<2e-6);
        assert.ok(Math.abs(wire.positions[k+3+axis]-points[l][axis])<2e-6);
        assert.ok(Math.abs(wire.colors[3*edge+axis]-color[axis])<1e-6);
      }
      assert.ok(Math.abs(wire.radii[edge]-radius)<1e-6);
    }
  }
  assert.ok(wire.coverage.subarray(edge).every(v=>v===0));
  assembly.sample(.999999);
  assert.ok(wire.radii.subarray(0,edge).every(v=>v===0),'no strands remain across the finished hole');
  assert.ok(wire.coverage.subarray(edge).every(v=>v===1));
  const originalVertices=new Set();
  for(let i=0;i<b.positions.length;i+=3)originalVertices.add(b.positions.subarray(i,i+3).join(','));
  for(let i=6*edge;i<wire.positions.length;i+=3)
    assert.ok(originalVertices.has(wire.positions.subarray(i,i+3).join(',')),'both ends are on the actual bare surface');
});

// The center of a lead's first/last ring must move with its respective
// station even when the two stations follow quite different translations.
test('connecting leads stay seated while the stations move', () => {
  const a=buildUnifiedGeometry(), b=buildBareGeometry(), assembly=createAssemblyGeometry(a,b);
  const ranges=new Map();
  let start=0;
  for(const part of a.assemblyParts){ranges.set(part.id,[start,part.end]);start=part.end;}
  const at=(p,i)=>Array.from(p.subarray(3*i,3*i+3));
  const sub=(p,q)=>p.map((x,i)=>x-q[i]);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
  const det=(a,b,c)=>dot(cross(a,b),c);
  function ringCenter(pos,first){
    const c=[0,0,0];for(let j=0;j<6;j++)for(let k=0;k<3;k++)c[k]+=pos[3*(first+j)+k]/6;
    return c;
  }
  function attachment(id,first){
    const [lo,hi]=ranges.get(id), ref=at(a.positions,lo), vertices=[lo], basis=[];
    for(let axis=0;axis<3;axis++){
      let best=-1, chosen=lo;
      for(let j=lo+1;j<hi;j+=11){
        const x=sub(at(a.positions,j),ref);
        const score=axis===0?Math.hypot(...x):axis===1?Math.hypot(...cross(x,basis[0])):Math.abs(det(x,...basis));
        if(score>best){best=score;chosen=j;}
      }
      vertices.push(chosen);basis.push(sub(at(a.positions,chosen),ref));
    }
    const p=sub(ringCenter(a.positions,first),ref);
    const [u,v,w]=basis, total=det(u,v,w);
    const weights=[det(p,v,w)/total,det(u,p,w)/total,det(u,v,p)/total];
    return pos=>{
      const origin=at(pos,vertices[0]), actual=ringCenter(pos,first);
      for(let axis=0;axis<3;axis++){
        const expected=weights.reduce((s,k,j)=>s+k*(pos[3*vertices[j+1]+axis]-origin[axis]),origin[axis]);
        assert.ok(Math.abs(expected-actual[axis])<2e-5,id+' lead endpoint stays attached');
      }
    };
  }
  const checks=a.assemblyLeads.filter(run=>run.lo===0 && run.hi===1)
     .flatMap(run=>[attachment(run.from,run.first),attachment(run.to,run.end-6)]);
  assert.equal(checks.length,8);
  for(const t of [.24,.48,.70]){
    const {positions}=assembly.sample(t);
    for(const check of checks)check(positions);
  }
});

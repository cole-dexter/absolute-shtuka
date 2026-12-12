import test from 'node:test';
import assert from 'node:assert/strict';
import {buildUnifiedGeometry, unifiedStationIds} from '../docs/unified-geometry.js';
import {buildBareGeometry} from '../docs/bare-geometry.js';
import {createAssemblyGeometry} from '../docs/assembly-geometry.js';

const point=(buffer,v)=>buffer.subarray(3*v,3*v+3);
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const ids=['A','B','C'];
const examples=['classical','primes','fiber','quotient','frobenius','pendulum','jets'];

function faceArea(mesh,begin,end) {
  let area=0;
  const p=mesh.positions, ix=mesh.indices;
  for(let i=begin;i<end;i+=3){
    const a=3*ix[i],b=3*ix[i+1],c=3*ix[i+2];
    const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
    const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];
    area+=Math.hypot(y*w-z*v,z*u-x*w,x*v-y*u)*.5;
  }
  return area;
}

function cornerError(frame, original, start, field) {
  let max=0;
  for(let i=0;i<original.indices.length;i++){
    const a=3*frame.indices[start+i],b=3*original.indices[i];
    for(let j=0;j<3;j++)max=Math.max(max,Math.abs(frame[field][a+j]-original[field][b+j]));
  }
  return max;
}

function stationRange(mesh,id) {
  const i=mesh.assemblyParts.findIndex(p=>p.id===id);
  assert.ok(i>=0,id);
  return [mesh.assemblyParts[i-1]?.end??0,mesh.assemblyParts[i].end];
}

function contourArea(p,loop) {
  let x=0,y=0,z=0;
  for(let i=0;i<loop.length;i++){
    const a=3*loop[i],b=3*loop[(i+1)%loop.length];
    x+=p[a+1]*p[b+2]-p[a+2]*p[b+1];
    y+=p[a+2]*p[b]-p[a]*p[b+2];
    z+=p[a]*p[b+1]-p[a+1]*p[b];
  }
  return Math.hypot(x,y,z)*.5;
}

test('the two limits reproduce the authored models, including a rotated external example',()=>{
  const open=buildUnifiedGeometry({angle:58,selected:'fiber',showConjecture:false});
  const bare=buildBareGeometry(),plan=createAssemblyGeometry(open,bare);
  assert.equal(plan.sample(0),open);
  assert.equal(plan.sample(1),bare);
  const early=plan.sample(1e-6), split=open.indices.length;
  for(const field of ['positions','colors','normals']){
    assert.ok(cornerError(early,open,0,field)<2e-6,field+' at the exploded endpoint');
  }
  assert.ok(faceArea(early,split,early.indices.length)<1e-5,'no added skin covers the original portrait');
  const late=plan.sample(1-1e-6);
  for(const field of ['positions','colors','normals']){
    assert.ok(cornerError(late,bare,split,field)<2e-6,field+' at the bare endpoint');
  }
  assert.ok(faceArea(late,0,split)<1e-5,'no residual example or second skin at the landing');
});

test('worked examples retire around their own centers before any bare anatomy arrives',()=>{
  const open=buildUnifiedGeometry(),bare=buildBareGeometry(),plan=createAssemblyGeometry(open,bare);
  const frame=plan.sample(.16), split=open.indices.length;
  for(const id of examples){
    const [first,end]=stationRange(open,id), center=open.stationBounds[unifiedStationIds.indexOf(id)].center;
    let compared=0,reference;
    for(let i=first;i<end;i+=11){
      const start=point(open.positions,i),moved=point(frame.positions,i);
      const radius=distance(start,center);
      if(radius<.01)continue;
      const shrink=distance(moved,center)/radius;
      reference??=shrink;
      assert.ok(shrink>0 && shrink<1,id+' still has visible area while withdrawing');
      assert.ok(Math.abs(shrink-reference)<2e-5,id+' preserves its shape');
      for(let k=0;k<3;k++)assert.ok(Math.abs(moved[k]-center[k]-shrink*(start[k]-center[k]))<2e-5,id+' stays at its own station');
      compared++;
    }
    assert.ok(compared>10);
  }
  assert.ok(faceArea(frame,split,frame.indices.length)<1e-5,'no anatomical form grows from an example');
  const {first,rows,columns}=open.portraitWeave;
  assert.deepEqual(frame.positions.slice(3*first,3*(first+(rows+1)*(columns+1))),open.positions.slice(3*first,3*(first+(rows+1)*(columns+1))));
  for(const site of open.portraitSites){
    assert.deepEqual(frame.positions.slice(3*site.first,3*site.end),open.positions.slice(3*site.first,3*site.end));
  }
  for(const t of [.31,.63,.97]){
    const current=plan.sample(t);
    for(const id of examples){
      const [first,end]=stationRange(open,id);
      for(let i=first+1;i<end;i+=13)assert.ok(distance(point(current.positions,first),point(current.positions,i))<2e-6,id+' is absent at '+t);
    }
  }
});

test('one skin carries the material once the named portrait components start moving',()=>{
  const open=buildUnifiedGeometry(),bare=buildBareGeometry(), plan=createAssemblyGeometry(open,bare);
  const {first,rows,columns}=open.portraitWeave;
  const source=[{first,end:first+(rows+1)*(columns+1)},...open.portraitSites];
  const frame=plan.sample(.53);
  for(const {first,end} of source){
    const faces=[];
    for(let i=0;i<open.indices.length;i+=3){
      const v=open.indices[i];
      if(v>=first && v<end)faces.push(i);
    }
    assert.ok(faces.length);
    let oldArea=0,activeArea=0;
    for(const i of faces){
      oldArea+=faceArea(open,i,i+3);
      activeArea+=faceArea(frame,i,i+3);
    }
    assert.ok(activeArea<oldArea*1e-5,'no duplicate layer of the same source ribbon or hoop');
  }
  assert.ok(faceArea(frame,open.indices.length,frame.indices.length)>1);
});

test('turning and inspecting external calculations cannot alter the anatomy that assembles',()=>{
  const bare=buildBareGeometry();
  const plain=buildUnifiedGeometry();
  const turned=buildUnifiedGeometry({angle:81,selected:'quotient',showConjecture:false});
  assert.notDeepEqual(plain.anchors,turned.anchors);
  const before=createAssemblyGeometry(plain,bare), after=createAssemblyGeometry(turned,bare);
  for(const t of [.33,.55,.81,.98]){
    const a=before.sample(t),b=after.sample(t);
    for(let i=0;i<bare.indices.length;i+=13){
      const x=point(a.positions,a.indices[plain.indices.length+i]);
      const y=point(b.positions,b.indices[turned.indices.length+i]);
      assert.ok(distance(x,y)<2e-6,'same portrait material at '+t);
    }
  }
});

test('each of the three marked sites supplies its own open mouth and seats on the body',()=>{
  const open=buildUnifiedGeometry(),bare=buildBareGeometry();
  assert.deepEqual(open.portraitSites.map(site=>site.id).sort(),ids);
  assert.deepEqual(bare.portraitSites.map(site=>site.id).sort(),ids);
  const split=open.indices.length, plan=createAssemblyGeometry(open,bare);
  const frame=plan.sample(.300001);
  const bodyCopies=new Map();
  for(let i=0;i<bare.throatOffsets[0];i++)bodyCopies.set(bare.indices[i],frame.indices[split+i]);
  const throats=[];
  for(const target of bare.portraitSites){
    const source=open.portraitSites.find(s=>s.id===target.id);
    const {start,rows,columns,lip}=target, first=split+start;
    const ring=open.paths[source.path];
    assert.equal(ring.closed,true);
    const sourceRadius=distance(source.center,ring.points[0]);
    const mouth=new Set(frame.indices.subarray(first,first+rows*columns*6));
    const rim=[], weld=[];
    for(let j=0;j<columns;j++){
      const original=bare.indices[start+6*j];
      assert.ok(bodyCopies.has(original),'the base of the mouth shares an edge with the body');
      weld.push([frame.indices[first+6*j],bodyCopies.get(original)]);
      rim.push(frame.indices[first+6*(columns*lip+j)]);
    }
    const starts=Array.from(mouth,v=>point(frame.positions,v));
    const mean=[0,1,2].map(k=>starts.reduce((s,p)=>s+p[k],0)/starts.length);
    assert.ok(distance(mean,source.center)<sourceRadius*.15,target.id+' starts at the matching marker');
    for(let v=source.first;v<source.end;v++){
      const original=point(open.positions,v);
      assert.ok(starts.some(p=>distance(p,original)<2e-5),target.id+' receives the circumference of its source hoop');
    }
    throats.push({id:target.id,rim,weld,initial:contourArea(frame.positions,rim)});
  }
  for(const t of [.31,.42,.56,.74,.9,.999999]){
    const m=plan.sample(t),p=m.positions;
    for(const {id,rim,weld,initial} of throats){
      assert.ok(initial>.001 && contourArea(p,rim)>initial*.1,id+' keeps an open aperture at '+t);
      if(t>.999){
        for(const [throat,body] of weld)assert.ok(distance(point(p,throat),point(p,body))<2e-6,id+' seats on its own body boundary');
      }
    }
  }
});

test('the full body starts on the woven ribbon and its material points travel continuously',()=>{
  const open=buildUnifiedGeometry(),bare=buildBareGeometry(),plan=createAssemblyGeometry(open,bare);
  const {first,rows,columns}=open.portraitWeave;
  const count=(rows+1)*(columns+1);
  const weave=Array.from({length:count},(_,i)=>point(open.positions,first+i));
  const split=open.indices.length,frame=plan.sample(.300001);
  const targetCorner=bare.indices.indexOf(bare.portraitGrid.track);
  assert.ok(targetCorner>=0 && targetCorner<bare.throatOffsets[0]);
  const tracked=frame.indices[split+targetCorner];
  const source=point(open.positions,open.portraitWeave.track);
  assert.ok(distance(point(frame.positions,tracked),source)<.016,'the tracked patch opposite A starts on that same woven patch');
  const material=[tracked];
  for(let i=0;i<bare.throatOffsets[0];i+=171){
    const v=frame.indices[split+i],p=point(frame.positions,v);
    assert.ok(weave.some(q=>distance(q,p)<.065),'the body emerges within one source grid cell of the woven textile');
    material.push(v);
  }
  const start=Float32Array.from(material.flatMap(v=>Array.from(point(frame.positions,v))));
  let previous=start, peakDistance=0;
  for(let i=1;i<=32;i++){
    const t=.3+i*.69999/32, current=plan.sample(t);
    const next=new Float32Array(start.length);
    for(const [j,v] of material.entries()){
      const p=point(current.positions,v);
      next.set(p,3*j);
      assert.ok(distance(p,point(previous,j))<.33,'a held body point moves continuously at '+t);
      peakDistance=Math.max(peakDistance,distance(p,point(start,j)));
    }
    previous=next;
  }
  assert.ok(peakDistance>.5,'the body is carried across space');
  assert.ok(distance(point(previous,0),point(bare.positions,bare.portraitGrid.track))<2e-6,'the very same tracked patch reaches its bare coordinate');
});

test('reversing the assembly retraces the same surface and fallback strands',()=>{
  const open=buildUnifiedGeometry(),plan=createAssemblyGeometry(open,buildBareGeometry());
  const middle=plan.sample(.56),wire=middle.assemblyWire;
  assert.equal(wire.radii.length,wire.positions.length/6);
  const oldMesh={},oldWire={};
  for(const key of ['positions','colors','normals']){
    assert.ok(middle[key].every(Number.isFinite));
    oldMesh[key]=middle[key].slice();
  }
  for(const key of ['positions','colors','radii','coverage']){
    assert.ok(wire[key].every(Number.isFinite));
    oldWire[key]=wire[key].slice();
  }
  const advanced=plan.sample(.8);
  assert.equal(advanced,middle,'interior frames reuse their buffers');
  assert.notDeepEqual(advanced.positions,oldMesh.positions);
  plan.sample(.56);
  for(const [key,expected] of Object.entries(oldMesh))assert.deepEqual(middle[key],expected);
  for(const [key,expected] of Object.entries(oldWire))assert.deepEqual(wire[key],expected);
});

test('the fallback withdraws the example readings and strands and lands on the real bare skin',()=>{
  const open=buildUnifiedGeometry(),bare=buildBareGeometry(),plan=createAssemblyGeometry(open,bare);
  const wire=plan.sample(1e-6).assemblyWire;
  const edgeOffsets=[0];
  let edge=0;
  for(const {points,color,radius} of open.paths){
    const stride=Math.ceil(points.length/160);
    for(let i=0;i<points.length-1;i+=stride,edge++){
      const k=6*edge,end=Math.min(i+stride,points.length-1);
      for(let j=0;j<3;j++){
        assert.ok(Math.abs(wire.positions[k+j]-points[i][j])<2e-6);
        assert.ok(Math.abs(wire.positions[k+3+j]-points[end][j])<2e-6);
        assert.ok(Math.abs(wire.colors[3*edge+j]-color[j])<1e-6);
      }
      assert.ok(Math.abs(wire.radii[edge]-radius)<1e-6);
    }
    edgeOffsets.push(edge);
  }
  assert.ok(wire.coverage.subarray(edge).every(x=>x===0));
  plan.sample(.39);
  for(const id of examples){
    const i=open.assemblyParts.findIndex(p=>p.id===id);
    const begin=open.assemblyParts[i-1]?.pathEnd??0,end=open.assemblyParts[i].pathEnd;
    assert.ok(wire.coverage.subarray(edgeOffsets[begin],edgeOffsets[end]).every(x=>x===0),id+' no longer draws a stroke');
  }
  for(const lead of open.assemblyLeads)assert.ok(wire.coverage.subarray(edgeOffsets[lead.path],edgeOffsets[lead.path+1]).every(x=>x===0),'a comparison lead does not enter the bare skin');
  plan.sample(1-1e-6);
  assert.ok(wire.radii.subarray(0,edge).every(x=>x===0));
  assert.ok(wire.coverage.subarray(edge).every(x=>x===1));
  const vertices=new Set();
  for(let v=0;3*v<bare.positions.length;v++)vertices.add(point(bare.positions,v).join(','));
  for(let i=6*edge;i<wire.positions.length;i+=3){
    assert.ok(vertices.has(wire.positions.subarray(i,i+3).join(',')),'the lifted strands land on the sampled surface');
  }
});

test('the moving skin is shaded along the surrounding faces at each material vertex',()=>{
  const open=buildUnifiedGeometry(),plan=createAssemblyGeometry(open,buildBareGeometry());
  const first=open.positions.length/3;
  for(const t of [.31,.39,.42,.50,.62,.73]){
    const {positions:p,normals:n,indices:ix}=plan.sample(t);
    // At a crease, a smooth shared normal bisects adjacent facets; comparing
    // it with just one of the two facets would incorrectly reject valid folds.
    const sum=new Float64Array(p.length);
    let totalArea=0,offSurface=0;
    for(let i=open.indices.length;i<ix.length;i+=3){
      const a=3*ix[i], b=3*ix[i+1], c=3*ix[i+2];
      const ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2];
      const vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];
      const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
      for(const k of [a,b,c]){sum[k]+=x;sum[k+1]+=y;sum[k+2]+=z;}
      const area=Math.hypot(x,y,z),sx=n[a]+n[b]+n[c],sy=n[a+1]+n[b+1]+n[c+1],sz=n[a+2]+n[b+2]+n[c+2];
      totalArea+=area;
      if(Math.abs(x*sx+y*sy+z*sz)<Math.SQRT1_2*area*Math.hypot(sx,sy,sz))offSurface+=area;
    }
    assert.ok(totalArea>0 && offSurface/totalArea<.015,'shading follows either side of the opening fabric at '+t);
    if(t<.50)continue; // The opening retains the painted normals of the original ribbon.
    let checked=0;
    for(let i=3*first;i<p.length;i+=3){
      const x=sum[i],y=sum[i+1],z=sum[i+2],area=Math.hypot(x,y,z);
      if(area<1e-7)continue;
      const nx=n[i],ny=n[i+1],nz=n[i+2],length=Math.hypot(nx,ny,nz);
      assert.ok(Number.isFinite(length) && length>.5,'usable lighting normal at '+t);
      assert.ok(Math.abs(x*nx+y*ny+z*nz)>.98*area*length,'the two-sided surface normal tracks the surrounding faces at '+t);
      checked++;
    }
    assert.ok(checked>10000);
  }
});

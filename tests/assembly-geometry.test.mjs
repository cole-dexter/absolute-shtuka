import test from 'node:test';
import assert from 'node:assert/strict';
import {buildUnifiedGeometry} from '../docs/unified-geometry.js';
import {buildBareGeometry} from '../docs/bare-geometry.js';
import {createAssemblyGeometry,assemblyDirection} from '../docs/assembly-geometry.js';

function cornerError(frame, source, offset, attribute, exclude) {
  let max=0;
  for(let i=0;i<source.indices.length;i++){
    if(exclude && source.indices[i]>=exclude.first && source.indices[i]<exclude.end)continue;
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
  // One original probe hoop already uses the destination throat tessellation.
  // Its surface equivalence is checked independently below.
  const previous=a.assemblyParts[a.assemblyParts.findIndex(part=>part.id==='frobenius')-1];
  const ring={first:previous.end,end:previous.end+6*(a.paths[previous.pathEnd].points.length-1)};
  for(const key of ['positions','normals','colors'])assert.ok(cornerError(start,a,0,key,ring)<2e-6,key);
  assert.ok(maxFaceArea(start,border,border+b.throatOffsets[2])<1e-6,'parked sections have zero face area');
  const end=assembly.sample(.999999);
  for(const key of ['positions','normals','colors'])assert.ok(cornerError(end,b,border,key)<2e-6,key);
  assert.ok(maxFaceArea(end,0,border)<1e-6,'outgoing faces fold to zero area at the final surface');
});

test('the probe hoop supplies the actual collar wall and keeps an open lip as it moves', () => {
  const a=buildUnifiedGeometry(), b=buildBareGeometry(), plan=createAssemblyGeometry(a,b), frame=plan.sample(1e-6);
  const previous=a.assemblyParts[a.assemblyParts.findIndex(part=>part.id==='frobenius')-1];
  const hoop=a.paths[previous.pathEnd], start=previous.end, end=start+6*(hoop.points.length-1);
  const base=a.indices.length+b.throatOffsets[2];
  const last=a.indices.length+b.throatOffsets[3];
  const patched=new Set(frame.indices.subarray(base,last));
  const xyz=frame.positions;
  const near=new Float64Array(end-start).fill(Infinity);
  for(const id of patched){
    for(let k=start;k<end;k++){
      const dx=xyz[3*id]-a.positions[3*k],dy=xyz[3*id+1]-a.positions[3*k+1],dz=xyz[3*id+2]-a.positions[3*k+2];
      near[k-start]=Math.min(near[k-start],dx*dx+dy*dy+dz*dz);
    }
  }
  assert.ok(near.every(d=>d<1e-10),'the mesh loft begins on all vertices of the authored polygonal hoop');

  function area(mesh,first,last){
    let sum=0;
    for(let i=first;i<last;i+=3){
      const ids=mesh.indices, p=mesh.positions, x=3*ids[i], y=3*ids[i+1], z=3*ids[i+2];
      const ux=p[y]-p[x],uy=p[y+1]-p[x+1],uz=p[y+2]-p[x+2];
      const vx=p[z]-p[x],vy=p[z+1]-p[x+1],vz=p[z+2]-p[x+2];
      sum+=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)*.5;
    }
    return sum;
  }
  const hoopBegin=a.indices.indexOf(start);
  const hoopEnd=hoopBegin+36*(hoop.points.length-1);
  const hoopArea=area(a,hoopBegin,hoopEnd);
  assert.ok(area(frame,hoopBegin,hoopEnd)<hoopArea*1e-4,'no second rendered copy of the hoop');
  assert.ok(Math.abs(area(frame,base,last)/hoopArea-1)<.025,'the wall starts as one layer of the original material');

  // The outer lip is the last long row of the authored throat, immediately
  // before the 12 rows turning over the edge into the recessed wall.
  const rowCount=60, rowLength=(last-base)/(6*rowCount);
  const lip=Array.from({length:rowLength},(_,i)=>frame.indices[base+6*(47*rowLength+i)+5]);
  function loopArea(frame){
    const p=frame.positions, area=[0,0,0];
    for(let i=0;i<lip.length;i++){
      const a=3*lip[i],b=3*lip[(i+1)%lip.length];
      area[0]+=p[a+1]*p[b+2]-p[a+2]*p[b+1];
      area[1]+=p[a+2]*p[b]-p[a]*p[b+2];
      area[2]+=p[a]*p[b+1]-p[a+1]*p[b];
    }
    return Math.hypot(...area)*.5;
  }
  for(const t of [.01,.25,.50,.75,.99])assert.ok(loopArea(plan.sample(t))>.06,'the same lip is open at '+t);
});

const difference=(a,b)=>a.map((v,i)=>v-b[i]);
function shareLine([a,b],[c,d]){
  const line=difference(b,a), length=Math.hypot(...line), axis=line.map(x=>x/length);
  function locate(point){
    const p=difference(point,a), along=p.reduce((sum,x,i)=>sum+x*axis[i],0);
    return [along,Math.hypot(...p.map((x,i)=>x-along*axis[i]))];
  }
  const [[u,gap],[v,otherGap]]=[locate(c),locate(d)];
  return Math.max(gap,otherGap)<1e-4 && Math.min(length,Math.max(u,v))-Math.max(0,Math.min(u,v))>1e-5;
}

// Measure the triangles the viewer actually draws, on either side of the
// moving fold. Cross-fading or independently inflating a replacement puts
// visible vertices on both sides at once, even if the endpoints match exactly.
test('each incoming section touches the retreating station along a common crease without layering', () => {
  const a=buildUnifiedGeometry(), b=buildBareGeometry(), assembly=createAssemblyGeometry(a,b);
  const source=new Map();
  let first=0;
  for(const part of a.assemblyParts){
    if(part.id!=='leads')source.set(part.id,[first,part.end]);
    first=part.end;
  }
  const bands=b.bandOffsets, throats=b.throatOffsets;
  const nearest=turn=>Math.round(turn*(bands.length-1));
  const sections=[
    ['weave',bands[nearest(.50)],bands[nearest(.695)]],
    ['shell',bands[nearest(.30)],bands[nearest(.50)]],
    ['classical',throats[0],throats[1]],
    ['primes',throats[1],throats[2]],
    ['fiber',bands[0],bands[nearest(.12)]],
    ['quotient',bands[nearest(.12)],bands[nearest(.30)]],
    ['pendulum',bands[nearest(.695)],bands[nearest(.845)]]
  ];
  for(const t of [.35,.45,.55,.66]){
    const frame=assembly.sample(t), pos=frame.positions;
    for(const [id,lo,hi] of sections){
      const direction=assemblyDirection(id,t);
      const axis=i=>pos[3*i]*direction[0]+pos[3*i+1]*direction[1]+pos[3*i+2]*direction[2];
      const [start,end]=source.get(id);
      let trailing=Infinity, leading=-Infinity;
      for(let i=start;i<end;i++)trailing=Math.min(trailing,axis(i));
      for(let i=lo;i<hi;i++)leading=Math.max(leading,axis(frame.indices[a.indices.length+i]));
      assert.ok(Math.abs(trailing-leading)<1e-4,id+' source and destination meet at one material frontier at '+t);
      if(t===.35 || t===.45 || (id==='shell' && t===.55)){
        // Only edges belonging to nondegenerate triangles are visible. Two
        // stations can share an axial coordinate and still miss transversely.
        const edges=(begin,last,old)=>{
          const result=[];
          for(let i=begin;i<last;i+=3){
            const [a,b,c]=frame.indices.subarray(i,i+3);
            if(old && (a<start || a>=end))continue;
            const vertices=[a,b,c].filter(k=>Math.abs(axis(k)-trailing)<2e-5);
            if(vertices.length!==2)continue;
            const [p,q]=vertices, other=[a,b,c].find(k=>k!==p && k!==q);
            const from=[...pos.subarray(3*p,3*p+3)],to=[...pos.subarray(3*q,3*q+3)];
            if(Math.hypot(...difference(to,from))<1e-5 || Math.abs(axis(other)-trailing)<5e-6)continue;
            result.push([from,to]);
          }
          return result;
        };
        const oldEdges=edges(0,a.indices.length,true), nextEdges=edges(a.indices.length+lo,a.indices.length+hi,false);
        // This band crosses the periodic seam of the body parameter.
        if(id==='fiber')nextEdges.push(...edges(a.indices.length+bands[nearest(.845)],a.indices.length+bands.at(-1),false));
        assert.ok(oldEdges.some(edge=>nextEdges.some(next=>shareLine(edge,next))),id+' faces meet along a visible 3D edge at '+t);
      }
    }
  }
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
    const i=a.assemblyParts.findIndex(part=>part.id===id), previous=a.assemblyParts[i-1];
    if(id==='frobenius'){
      const hoop=a.paths[previous.pathEnd].points.slice(0,-1);
      const center=[0,1,2].map(k=>hoop.reduce((s,p)=>s+p[k]/hoop.length,0));
      assert.ok(Math.hypot(...mean.map((v,i)=>v-center[i]))<.04,'the last collar starts on the probe hoop');
    }else{
      const axis=assemblyDirection(id,0);
      let near=Infinity;
      for(let v=previous.end;v<a.assemblyParts[i].end;v++)
        near=Math.min(near,axis.reduce((sum,x,k)=>sum+x*a.positions[3*v+k],0));
      const start=mean.reduce((sum,x,k)=>sum+x*axis[k],0);
      assert.ok(Math.abs(start-near)<1e-4,'the collar opens on the edge of '+id);
    }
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
  const strokes=wire.positions.slice(), wireColors=wire.colors.slice(), radii=wire.radii.slice();
  const normals=middle.normals.slice(), colors=middle.colors.slice();
  assert.ok(wire.positions.every(Number.isFinite));
  assert.equal(wire.radii.length,wire.positions.length/6);
  const after=assembly.sample(.73);
  assert.equal(after,middle,'interior buffers are reused');
  assert.notDeepEqual(after.positions.subarray(0,9),copy.subarray(0,9));
  assert.deepEqual(assembly.sample(.56).positions,copy);
  assert.deepEqual(wire.positions,strokes);
  assert.deepEqual(wire.colors,wireColors);
  assert.deepEqual(wire.radii,radii);
  assert.deepEqual(middle.normals,normals);
  assert.deepEqual(middle.colors,colors);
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


test('the fallback consumes individual strokes as the fold reaches them', () => {
  const a=buildUnifiedGeometry(), assembly=createAssemblyGeometry(a,buildBareGeometry());
  let start=0, firstEdge=0;
  const stations=new Map();
  for(const part of a.assemblyParts){
    const points=a.paths.slice(start,part.pathEnd);
    const edgeCount=points.reduce((sum,path)=>sum+Math.ceil((path.points.length-1)/Math.ceil(path.points.length/160)),0);
    if(part.id!=='leads')stations.set(part.id,[firstEdge,firstEdge+edgeCount]);
    firstEdge+=edgeCount;
    start=part.pathEnd;
  }
  const [first,last]=stations.get('primes');
  let successiveFold=false;
  for(const t of [.35,.45,.55,.65]){
    const coverage=assembly.sample(t).assemblyWire.coverage.subarray(first,last);
    const folded=coverage.filter(x=>x===0).length, open=coverage.filter(x=>x>.25).length;
    if(folded>coverage.length*.08 && open>coverage.length*.08)successiveFold=true;
  }
  assert.ok(successiveFold,'one part of the prime station has folded while other strokes still have width');
});

// All eight solid leads' ends have a geometric reference: an actual port on
// a torus, or the end of an inlay/strand. Follow that same material point as
// the station bends. A fit to the station's overall center would miss detachment.
test('connecting leads stay seated on the moving station material', () => {
  const a=buildUnifiedGeometry(), assembly=createAssemblyGeometry(a,buildBareGeometry());
  const references=[];
  let vertexStart=0, pathStart=0, edge=0;
  for(const part of a.assemblyParts){
    for(let v=vertexStart;v<part.end;v++){
      references.push({owner:part.id,point:a.positions.subarray(3*v,3*v+3),vertex:v});
    }
    for(let i=pathStart;i<part.pathEnd;i++){
      const points=a.paths[i].points, stride=Math.ceil(points.length/160);
      for(let j=0;j<points.length-1;j+=stride,edge++){
        references.push({owner:part.id,point:points[j],edge,offset:6*edge},
          {owner:part.id,point:points[Math.min(j+stride,points.length-1)],edge,offset:6*edge+3});
      }
    }
    vertexStart=part.end; pathStart=part.pathEnd;
  }

  function endpoint(first,station,point){
    const ref=references.find(ref=>ref.owner===station &&
      Math.hypot(...point.map((x,k)=>x-ref.point[k]))<1e-6);
    assert.ok(ref,'the lead meets authored material at '+station);
    return {first,station,ref};
  }
  const checks=a.assemblyLeads.filter(run=>run.lo===0 && run.hi===1).flatMap(run=>{
    const points=a.paths[run.path].points;
    return [endpoint(run.first,run.from,points[0]),endpoint(run.end-6,run.to,points.at(-1))];
  });
  assert.equal(checks.length,8);
  for(const t of [.02,.24,.48,.70]){
    const frame=assembly.sample(t),wire=frame.assemblyWire;
    for(const {first,station,ref} of checks){
      // Completely collapsed strokes have no displayed endpoint.
      if(ref.edge!==undefined && wire.coverage[ref.edge]===0)continue;
      const target=ref.vertex===undefined?wire.positions:frame.positions;
      const k=ref.vertex===undefined?ref.offset:3*ref.vertex;
      for(let axis=0;axis<3;axis++){
        let center=0;
        for(let j=0;j<6;j++)center+=frame.positions[3*(first+j)+axis]/6;
        assert.ok(Math.abs(center-target[k+axis])<2e-5,'attached to '+station+' at '+t);
      }
    }
  }
});

// A visual correspondence between two illustrations. The five body panels and
// three collars are cut from the actual bare mesh; both sides of every cut keep
// the same final vertex coordinates and normals. The station names identify
// where a piece comes from in the exploded drawing.
const names = ['weave','shell','classical','primes','fiber','quotient','frobenius','pendulum','leads'];
const sourceSpines = [
  [1,.12,-.12], [.04,.94,.34], [.90,.27,.08], [.94,-.31,.16],
  [.38,.81,-.24], [.94,.25,.08], [.15,-.94,.18], [.49,-.84,.20], [.96,.2,0]
];
const landingSpines = [
  [.84,-.49,.22], [-.70,-.62,.27], [-.30,.81,.53], [-.78,-.28,.55],
  [.31,.85,-.44], [-.97,.19,-.09], [.88,.03,.48], [.98,.15,-.07], [.84,-.49,.22]
];
const unit = p => { const d=Math.hypot(...p)||1; return p.map(x=>x/d); };
const timing = [0,.035,.085,.055,.015,.045,.105,.075,0];
const zipperSteps = 12;
const fiberTint = [.22,.48,.43];
const bandPart = turn => turn<.12 || turn>=.845 ? 4 : turn<.30 ? 5 : turn<.50 ? 1 : turn<.695 ? 0 : 7;
const smooth = (a,b,x) => {
  const t=Math.max(0,Math.min(1,(x-a)/(b-a)));
  return t*t*(3-2*t);
};

function cutSurface(bare, start, indices, indexOffset) {
  const count=bare.positions.length/3;
  // A collar and a body panel need independent copies of their shared rim
  // while they travel. Reuse each vertex everywhere else within its own panel.
  const maps=Array.from({length:8},()=>new Int32Array(count).fill(-1));
  const original=[], part=[], sums=Array.from({length:8},()=>[0,0,0,0]);
  function cut(first,last,id) {
    const map=maps[id], sum=sums[id];
    for(let i=first;i<last;i++){
      const v=bare.indices[i];
      let n=map[v];
      if(n===-1){
        n=original.length;
        map[v]=n; original.push(v); part.push(id);
        sum[0]+=bare.positions[3*v]; sum[1]+=bare.positions[3*v+1]; sum[2]+=bare.positions[3*v+2]; sum[3]++;
      }
      indices[indexOffset+i]=start+n;
    }
  }
  const rows=bare.bandOffsets, throats=bare.throatOffsets;
  for(let i=0;i<rows.length-1;i++)cut(rows[i],rows[i+1],bandPart((i+.5)/(rows.length-1)));
  [2,3,6].forEach((id,i)=>cut(throats[i],throats[i+1],id));
  return {original,part,centers:sums.map(([x,y,z,n])=>[x/n,y/n,z/n])};
}

// Snap a lightweight selection of the original painter's strand centerlines
// onto the moving mesh. On a cut boundary, stay on the same moving piece.
// This runs lazily: WebGL never has to unpack the worker's Canvas stroke data.
function addWireEdges(edges, mesh, original, offset, lanes) {
  const count=original ? original.length : mesh.positions.length/3;
  const heads=new Map(), next=new Int32Array(count), p=mesh.positions;
  const at=v=>3*(original ? original[v] : v);
  const bin=x=>Math.floor(x/.078);
  const key=(x,y,z)=>x*1048576+y*1024+z;
  for(let v=0;v<count;v++){
    const k=at(v), cell=key(bin(p[k]),bin(p[k+1]),bin(p[k+2]));
    next[v]=heads.get(cell) ?? -1;
    heads.set(cell,v);
  }
  const part=v=>Math.floor(lanes[offset+v]/zipperSteps);
  function closest(point,preferred) {
    const [x,y,z]=point, center=key(bin(x),bin(y),bin(z));
    let best=-1, distance=Infinity;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
      for(let v=heads.get(center+key(i,j,k)) ?? -1;v>=0;v=next[v]){
        const n=at(v), dx=p[n]-x,dy=p[n+1]-y,dz=p[n+2]-z;
        const d=dx*dx+dy*dy+dz*dz;
        if(d<distance || (d===distance && part(v)===preferred)){best=v;distance=d;}
      }
    }
    return best;
  }
  const strokes=mesh.paths.map(({points})=>{
    let length=0;
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i];
      length+=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
    }
    return {points,length};
  });
  const total=strokes.reduce((s,p)=>s+p.length,0);
  const budget=Math.max(0,3200-4*strokes.length);
  for(const {length,points} of strokes){
    const steps=Math.min(points.length-1,4+Math.floor(budget*length/(total||1)));
    let previous=-1;
    for(let i=0;i<=steps;i++){
      const v=closest(points[Math.round(i*(points.length-1)/steps)],previous<0 ? -1 : part(previous));
      if(previous>=0 && v>=0 && v!==previous && part(v)===part(previous))edges.push(offset+previous,offset+v);
      previous=v;
    }
  }
}

/** A reversible, opaque geometric assembly. Only the interior frames share
 * mutable buffers. The endpoints are the exact two geometries passed in. */
export function createAssemblyGeometry(exploded,bare) {
  const first=exploded.positions.length/3, boundary=exploded.indices.length;
  const indices=new Uint32Array(boundary+bare.indices.length);
  indices.set(exploded.indices);
  const cut=cutSurface(bare,first,indices,boundary);
  const centers=exploded.stationBounds.map(b=>b.center);
  const landings=cut.centers;
  // The leads draw relationships across the stations. Reel them into one strand
  // inside the band as the worked examples settle into their receiving panels.
  centers.push([0,0,0]); landings.push(landings[0]);
  const axes=sourceSpines.map(unit), tangents=landingSpines.map(unit);
  const count=first+cut.original.length, size=count*3;
  const start=new Float32Array(size), delta=new Float32Array(size);
  const baseColor=new Float32Array(size), tint=new Float32Array(size);
  const normals=new Float32Array(size), lanes=new Uint8Array(count);
  const xyz=new Float32Array(size), colors=new Float32Array(size);
  const mesh={positions:xyz,colors,normals,indices,anchors:[],paths:[]};
  Object.defineProperty(mesh,'assemblyEdges',{configurable:true,get(){
    const edges=[];
    addWireEdges(edges,exploded,null,0,lanes);
    addWireEdges(edges,bare,cut.original,first,lanes);
    const value=Uint32Array.from(edges);
    Object.defineProperty(mesh,'assemblyEdges',{value});
    return value;
  }});
  let range=0;
  for(let v=0;v<count;v++){
    const panel=v>=first;
    if(!panel && v>=exploded.assemblyParts[range].end)range++;
    const id=panel ? cut.part[v-first] : names.indexOf(exploded.assemblyParts[range].id);
    const source=panel ? bare : exploded;
    const from=panel ? cut.original[v-first]*3 : v*3;
    const c=panel ? landings[id] : centers[id], d=panel ? centers[id] : landings[id];
    const axis=panel ? tangents[id] : axes[id], spine=panel ? axes[id] : tangents[id];
    const p=source.positions;
    const length=((p[from]-c[0])*axis[0]+(p[from+1]-c[1])*axis[1]+(p[from+2]-c[2])*axis[2])*(panel ? .40 : .28);
    // Opening a sheet from a line and folding a station onto that line changes
    // area, not opacity. The paired skins remain opaque even halfway through.
    for(let a=0;a<3;a++){
      const k=3*v+a, point=p[from+a], fold=d[a]+length*spine[a];
      start[k]=panel ? fold : point;
      delta[k]=panel ? point-fold : fold-point;
      const original=source.colors[from+a], pigment=fiberTint[a];
      baseColor[k]=panel ? pigment : original;
      tint[k]=panel ? original-pigment : pigment-original;
      normals[k]=source.normals[from+a];
    }
    // Neighboring copies of a seam approach in the same wave, from top to
    // bottom around the twist. The two copies coincide at the last frame.
    const z=Math.max(0,Math.min(.999, .52-.20*p[from+1]+.115*p[from+2]));
    lanes[v]=((panel?names.length:0)+id)*zipperSteps+Math.floor(z*zipperSteps);
  }
  const laneCount=2*names.length*zipperSteps, stride=7, pose=new Float64Array(stride*laneCount);
  let previous=NaN;
  function sample(t) {
    if(t<=0)return exploded;
    if(t>=1)return bare;
    if(t===previous)return mesh;
    previous=t;
    for(let lane=0;lane<laneCount;lane++){
      const group=Math.floor(lane/zipperSteps), id=group%names.length, receiving=group>=names.length;
      const zip=(lane%zipperSteps)/(zipperSteps-1), lag=timing[id];
      const travel=smooth(lag,.76+lag,t);
      const pack=receiving ? smooth(.015+lag,.70+lag,t) : smooth(.12+lag,.85+lag,t);
      const lift=Math.sin(Math.PI*travel);
      const gap=smooth(.12,.60,t)*(1-smooth(.57+.16*zip,.83+.16*zip,t));
      const swivel=(id%2 ? 1 : -1)*.21*lift, cs=Math.cos(swivel), sn=Math.sin(swivel);
      const c=centers[id], d=landings[id];
      const cx=c[0]+pack*(d[0]-c[0]), cz=c[2]+pack*(d[2]-c[2]);
      const dx=c[0]-d[0], dy=c[1]-d[1], dz=c[2]-d[2], norm=Math.hypot(dx,dy,dz)||1;
      const k=lane*stride;
      pose[k]=pack; pose[k+1]=cs; pose[k+2]=sn;
      pose[k+3]=c[0]-travel*dx-cs*cx-sn*cz+gap*.31*dx/norm-lift*.08*dy/norm;
      pose[k+4]=(pack-travel)*dy+gap*.31*dy/norm+lift*.08*dx/norm;
      pose[k+5]=c[2]-travel*dz+sn*cx-cs*cz+gap*(.31*dz/norm+.1)+lift*(id%2?.14:-.10);
      pose[k+6]=receiving ? smooth(.32,.88,t) : smooth(.36,.81,t);
    }
    for(let v=0,i=0;v<count;v++,i+=3){
      const k=lanes[v]*stride, s=pose[k], cos=pose[k+1], sin=pose[k+2], dye=pose[k+6];
      const x=start[i]+s*delta[i], z=start[i+2]+s*delta[i+2];
      xyz[i]=cos*x+sin*z+pose[k+3];
      xyz[i+1]=start[i+1]+s*delta[i+1]+pose[k+4];
      xyz[i+2]=-sin*x+cos*z+pose[k+5];
      colors[i]=baseColor[i]+dye*tint[i];
      colors[i+1]=baseColor[i+1]+dye*tint[i+1];
      colors[i+2]=baseColor[i+2]+dye*tint[i+2];
    }
    return mesh;
  }
  return {sample};
}

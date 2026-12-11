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
const clamp = x => Math.max(0,Math.min(1,x));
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
  return {original,part,maps,centers:sums.map(([x,y,z,n])=>[x/n,y/n,z/n])};
}

// The fold sends a point relative to its part center through a linear map, then
// carries it on an arcing path. Its cofactor transports the authored normal even
// when the surface is nearly flat. The last term includes the local seam slope.
function cofactor(m,out) {
  out[0]=m[4]*m[8]-m[5]*m[7]; out[1]=m[5]*m[6]-m[3]*m[8]; out[2]=m[3]*m[7]-m[4]*m[6];
  out[3]=m[2]*m[7]-m[1]*m[8]; out[4]=m[0]*m[8]-m[2]*m[6]; out[5]=m[1]*m[6]-m[0]*m[7];
  out[6]=m[1]*m[5]-m[2]*m[4]; out[7]=m[2]*m[3]-m[0]*m[5]; out[8]=m[0]*m[4]-m[1]*m[3];
}

function partPose(centers,landings,id,receiving) {
  const c=centers[id], d=landings[id], src=unit(sourceSpines[id]), dst=unit(landingSpines[id]);
  // Spines are unoriented lines. Choose their acute alignment so a sheet never
  // reflects through a singular plane partway through opening.
  if(src.reduce((sum,x,i)=>sum+x*dst[i],0)<0)for(let i=0;i<3;i++)src[i]*=-1;
  const u=receiving?src:dst, v=receiving?dst:src, origin=receiving?d:c;
  const dx=c[0]-d[0],dy=c[1]-d[1],dz=c[2]-d[2], length=Math.hypot(dx,dy,dz)||1;
  const gap=[.31*dx/length,.31*dy/length,.31*dz/length+.1];
  const matrix=new Float64Array(9), offset=new Float64Array(3), normal=new Float64Array(9), slope=new Float64Array(9);
  const perturbed=new Float64Array(9);
  const pose={matrix,normal,slope,offset,gap,receiving,coverage:0,dye:0};
  pose.update=(t,opening)=>{
    const lag=timing[id], travel=smooth(lag,.76+lag,t), lift=Math.sin(Math.PI*travel);
    const pack=receiving?smooth(.015+lag,.70+lag,t):smooth(.12+lag,.85+lag,t);
    const a=pose.coverage=receiving?pack:1-pack, b=(1-a)*(receiving?.40:.28);
    const angle=(id%2?1:-1)*.21*lift, cs=Math.cos(angle), sn=Math.sin(angle);
    for(let k=0;k<3;k++){
      const x=(k===0?a:0)+b*u[0]*v[k], y=(k===1?a:0)+b*u[1]*v[k], z=(k===2?a:0)+b*u[2]*v[k];
      matrix[k]=cs*x+sn*z; matrix[3+k]=y; matrix[6+k]=-sn*x+cs*z;
    }
    const arc=[-.08*dy/length,.08*dx/length,id%2?.14:-.10];
    const fixedZip=clamp(.52-.20*c[1]+.115*c[2]);
    const fixedGap=receiving?0:opening*(1-smooth(.57+.16*fixedZip,.83+.16*fixedZip,t));
    for(let row=0;row<3;row++){
      const k=row*3;
      offset[row]=c[row]+travel*(d[row]-c[row])+lift*arc[row]+fixedGap*gap[row]
        -matrix[k]*origin[0]-matrix[k+1]*origin[1]-matrix[k+2]*origin[2];
    }
    pose.dye=receiving?smooth(.32,.88,t):smooth(.36,.81,t);
    cofactor(matrix,normal);
    if(receiving){
      perturbed.set(matrix);
      for(let i=0;i<3;i++){perturbed[3*i+1]-=.20*gap[i];perturbed[3*i+2]+=.115*gap[i];}
      cofactor(perturbed,slope);
      for(let i=0;i<9;i++)slope[i]-=normal[i];
    }
  };
  return pose;
}

function zipAt(y,z) { return clamp(.52-.20*y+.115*z); }

// Preserve the actual two attachments of a lead. Interpolate the two station
// motions along its centerline, and transport each hexagonal cross section with
// the new tangent. At the end only a zero-area centerline remains.
function prepareLeads(exploded) {
  return (exploded.assemblyLeads || []).map(run=>{
    const count=(run.end-run.first)/6, centers=new Float64Array(3*count), lengths=new Float64Array(count);
    const tangents=new Float64Array(3*count), moved=new Float64Array(3*count), scales=new Float64Array(count);
    for(let j=0;j<count;j++){
      const k=3*j, first=3*(run.first+6*j);
      for(let i=0;i<18;i++)centers[k+i%3]+=exploded.positions[first+i]/6;
      if(j)lengths[j]=lengths[j-1]+Math.hypot(centers[k]-centers[k-3],centers[k+1]-centers[k-2],centers[k+2]-centers[k-1]);
    }
    for(let j=0;j<count;j++){
      const k=3*j, prev=Math.max(0,k-3), next=Math.min(k+3,centers.length-3);
      const tangent=unit([0,1,2].map(i=>centers[next+i]-centers[prev+i]));
      tangents.set(tangent,k);
      lengths[j]=run.lo+(run.hi-run.lo)*lengths[j]/(lengths[count-1]||1);
    }
    return {...run,from:names.indexOf(run.from),to:names.indexOf(run.to),centers,weights:lengths,tangents,moved,scales};
  });
}

function updateLeads(leads,poses,mesh,exploded) {
  for(const run of leads){
    const {centers,moved,weights,tangents,scales}=run, a=poses[run.from], b=poses[run.to];
    for(let j=0;j<weights.length;j++){
      const k=j*3, x=centers[k],y=centers[k+1],z=centers[k+2], w=weights[j];
      scales[j]=(1-w)*a.coverage+w*b.coverage;
      for(let axis=0;axis<3;axis++){
        const m=3*axis;
        const p=a.matrix[m]*x+a.matrix[m+1]*y+a.matrix[m+2]*z+a.offset[axis];
        const q=b.matrix[m]*x+b.matrix[m+1]*y+b.matrix[m+2]*z+b.offset[axis];
        moved[k+axis]=p+(q-p)*w;
      }
    }
    for(let j=0;j<weights.length;j++){
      const k=j*3, next=Math.min(moved.length-3,k+3), prev=Math.max(0,k-3);
      let x=moved[next]-moved[prev],y=moved[next+1]-moved[prev+1],z=moved[next+2]-moved[prev+2];
      const mag=Math.hypot(x,y,z)||1;x/=mag;y/=mag;z/=mag;
      const tx=tangents[k],ty=tangents[k+1],tz=tangents[k+2], dot=tx*x+ty*y+tz*z;
      const wx=ty*z-tz*y, wy=tz*x-tx*z, wz=tx*y-ty*x;
      const first=3*(run.first+6*j), r=scales[j];
      // Shortest rotation between the two tangents, with a half-turn around
      // the first radial normal as the well-defined antiparallel case.
      const d=1/Math.max(1e-10,1+dot);
      for(let i=first;i<first+18;i+=3){
        const nx=exploded.normals[i],ny=exploded.normals[i+1],nz=exploded.normals[i+2];
        const ux=wy*nz-wz*ny,uy=wz*nx-wx*nz,uz=wx*ny-wy*nx;
        let rx=nx+ux+(wy*uz-wz*uy)*d, ry=ny+uy+(wz*ux-wx*uz)*d, rz=nz+uz+(wx*uy-wy*ux)*d;
        if(dot<-.99999){
          const ax=exploded.normals[first],ay=exploded.normals[first+1],az=exploded.normals[first+2];
          const projection=2*(ax*nx+ay*ny+az*nz);
          rx=projection*ax-nx;ry=projection*ay-ny;rz=projection*az-nz;
        }
        mesh.normals[i]=rx;mesh.normals[i+1]=ry;mesh.normals[i+2]=rz;
        const radius=r*((exploded.positions[i]-centers[k])*nx+(exploded.positions[i+1]-centers[k+1])*ny+(exploded.positions[i+2]-centers[k+2])*nz);
        mesh.positions[i]=moved[k]+radius*rx;mesh.positions[i+1]=moved[k+1]+radius*ry;mesh.positions[i+2]=moved[k+2]+radius*rz;
      }
    }
  }
}

// Use actual Canvas centerlines, sampling at the same stride as the endpoint
// painter. A path that crosses a material cut gains a point at the common rim:
// two incoming curves meet there exactly, including during a paused close-up.
function prepareWire(exploded,bare,cut,leads) {
  const points=[], group=[], radius=[], pigments=[], attached=[], ringEnds=[];
  const leadPaths=new Map(leads.map((run,i)=>[run.path,i]));
  function stroke(path,id,lo,hi,run=-1){
    const stride=Math.max(1,Math.ceil(path.points.length/160));
    for(let i=lo;i<hi;i+=stride){
      const j=Math.min(i+stride,hi);
      points.push(...path.points[i],...path.points[j]);group.push(id);
      radius.push(path.radius);pigments.push(...path.color);attached.push(run);
      ringEnds.push(i,j);
    }
  }
  let range=0;
  for(const [i,path] of exploded.paths.entries()){
    while(range+1<exploded.assemblyParts.length && i>=exploded.assemblyParts[range].pathEnd)range++;
    stroke(path,names.indexOf(exploded.assemblyParts[range].id),0,path.points.length-1,leadPaths.get(i)??-1);
  }
  // The bare geometry records its fallback threads on its exact mesh vertices.
  // Float32 coordinates match whether the paths came from a worker or directly
  // from the builder. An integer hash indexes buckets; equality resolves ties.
  const at=bare.positions, heads=new Map(), next=new Int32Array(at.length/3);
  const hash=(x,y,z)=>Math.imul(Math.round(x*10000),73856093)^Math.imul(Math.round(y*10000),19349663)^Math.imul(Math.round(z*10000),83492791);
  for(let i=0;i<next.length;i++){
    const key=hash(at[i*3],at[i*3+1],at[i*3+2]);next[i]=heads.get(key)??-1;heads.set(key,i);
  }
  function vertex(point){
    const x=Math.fround(point[0]),y=Math.fround(point[1]),z=Math.fround(point[2]);
    for(let v=heads.get(hash(x,y,z))??-1;v>=0;v=next[v]){
      if(at[3*v]===x && at[3*v+1]===y && at[3*v+2]===z)return v;
    }
    return -1;
  }
  for(const path of bare.paths){
    let first=0, id=-1, before=vertex(path.points[0]);
    for(let j=1;j<path.points.length;j++){
      const after=vertex(path.points[j]);
      let owner=id;
      if(owner<0 || cut.maps[owner][before]<0 || cut.maps[owner][after]<0)
        owner=cut.maps.findIndex(map=>map[before]>=0 && map[after]>=0);
      if(owner!==id){
        if(id>=0)stroke(path,names.length+id,first,j-1);
        id=owner;first=j-1;
      }
      before=after;
    }
    if(id>=0)stroke(path,names.length+id,first,path.points.length-1);
  }
  const raw=Float32Array.from(points), paint=Float32Array.from(pigments), radii0=Float32Array.from(radius);
  const positions=new Float32Array(raw.length), colors=new Float32Array(paint.length);
  const radii=new Float32Array(radius.length), coverage=new Float32Array(radius.length);
  return {positions,colors,radii,coverage,update(poses,t,opening){
    for(let e=0;e<group.length;e++){
      const pose=poses[group[e]], lead=leads[attached[e]], map=pose.matrix, shift=pose.offset, gap=pose.gap;
      let active=pose.coverage;
      if(lead)active=.5*(lead.scales[ringEnds[2*e]]+lead.scales[ringEnds[2*e+1]]);
      if(!active && coverage[e]){
        positions.fill(0,6*e,6*e+6);colors.fill(0,3*e,3*e+3);
      }
      coverage[e]=active;radii[e]=radii0[e]*active;
      if(!active)continue;
      for(let j=0;j<2;j++){
        const k=e*6+j*3,x=raw[k],y=raw[k+1],z=raw[k+2];
        if(lead){
          const ring=ringEnds[2*e+j], n=3*ring;
          for(let a=0;a<3;a++)positions[k+a]=lead.moved[n+a]+lead.scales[ring]*(raw[k+a]-lead.centers[n+a]);
        }else{
          const q=clamp((t-.57-.16*zipAt(y,z))/.26);
          const g=pose.receiving?opening*(1-q*q*(3-2*q)):0;
          positions[k]=map[0]*x+map[1]*y+map[2]*z+shift[0]+gap[0]*g;
          positions[k+1]=map[3]*x+map[4]*y+map[5]*z+shift[1]+gap[1]*g;
          positions[k+2]=map[6]*x+map[7]*y+map[8]*z+shift[2]+gap[2]*g;
        }
      }
      const dye=pose.receiving?1-pose.dye:pose.dye;
      for(let a=0;a<3;a++)colors[3*e+a]=paint[3*e+a]+dye*(fiberTint[a]-paint[3*e+a]);
    }
  }};
}

/** A reversible, opaque geometric assembly. Only the interior frames share
 * mutable buffers. The endpoints are the exact two geometries passed in. */
export function createAssemblyGeometry(exploded,bare) {
  const first=exploded.positions.length/3, boundary=exploded.indices.length;
  const indices=new Uint32Array(boundary+bare.indices.length);
  indices.set(exploded.indices);
  const cut=cutSurface(bare,first,indices,boundary);
  const centers=exploded.stationBounds.map(b=>b.center), landings=cut.centers;
  centers.push([0,0,0]);landings.push(landings[0]); // Fallback for earlier unregistered leads.
  const poses=Array.from({length:2*names.length},(_,i)=>partPose(centers,landings,i%names.length,i>=names.length));
  const leads=prepareLeads(exploded);
  const count=first+cut.original.length, size=count*3;
  const rest=new Float32Array(size), painted=new Float32Array(size), authored=new Float32Array(size);
  const groups=new Uint8Array(count), phase=new Float32Array(count);
  const xyz=new Float32Array(size), normals=new Float32Array(size), colors=new Float32Array(size);
  const mesh={positions:xyz,normals,colors,indices,anchors:[],paths:[]};
  let previous=NaN, opening=0, wire;
  Object.defineProperty(mesh,'assemblyWire',{get(){
    if(!wire){
      wire=prepareWire(exploded,bare,cut,leads);
      wire.update(poses,previous,opening);
    }
    return wire;
  }});
  let range=0;
  for(let v=0;v<count;v++){
    const panel=v>=first;
    if(!panel && v>=exploded.assemblyParts[range].end)range++;
    groups[v]=panel?names.length+cut.part[v-first]:names.indexOf(exploded.assemblyParts[range].id);
    const src=panel?bare:exploded, k=(panel?cut.original[v-first]:v)*3, i=v*3;
    for(let a=0;a<3;a++){
      rest[i+a]=src.positions[k+a];authored[i+a]=src.normals[k+a];painted[i+a]=src.colors[k+a];
    }
    phase[v]=zipAt(rest[i+1],rest[i+2]);
  }
  function sample(t){
    if(t<=0)return exploded;
    if(t>=1)return bare;
    if(t===previous)return mesh;
    previous=t;opening=smooth(.12,.60,t);
    for(const p of poses)p.update(t,opening);
    for(let v=0,i=0;v<count;v++,i+=3){
      const pose=poses[groups[v]], m=pose.matrix, n=pose.normal, d=pose.slope;
      const x=rest[i],y=rest[i+1],z=rest[i+2], nx=authored[i],ny=authored[i+1],nz=authored[i+2];
      let gap=0,slope=0;
      if(pose.receiving){
        const q=clamp((t-.57-.16*phase[v])/.26);
        gap=opening*(1-q*q*(3-2*q));
        if(phase[v]>0 && phase[v]<1)slope=opening*(.16/.26)*6*q*(1-q);
      }
      xyz[i]=m[0]*x+m[1]*y+m[2]*z+pose.offset[0]+gap*pose.gap[0];
      xyz[i+1]=m[3]*x+m[4]*y+m[5]*z+pose.offset[1]+gap*pose.gap[1];
      xyz[i+2]=m[6]*x+m[7]*y+m[8]*z+pose.offset[2]+gap*pose.gap[2];
      let xx=n[0]*nx+n[1]*ny+n[2]*nz, yy=n[3]*nx+n[4]*ny+n[5]*nz, zz=n[6]*nx+n[7]*ny+n[8]*nz;
      if(slope){
        xx+=slope*(d[0]*nx+d[1]*ny+d[2]*nz);
        yy+=slope*(d[3]*nx+d[4]*ny+d[5]*nz);
        zz+=slope*(d[6]*nx+d[7]*ny+d[8]*nz);
      }
      const len=Math.sqrt(xx*xx+yy*yy+zz*zz);
      normals[i]=len>1e-13?xx/len:nx;normals[i+1]=len>1e-13?yy/len:ny;normals[i+2]=len>1e-13?zz/len:nz;
      const dye=pose.receiving?1-pose.dye:pose.dye;
      colors[i]=painted[i]+dye*(fiberTint[0]-painted[i]);
      colors[i+1]=painted[i+1]+dye*(fiberTint[1]-painted[i+1]);
      colors[i+2]=painted[i+2]+dye*(fiberTint[2]-painted[i+2]);
    }
    updateLeads(leads,poses,mesh,exploded);
    if(wire)wire.update(poses,t,opening);
    return mesh;
  }
  return {sample};
}

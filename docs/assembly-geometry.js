import {createAssemblyRim} from './assembly-rim.js?v=material-1';
import {prepareAssemblyWire} from './assembly-wire.js?v=material-1';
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

// Preserve the actual two attachments of a lead. Interpolate the two station
// motions along its centerline, and transport each hexagonal cross section with
// the new tangent. At the end only a zero-area centerline remains.
function prepareLeads(exploded,poses) {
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
    const from=names.indexOf(run.from), to=names.indexOf(run.to);
    const stations=[from,to].map(id=>Float32Array.from(lengths,(_,j)=>
      poses[id].locate(centers[j*3],centers[j*3+1],centers[j*3+2])));
    return {...run,from,to,fromU:stations[0],toU:stations[1],other:new Float64Array(centers.length),
      centers,weights:lengths,tangents,moved,scales};
  });
}

function updateLeads(leads,poses,mesh,exploded) {
  for(const run of leads){
    const {centers,moved,weights,tangents,scales}=run, a=poses[run.from], b=poses[run.to];
    for(let j=0;j<weights.length;j++){
      const k=j*3, x=centers[k],y=centers[k+1],z=centers[k+2], w=weights[j];
      const wa=a.write(x,y,z,run.fromU[j],moved,k);
      const wb=b.write(x,y,z,run.toU[j],run.other,k);
      scales[j]=(1-w)*wa+w*wb;
      for(let axis=0;axis<3;axis++)moved[k+axis]+=w*(run.other[k+axis]-moved[k+axis]);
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


const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

function axes(direction) {
  const across=unit(cross([0,0,1],direction));
  return [direction,across,cross(direction,across)];
}

const charts=names.map((_,id)=>{
  const source=unit(sourceSpines[id]), target=unit(landingSpines[id]);
  if(dot(source,target)<0)for(let i=0;i<3;i++)source[i]*=-1;
  return [axes(source),axes(target)];
});

function travel(id,t) {return smooth(.012+timing[id],.81+timing[id],t);}

// Direction in which the exploded station is fed into its matching bare patch.
export function assemblyDirection(name,t) {
  const id=typeof name==='number'?name:names.indexOf(name);
  const [[a],[b]]=charts[id], f=travel(id,t);
  return unit(a.map((v,i)=>v+(b[i]-v)*f));
}

function chartPoint(axis,center,x,y,z) {
  return axis[0]*(x-center[0])+axis[1]*(y-center[1])+axis[2]*(z-center[2]);
}

function materialPose(id,incoming,ends) {
  const role=incoming?1:0, endpoint=ends[role], basis=charts[id][role];
  const [source,target]=ends, center=endpoint.center;
  const delta=source.center.map((x,i)=>x-target.center[i]), length=Math.hypot(...delta)||1;
  const gap=delta.map((x,i)=>.32*x/length+(i===2?.09:0));
  const arc=[-.08*delta[1]/length,.08*delta[0]/length,id%2?.12:-.08];
  const mid=endpoint.mid;
  const crease=Math.min(.29,Math.min(source.across,target.across)*.70);
  const squeeze=crease/endpoint.across, invExtent=1/(endpoint.hi-endpoint.lo);
  let frame=basis, origin=center, lo=0, span=1, front=0, t=0, opened=0, gapInFrame=[0,0,0];
  const fullMap=new Float64Array(12);
  let aa,bb,cc,dd,ee,foldedPoint=[0,0,0], foldedAcross=[0,0,0], closing=false;
  const pose={
    basis,center,dye:0,
    locate(x,y,z) {
      // A connector's other end can lie outside this station. Extrapolate
      // its coordinate so the original curve is still exact at t=0.
      return (chartPoint(basis[0],center,x,y,z)-endpoint.lo)*invExtent;
    },
    update(progress) {
      t=progress;
      const movement=travel(id,t), bow=Math.sin(Math.PI*movement);
      frame=axes(assemblyDirection(id,t));
      origin=source.center.map((x,i)=>x+movement*(target.center[i]-x)+bow*arc[i]);
      lo=source.lo+movement*(target.lo-source.lo);
      span=source.hi-source.lo+movement*((target.hi-target.lo)-(source.hi-source.lo));
      // Each material cross-section withdraws into the traveling crease
      // before its matching cross-section on the other topology unfolds.
      const band=.21;
      front=-band+(1+2*band)*smooth(.025+timing[id],.69+timing[id],t);
      opened=smooth(.09,.55,t);
      gapInFrame=frame.map(axis=>dot(axis,gap));
      closing=t>.63 && t<.98;
      const edge=clamp(front), q=clamp((t-.63-.14*edge)/.21);
      const gapAtEdge=opened*(1-q*q*(3-2*q));
      foldedPoint=origin.map((x,j)=>x+(lo+span*edge)*frame[0][j]+gapAtEdge*gap[j]);
      foldedAcross=frame[1].map(x=>x*squeeze);
      const fixedGap=opened*(t>=.98?0:1);
      for(let i=0;i<3;i++){
        const row=4*i;
        fullMap[row]=frame[0][i]*span;fullMap[row+1]=frame[1][i];fullMap[row+2]=frame[2][i];
        fullMap[row+3]=origin[i]+lo*frame[0][i]+fixedGap*gap[i];
      }
      pose.dye=incoming?1-smooth(.34,.93,t):smooth(.16,.72,t);
    },
    place(u,across,depth,out,k) {
      // Unbounded u is used for remote ends of connector paths. Keep it
      // linear at the exploded endpoint, then fold those extensions away too.
      const material=clamp(u);
      const side=incoming?front-material:material-front;
      if(side>=.21 && !closing){
        const m=fullMap;
        out[k]=m[0]*u+m[1]*across+m[2]*depth+m[3];
        out[k+1]=m[4]*u+m[5]*across+m[6]*depth+m[7];
        out[k+2]=m[8]*u+m[9]*across+m[10]*depth+m[11];
        aa=span*invExtent;bb=cc=0;dd=ee=1;
        return 1;
      }
      let midSlope=0,localMid=0;
      if(mid){
        const bin=Math.min(31,Math.floor(material*32));
        midSlope=(mid[bin+1]-mid[bin])*32;
        localMid=mid[bin]+midSlope*(material-bin/32);
      }
      if(side<=0){
        const local=across-localMid;
        out[k]=foldedPoint[0]+local*foldedAcross[0];
        out[k+1]=foldedPoint[1]+local*foldedAcross[1];
        out[k+2]=foldedPoint[2]+local*foldedAcross[2];
        return 0;
      }
      const f=Math.min(1,side/.21), width=f*f*(3-2*f);
      const q=closing?clamp((t-.63-.14*material)/.21):t>=.98?1:0;
      const g=opened*(1-q*q*(3-2*q));
      const axial=lo+span*u;
      const acrossScale=squeeze+width*(1-squeeze);
      for(let i=0;i<3;i++)
        out[k+i]=origin[i]+axial*frame[0][i]+(acrossScale*across-(1-width)*squeeze*localMid)*frame[1][i]+width*depth*frame[2][i]+g*gap[i];
      // Local Jacobian in the endpoint and current orthonormal charts. Its
      // cofactor transports normals through the narrowing and the seam slope.
      const change=(incoming?-1:1)*6*f*(1-f)*invExtent/.21;
      const gradient=opened*4*q*(1-q)*invExtent;
      aa=span*invExtent+gapInFrame[0]*gradient;
      bb=((1-squeeze)*across+squeeze*localMid)*change-(1-width)*squeeze*midSlope*invExtent+gapInFrame[1]*gradient;
      cc=depth*change+gapInFrame[2]*gradient;
      dd=acrossScale;ee=width;
      return width;
    },
    normal(nx,ny,nz,out,k) {
      let x=dd*ee*nx-bb*ee*ny-cc*dd*nz, y=aa*ee*ny, z=aa*dd*nz;
      const length=Math.sqrt(x*x+y*y+z*z);
      if(length>1e-10){x/=length;y/=length;z/=length;}else{x=nx;y=ny;z=nz;}
      out[k]=frame[0][0]*x+frame[1][0]*y+frame[2][0]*z;
      out[k+1]=frame[0][1]*x+frame[1][1]*y+frame[2][1]*z;
      out[k+2]=frame[0][2]*x+frame[1][2]*y+frame[2][2]*z;
    },
    write(x,y,z,u,out,k) {
      if((incoming && t>=.98) || (!incoming && t<=.012)){
        out[k]=x;out[k+1]=y;out[k+2]=z;
        return 1;
      }
      return pose.place(u,chartPoint(basis[1],center,x,y,z),chartPoint(basis[2],center,x,y,z),out,k);
    }
  };
  return pose;
}

/** Reversible assembly of two authored meshes with different topologies.
 * At each station a moving fold divides the source and destination material.
 * The two sides end on the same transverse crease. Hidden triangles collapse
 * onto that line, so no second shell needs to be drawn over the first. */
export function createAssemblyGeometry(exploded,bare) {
  const first=exploded.positions.length/3,boundary=exploded.indices.length;
  const indices=new Uint32Array(boundary+bare.indices.length);
  indices.set(exploded.indices);
  const cut=cutSurface(bare,first,indices,boundary);
  const centers=exploded.stationBounds.map(b=>b.center).concat([[0,0,0]]);
  const landings=cut.centers.concat([cut.centers[0]]);
  const groups=new Uint8Array(first+cut.original.length);
  const size=groups.length*3, coords=new Float32Array(size);
  const authored=new Float32Array(size), painted=new Float32Array(size);
  const ends=names.map((_,id)=>[centers[id],landings[id]].map(center=>({center,lo:Infinity,hi:-Infinity,across:0})));
  let range=0;
  for(let v=0,i=0;v<groups.length;v++,i+=3){
    const panel=v>=first, role=panel?1:0, mesh=panel?bare:exploded;
    if(!panel && v>=exploded.assemblyParts[range].end)range++;
    const id=panel?cut.part[v-first]:names.indexOf(exploded.assemblyParts[range].id);
    groups[v]=role*names.length+id;
    const k=(panel?cut.original[v-first]:v)*3, basis=charts[id][role], end=ends[id][role];
    for(let j=0;j<3;j++){
      const axis=basis[j];
      coords[i+j]=chartPoint(axis,end.center,mesh.positions[k],mesh.positions[k+1],mesh.positions[k+2]);
      authored[i+j]=axis[0]*mesh.normals[k]+axis[1]*mesh.normals[k+1]+axis[2]*mesh.normals[k+2];
      painted[i+j]=mesh.colors[k+j];
    }
    end.lo=Math.min(end.lo,coords[i]);end.hi=Math.max(end.hi,coords[i]);
    end.across=Math.max(end.across,Math.abs(coords[i+1]));
  }
  // The lead group is evaluated by attachment, with no destination panel.
  Object.assign(ends[8][1],{lo:-.5,hi:.5,across:.5});
  // Follow the transverse center of each cross-section as it folds. Thin
  // hoops and the bowl's curved ribs otherwise miss the crease sideways.
  for(let id=0;id<8;id++)for(let role=0;role<2;role++){
    const end=ends[id][role], bucket=Array.from({length:33},()=>[]);
    for(let v=0;v<groups.length;v++)if(groups[v]===role*names.length+id){
      const u=clamp((coords[3*v]-end.lo)/(end.hi-end.lo));
      bucket[Math.round(32*u)].push(coords[3*v+1]);
    }
    end.mid=bucket.map(values=>values.sort((a,b)=>a-b)[values.length>>1]??0);
  }
  const poses=Array.from({length:2*names.length},(_,i)=>materialPose(i%names.length,i>=names.length,ends[i%names.length]));
  for(let v=0;v<groups.length;v++){
    const end=ends[groups[v]%names.length][groups[v]>=names.length?1:0];
    coords[v*3]=(coords[v*3]-end.lo)/(end.hi-end.lo);
  }
  const leads=prepareLeads(exploded,poses);
  const rim=createAssemblyRim(exploded,bare,cut,first,leads);
  const mesh={positions:new Float32Array(size),normals:new Float32Array(size),colors:new Float32Array(size),
    indices,anchors:[],paths:[]};
  let previous=NaN,wire;
  Object.defineProperty(mesh,'assemblyWire',{get(){
    if(!wire){
      wire=prepareAssemblyWire(exploded,bare,cut,leads,poses,rim,mesh);
      wire.update(previous);
    }
    return wire;
  }});
  function sample(t){
    if(t<=0)return exploded;
    if(t>=1)return bare;
    if(t===previous)return mesh;
    previous=t;
    for(const pose of poses)pose.update(t);
    for(let v=0,i=0;v<groups.length;v++,i+=3){
      const group=groups[v];
      // Once the last seam has closed, preserve the authored Float32 values
      // exactly; Canvas can look up the same cut copies as the shaded mesh.
      if(t>=.98 && v>=first){
        const k=3*cut.original[v-first];
        for(let j=0;j<3;j++){
          mesh.positions[i+j]=bare.positions[k+j];mesh.normals[i+j]=bare.normals[k+j];mesh.colors[i+j]=bare.colors[k+j];
        }
        continue;
      }
      if(rim && (group===6 || (group===names.length+6 && t<.81)))continue;
      const pose=poses[group];
      const width=pose.place(coords[i],coords[i+1],coords[i+2],mesh.positions,i);
      if(width)pose.normal(authored[i],authored[i+1],authored[i+2],mesh.normals,i);
      else{mesh.normals[i]=0;mesh.normals[i+1]=0;mesh.normals[i+2]=1;}
      mesh.colors[i]=painted[i]+pose.dye*(fiberTint[0]-painted[i]);
      mesh.colors[i+1]=painted[i+1]+pose.dye*(fiberTint[1]-painted[i+1]);
      mesh.colors[i+2]=painted[i+2]+pose.dye*(fiberTint[2]-painted[i+2]);
    }
    updateLeads(leads,poses,mesh,exploded);
    rim?.update(mesh,t);
    if(wire)wire.update(t);
    return mesh;
  }
  return {sample};
}

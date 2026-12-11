// The outer probe hoop and the right-hand sleeve are both periodic in one
// direction. Cut the six-sided hoop tube along one seam and use its other
// coordinate as the sleeve's length. This gives the whole sleeve a visible
// source surface, even when its root and recessed lip are far apart.
const lipTint=[.62,.44,.27];
const mix = (a,b,t) => a+(b-a)*t;
const wrap = (i,n) => (i%n+n)%n;
function ease(a,b,x) {
  const u=Math.max(0,Math.min(1,(x-a)/(b-a)));
  return u*u*(3-2*u);
}

function centerlineFrame(path) {
  const points=path.points, n=points.length-1;
  const center=[0,1,2].map(i=>(points[0][i]+points[n/2][i])/2);
  const x=points[0].map((v,i)=>v-center[i]), y=points[n/4].map((v,i)=>v-center[i]);
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
  const xx=dot(x,x), xy=dot(x,y), yy=dot(y,y), det=xx*yy-xy*xy;
  return p=>{
    const delta=p.map((v,i)=>v-center[i]), dx=dot(delta,x),dy=dot(delta,y);
    return wrap(Math.atan2((dy*xx-dx*xy)/det,(dx*yy-dy*xy)/det)*n/(2*Math.PI),n);
  };
}

export function createAssemblyRim(open,bare,cut,first,leads=[]) {
  if(!open.probeHoops || !bare.sleeveGrid)return null;
  const {hoops,bridge}=open.probeHoops, [upper,lower]=hoops;
  const rings=hoops.map(h=>h.path), large=open.paths[upper.path], small=open.paths[lower.path];
  const segments=large.points.length-1, sides=(upper.end-upper.first)/segments;
  const angles=[centerlineFrame(large),centerlineFrame(small)];
  const {start:begin,columns:cols,rows,lip}=bare.sleeveGrid;
  const finish=begin+rows*cols*6, I=bare.indices;
  const owner=cut.maps.findIndex(map=>map[I[begin+5]]>=0);
  const length=(rows+1)*cols, ids=new Int32Array(length), dest=new Int32Array(length);
  for(let j=0;j<cols;j++){
    ids[j]=I[begin+6*j];
    for(let r=1;r<=rows;r++) ids[r*cols+j]=I[begin+6*((r-1)*cols+j)+5];
  }
  for(let n=0;n<length;n++)dest[n]=3*(first+cut.maps[owner][ids[n]]);
  // Register both angular coordinates against the authored outer lip.
  let shift=0, direction=1, best=Infinity;
  for(const dir of [-1,1])for(let step=0;step<segments;step++){
    let err=0;
    for(let j=0;j<segments;j++){
      const src=large.points[wrap(step+dir*j,segments)];
      const k=3*ids[lip*cols+Math.round(j*cols/segments)];
      for(let d=0;d<3;d++)err+=(src[d]-bare.positions[k+d])**2;
    }
    if(err<best){best=err;direction=dir;shift=step;}
  }
  // Align every original polygon corner, even when the angular counts differ.
  const knots=Array.from({length:segments+1},(_,i)=>Math.round(i*cols/segments));
  const coord=new Float64Array(cols);
  for(let m=0;m<segments;m++)for(let j=knots[m];j<knots[m+1];j++)
    coord[j]=wrap(shift+direction*(m+(j-knots[m])/(knots[m+1]-knots[m])),segments);
  const start=new Float32Array(3*length), startNormal=new Float32Array(3*length);
  const exact=new Float32Array(3*length), lateNormals=new Float32Array(3*length);
  const targetColors=new Float32Array(3*length), areaNormals=new Float32Array(3*length);
  const localById=new Map();
  for(let n=0;n<length;n++){
    const j=n%cols, r=Math.floor(n/cols), s=coord[j], v=wrap(direction*r*sides/rows,sides);
    const a=Math.floor(s), b=Math.floor(v), u=s-a,w=v-b;
    // Split on exactly the same diagonal as the source's indexed wire tube.
    const corners=[a*sides+b,u>=w?((a+1)%segments)*sides+b:a*sides+(b+1)%sides,
      ((a+1)%segments)*sides+(b+1)%sides];
    const weights=[1-Math.max(u,w), Math.abs(u-w), Math.min(u,w)];
    localById.set(ids[n],n);
    for(let d=0;d<3;d++){
      const i=3*n+d;
      for(let c=0;c<3;c++){
        const k=3*(upper.first+corners[c])+d;
        start[i]+=weights[c]*open.positions[k];
        startNormal[i]+=weights[c]*open.normals[k];
      }
      exact[i]=bare.positions[3*ids[n]+d];
      targetColors[i]=bare.colors[3*ids[n]+d];
    }
  }
  // The small hoop and each tally bead travel to a point on the corresponding
  // rim. Centerline phase also identifies the attachment on a moving lead.
  function materialPoint(p,which) {
    const divisions=open.paths[hoops[which].path].points.length-1;
    const u=wrap(direction*(angles[which](p)*segments/divisions-shift),segments);
    const m=Math.floor(u), j=mix(knots[m],knots[m+1],u-m);
    const k=Math.floor(j), f=j-k, r=which?rows:lip;
    const a=3*ids[r*cols+k%cols], b=3*ids[r*cols+(k+1)%cols];
    return [0,1,2].map(d=>mix(bare.positions[a+d],bare.positions[b+d],f));
  }
  const attachment=new Float32Array(3*(bridge.end-upper.first));
  const sourceWire=new WeakMap(), pathAttachments=new Map();
  for(const [which,hoop] of hoops.entries()){
    const path=open.paths[hoop.path], samples=path.points.length-1;
    const radialSides=(hoop.end-hoop.first)/samples;
    pathAttachments.set(hoop.path,{which});
    for(let i=hoop.first;i<hoop.end;i++){
      const center=path.points[Math.floor((i-hoop.first)/radialSides)];
      attachment.set(materialPoint(center,which),3*(i-upper.first));
    }
    for(const bead of hoop.beads){
      const point=materialPoint(bead.center,which);
      for(let v=bead.first;v<bead.end;v++)attachment.set(point,3*(v-upper.first));
      for(let i=bead.path;i<bead.pathEnd;i++)pathAttachments.set(i,{point});
    }
  }
  const bridgePath=open.paths[bridge.path];
  const endPoints=bridgePath.points.map((point,which)=>materialPoint(point,which));
  for(let i=bridge.first;i<bridge.end;i++){
    const which=i-bridge.first<(bridge.end-bridge.first)/2?0:1;
    attachment.set(endPoints[which],3*(i-upper.first));
  }
  pathAttachments.set(bridge.path,{bridge:true});

  const movingLeads=[];
  // The illustrated reduction lead ends at the identity bead of the larger
  // hoop. Its cross sections and its Canvas centerline share this displacement.
  for(const lead of leads){
    if(lead.from!==owner && lead.to!==owner)continue;
    const atEnd=lead.to===owner, endRing=atEnd?lead.weights.length-1:0;
    const point=Array.from(lead.centers.subarray(3*endRing,3*endRing+3));
    movingLeads.push({lead,atEnd,endRing,point,target:materialPoint(point,0),delta:[0,0,0]});
  }
  const tri=Int32Array.from(I.subarray(begin,finish),v=>localById.get(v));
  let currentT=NaN, unfold=0, detail=0, curve=0, relative=0;
  function advance(t) {
    if(currentT===t)return;
    currentT=t;
    unfold=ease(.035,.91,t);
    // The center path arches a little as the sleeve clears the other pieces.
    curve=.12*Math.sin(Math.PI*unfold);
    // Generic assembly owns the shared late zipper; rendezvous at its exact pose.
    relative=ease(.81,.96,t);
    detail=ease(.25,.83,t);
  }

  function update(mesh,t) {
    advance(t);
    const p=mesh.positions,norm=mesh.normals,c=mesh.colors;
    for(let n=0;n<length;n++){
      const i=3*n, k=dest[n];
      for(let d=0;d<3;d++){
        const a=i+d,b=k+d;
        lateNormals[a]=norm[b];
        const transit=mix(start[a],exact[a],unfold)+(d===2?curve:0);
        p[b]=mix(transit,p[b],relative);
        c[b]=mix(large.color[d],targetColors[a],unfold);
      }
    }
    areaNormals.fill(0);
    for(let j=0;j<tri.length;j+=3){
      const a=tri[j],b=tri[j+1],c=tri[j+2], s=dest[a],v=dest[b],w=dest[c];
      const ux=p[v]-p[s],uy=p[v+1]-p[s+1],uz=p[v+2]-p[s+2];
      const vx=p[w]-p[s],vy=p[w+1]-p[s+1],vz=p[w+2]-p[s+2];
      const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
      for(let h=j;h<j+3;h++){
        const k=3*tri[h];areaNormals[k]+=x;areaNormals[k+1]+=y;areaNormals[k+2]+=z;
      }
    }
    const derived=ease(.035,.21,t);
    for(let n=0;n<length;n++){
      const k=dest[n],i=3*n;
      const len=Math.hypot(areaNormals[i],areaNormals[i+1],areaNormals[i+2])||1;
      for(let d=0;d<3;d++)
        norm[k+d]=mix(mix(startNormal[i+d],areaNormals[i+d]/len,derived),lateNormals[i+d],relative);
    }
    for(let v=upper.first;v<bridge.end;v++){
      const i=3*v, carrier=v<upper.end, q=3*(v-upper.first);
      const center=carrier && large.points[Math.floor((v-upper.first)/sides)];
      for(let d=0;d<3;d++){
        const src=carrier?center[d]:open.positions[i+d];
        const transfer=mix(src,attachment[q+d],unfold)+(d===2?curve:0);
        // Once the separate details are seated, collapse each stroke's cross
        // section onto its material curve so the closed model has one skin.
        p[i+d]=transfer;
        norm[i+d]=open.normals[i+d];
        c[i+d]=mix(open.colors[i+d],lipTint[d],detail);
      }
    }
    for(const {lead,atEnd,endRing,point,target,delta} of movingLeads){
      for(let d=0;d<3;d++)
        delta[d]=mix(point[d],target[d],unfold)+(d===2?curve:0)-lead.moved[3*endRing+d];
      for(let j=0;j<lead.weights.length;j++){
        const u=atEnd?lead.weights[j]:1-lead.weights[j], k=3*j;
        for(let d=0;d<3;d++){
          const shift=u*delta[d];
          lead.moved[k+d]+=shift;
          for(let h=0;h<6;h++)p[3*(lead.first+6*j+h)+d]+=shift;
        }
      }
    }
  }

  function sampleWire(pathId,p,t,out,k) {
    const info=pathAttachments.get(pathId);
    if(!info)return null;
    advance(t);
    let destPoint=sourceWire.get(p);
    if(!destPoint){
      destPoint=info.point || (info.bridge?endPoints[p===bridgePath.points[0]?0:1]:materialPoint(p,info.which));
      sourceWire.set(p,destPoint);
    }
    for(let d=0;d<3;d++)out[k+d]=mix(p[d],destPoint[d],unfold)+(d===2?curve:0);
    return pathId===rings[0]?1-ease(.24,.75,t):1-ease(.50,.89,t);
  }

  return {update,sampleWire,
    targetWire(vertex){return localById.has(vertex)?ease(.16,.63,currentT):null;}
  };
}

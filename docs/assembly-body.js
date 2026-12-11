// A ribbon has two sides. Open their coincident charts into one annulus,
// registering its periodic material coordinates against the three marked sites.
const turn=2*Math.PI;
const wrap=(value,n)=>{const r=value%n;return r<0?r+n:r;};
const centered=(value,n)=>wrap(value+n/2,n)-n/2;
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));

export function prepareBody(open,bare,put) {
  const {first,rows,columns}=open.portraitWeave;
  const grid=bare.portraitGrid, {along,around,vertices}=grid;
  const srcIndex=(row,col)=>first+row*(columns+1)+col;
  const marks=bare.portraitSites.map(site=>{
    const source=open.portraitSites.find(s=>s.id===site.id);
    return {...site,from:site.i/along,to:source.along,
      phase:site.j/around-Math.acos(2*source.across-1)/turn};
  }).sort((a,b)=>a.from-b.from);
  // One turn round the final band is one turn round the original fabric.
  function register(x,backwards=false){
    x=wrap(x,1);
    const key=backwards?'to':'from', out=backwards?'from':'to';
    const i=marks.findIndex((a,j)=>{
      const b=marks[(j+1)%marks.length];
      return a[key]<b[key] ? x>=a[key] && x<b[key] : x>=a[key] || x<b[key];
    });
    const a=marks[i],b=marks[(i+1)%marks.length], f=wrap(x-a[key],1)/wrap(b[key]-a[key],1);
    return [wrap(a[out]+f*wrap(b[out]-a[out],1),1),a.phase+f*centered(b.phase-a.phase,1)];
  }
  // A cut opens from a single material point. Contract its rectangular
  // boundary in the starting chart and distribute the material around it.
  function aroundHoles(i,j,reverse=false){
    for(const site of marks) {
      const x=centered(i-site.i,along), y=centered(j-site.j,around);
      const r=Math.max(Math.abs(x)/site.u,Math.abs(y)/site.v);
      if(r>=1.65)continue;
      if(r<1e-8)return [site.i+site.u,site.j];
      const distance=reverse ? 1+.65*r/1.65 : Math.max(0,(r-1)*1.65/.65);
      return [site.i+x*distance/r,site.j+y*distance/r];
    }
    return [i,j];
  }
  function sampleSource(buffer,u,v){
    const s=clamp(u,0,1)*rows, t=wrap(v,1)*columns;
    const j=Math.min(rows-1,Math.floor(s)), k=Math.min(columns-1,Math.floor(t));
    const a=s-j,b=t-k;
    const ids=[srcIndex(j,k),a>=b?srcIndex(j+1,k):srcIndex(j,k+1),srcIndex(j+1,k+1)];
    const weights=[1-Math.max(a,b),Math.abs(a-b),Math.min(a,b)];
    return [0,1,2].map(axis=>weights[0]*buffer[3*ids[0]+axis]+weights[1]*buffer[3*ids[1]+axis]+weights[2]*buffer[3*ids[2]+axis]);
  }
  for(let i=0;i<along;i++)for(let j=0;j<around;j++){
    const id=vertices[i*around+j];
    if(id<0)continue;
    const [x,y]=aroundHoles(i,j), [t,phase]=register(x/along);
    const s=(1+Math.cos(turn*(y/around-phase)))/2;
    put(id,sampleSource(open.positions,s,t),sampleSource(open.normals,s,t),sampleSource(open.colors,s,t));
  }

  // Register the raised warp and weft with this same material chart. A
  // centerline point is first located on the original triangulated ribbon.
  const buckets=new Map(), size=.10;
  const key=(x,y,z)=>x+','+y+','+z;
  const p=open.positions;
  for(let row=0;row<=rows;row++)for(let col=0;col<columns;col++){
    const id=srcIndex(row,col), k=3*id, h=key(Math.floor(p[k]/size),Math.floor(p[k+1]/size),Math.floor(p[k+2]/size));
    if(!buckets.has(h))buckets.set(h,[]);
    buckets.get(h).push(id);
  }
  function threadLanding(point){
    const [x,y,z]=point.map(v=>Math.floor(v/size));
    let min=Infinity, nearest=first;
    for(let a=x-1;a<=x+1;a++)for(let b=y-1;b<=y+1;b++)for(let c=z-1;c<=z+1;c++){
      const ids=buckets.get(key(a,b,c));
      if(!ids)continue;
      for(const id of ids){
        const k=3*id, dx=p[k]-point[0],dy=p[k+1]-point[1],dz=p[k+2]-point[2];
        const d=dx*dx+dy*dy+dz*dz;if(d<min){min=d;nearest=id;}
      }
    }
    const v=nearest-first, row=Math.floor(v/(columns+1)),col=v%(columns+1);
    const l=Math.max(row-1,0),r=Math.min(row+1,rows);
    const hi=srcIndex(r,col)*3,lo=srcIndex(l,col)*3;
    const f=3*srcIndex(row,wrap(col+1,columns)),b=3*srcIndex(row,wrap(col-1,columns));
    let uu=0,uv=0,vv=0,du=0,dv=0;
    for(let d=0;d<3;d++) {
      const a=(p[hi+d]-p[lo+d])/(r-l),e=(p[f+d]-p[b+d])/2,off=point[d]-p[3*nearest+d];
      uu+=a*a;uv+=a*e;vv+=e*e;du+=off*a;dv+=off*e;
    }
    const det=Math.max(1e-15,uu*vv-uv*uv);
    const s=clamp((row+clamp((vv*du-uv*dv)/det,-1,1))/rows,0,1);
    const t=(col+clamp((uu*dv-uv*du)/det,-1,1))/columns;
    const [angle,phase]=register(t,true);
    let [i,j]=aroundHoles(angle*along,(phase+Math.acos(2*s-1)/turn)*around,true);
    i=wrap(i,along);j=wrap(j,around);
    const i0=Math.floor(i),j0=Math.floor(j),a=i-i0,beta=j-j0;
    const idx=(u,w)=>vertices[(u%along)*around+(w%around)];
    const ids=[idx(i0,j0),a>=beta?idx(i0+1,j0):idx(i0,j0+1),idx(i0+1,j0+1)];
    const weights=[1-Math.max(a,beta),Math.abs(a-beta),Math.min(a,beta)];
    // Exactly on a hole border the zero-weight corner can be excised.
    const nearestValid=ids.find(id=>id>=0);
    const sample=buffer=>[0,1,2].map(d=>ids.reduce((sum,id,k)=>sum+weights[k]*buffer[3*(id<0?nearestValid:id)+d],0));
    return {point:sample(bare.positions),normal:sample(bare.normals),color:sample(bare.colors)};
  }
  return threadLanding;
}

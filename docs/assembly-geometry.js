import {prepareBody} from './assembly-body.js?v=identity-1';
import {seedSleeve} from './assembly-rim.js?v=identity-1';
import {prepareAssemblyWire} from './assembly-wire.js?v=identity-1';
import {unifiedStationIds} from './unified-geometry.js?v=identity-1';

const eased=(start,end,t)=>{
  const u=Math.max(0,Math.min(1,(t-start)/(end-start)));
  return u*u*(3-2*u);
};
const mix=(a,b,t)=>a+(b-a)*t;
export const assemblyPhases=t=>({
  context:1-eased(.012,.30,t),form:eased(.30,.97,t),seat:eased(.43,.81,t),
  detail:eased(.38,.75,t),threads:eased(.44,.86,t),inlay:eased(.45,.72,t)
});

// Each of the four carriers has an explicit correspondence. The cloth
// provides the complete band. Each illustrated place supplies its own sleeve.
// All teaching models contract at their original stations before the assembly.
export function createAssemblyGeometry(open,bare) {
  const first=open.positions.length/3, offset=open.indices.length, baseCount=bare.positions.length/3;
  const count=baseCount+bare.portraitSites.reduce((sum,s)=>sum+s.columns,0);
  const indices=new Uint32Array(offset+bare.indices.length);
  indices.set(open.indices);
  for(let i=0;i<bare.indices.length;i++)indices[offset+i]=first+bare.indices[i];
  const n=3*count;
  const start=new Float32Array(n), startNormal=new Float32Array(n),startColor=new Float32Array(n);
  const end=new Float32Array(n),endNormal=new Float32Array(n),endColor=new Float32Array(n);
  end.set(bare.positions);endNormal.set(bare.normals);endColor.set(bare.colors);
  const mesh={positions:new Float32Array(first*3+n),normals:new Float32Array(first*3+n),
    colors:new Float32Array(first*3+n),indices,paths:[],anchors:[],portraitTargets:{}};
  mesh.normals.set(open.normals);mesh.colors.set(open.colors);
  function seed(id,p,no,c){
    const k=3*id;start.set(p,k);startNormal.set(no,k);startColor.set(c,k);
  }
  const landThread=prepareBody(open,bare,seed);
  const roots=new Map(), sites=new Map(), gaps=new Float32Array(n);
  let next=baseCount;
  for(const site of bare.portraitSites){
    const src=open.portraitSites.find(s=>s.id===site.id), copies=new Map();
    roots.set(site.id,copies);
    const deltas=[];
    const sleeve=seedSleeve(open,src,bare,site,(row,col,id,p,no,color)=>{
      if(!row){
        const copy=next++;copies.set(id,copy);
        end.set(end.subarray(3*id,3*id+3),3*copy);
        endNormal.set(endNormal.subarray(3*id,3*id+3),3*copy);
        endColor.set(endColor.subarray(3*id,3*id+3),3*copy);
        // The hole starts as a point on the ribbon; its matching hoop
        // remains open. Seat the sleeve's root on that opening as it grows.
        deltas[col]=p.map((x,d)=>start[3*id+d]-x);
        id=copy;
      }
      const influence=1-eased(0,Math.max(2,site.lip*.36),row);
      gaps.set(deltas[col].map(v=>v*influence),3*id);
      seed(id,p,no,color);
    });
    for(let i=site.start;i<site.start+site.columns*6;i++){
      const copy=copies.get(bare.indices[i]);
      if(copy!==undefined)indices[offset+i]=first+copy;
    }
    sites.set(src.path,{src,site,sleeve});
  }
  const targetVertex=(v,id)=>roots.get(id)?.get(v)??v;
  const weave=open.portraitWeave, surfaceEnd=weave.first+(weave.rows+1)*(weave.columns+1);
  const trace=new Set(weave.tracePaths), sourcePaths=[], chunks=[];
  // Every source vertex keeps its actual initial coordinate. A wire has a
  // persistent centerline correspondence even as its raised relief closes.
  const landing=new Float32Array(open.positions.length);
  const leadByPath=new Map(open.assemblyLeads.map(s=>[s.path,s]));
  let begin=0, firstPath=0;
  function context(a,b,center){
    chunks.push({from:a,to:b,kind:'context',center});
  }
  function centerOf(points){
    const out=[0,0,0];
    for(const p of points)for(let d=0;d<3;d++)out[d]+=p[d]/points.length;
    return out;
  }
  for(const part of open.assemblyParts){
    if(part.id==='weave'){
      const center=open.stationBounds[unifiedStationIds.indexOf('weave')].center;
      chunks.push({from:begin,to:surfaceEnd,kind:'surface',center});
      let cursor=surfaceEnd;
      for(let i=firstPath;i<part.pathEnd;i++){
        const p=open.paths[i], mark=sites.get(i);
        const rings=p.points.length-(p.closed?1:0), endVertex=cursor+rings*6;
        if(trace.has(i)){
          const center=centerOf(p.points);
          context(cursor,endVertex,center);sourcePaths[i]={kind:'context',center};
        }else{
          const points=new Float32Array(3*p.points.length);
          const dye=new Float32Array(points.length), sink=new Float32Array(points.length);
          for(let j=0;j<p.points.length;j++){
            const material=mark?null:landThread(p.points[j]);
            const result=mark?mark.sleeve.rimPoint(j%rings):material.point;
            if(material){
              dye.set(material.color,3*j);
              sink.set(material.normal.map(n=>n*.022),3*j);
            }
            points.set(result,3*j);
            if(j<rings)for(let k=0;k<6;k++)landing.set(result,3*(cursor+6*j+k));
          }
          const kind=mark?'site':'thread';
          sourcePaths[i]={kind,to:points,sink};
          chunks.push({from:cursor,to:endVertex,kind,path:p,dye,sink});
        }
        cursor=endVertex;
      }
    }else if(part.id==='leads'){
      for(let i=firstPath;i<part.pathEnd;i++){
        const center=centerOf(open.paths[i].points), span=leadByPath.get(i);
        context(span.first,span.end,center);sourcePaths[i]={kind:'context',center};
      }
    }else{
      const center=open.stationBounds[unifiedStationIds.indexOf(part.id)].center;
      context(begin,part.end,center);
      for(let i=firstPath;i<part.pathEnd;i++)sourcePaths[i]={kind:'context',center};
    }
    begin=part.end;firstPath=part.pathEnd;
  }
  for(const key of Object.keys(open.portraitTargets))mesh.portraitTargets[key]=[0,0,0];
  const p=mesh.positions, normals=mesh.normals, colors=mesh.colors;
  const shift=first*3;
  let wire,previous,phase;
  Object.defineProperty(mesh,'assemblyWire',{get(){
    if(!wire){wire=prepareAssemblyWire(open,bare,mesh,sourcePaths,targetVertex,first);wire.update(phase);}
    return wire;
  }});

  function drawSource(form){
    for(const chunk of chunks){
      const {from,to,kind,center}=chunk;
      if(kind==='context'){
        const s=phase.context;
        for(let v=from;v<to;v++)for(let d=0;d<3;d++){
          const k=v*3+d;p[k]=s===1?open.positions[k]:mix(center[d],open.positions[k],s);
        }
      }else if(!form){
        p.set(open.positions.subarray(3*from,3*to),3*from);
        if(kind==='thread')colors.set(open.colors.subarray(3*from,3*to),3*from);
      }else if(kind==='surface'){
        for(let v=from;v<to;v++)p.set(center,v*3);
      }else if(kind==='site'){
        // The sleeve is now the exact retessellated marker tube. Retire
        // the old tube triangles onto their own centerline.
        for(let v=from;v<to;v++){
          const ring=Math.floor((v-from)/6), c=chunk.path.points[ring];
          for(let d=0;d<3;d++){const k=3*v+d;p[k]=mix(c[d],landing[k],form);}
        }
      }else{
        for(let v=from;v<to;v++){
          const ring=Math.floor((v-from)/6), c=chunk.path.points[ring];
          for(let d=0;d<3;d++){
            const k=3*v+d;
            // Bury the narrowing strand as its color joins the cloth.
            // Leaving two nearly coincident thin surfaces sparkles on orbit.
            p[k]=mix(c[d],landing[k],form)+(open.positions[k]-c[d])*(1-phase.detail)-chunk.sink[3*ring+d]*phase.inlay;
            colors[k]=mix(open.colors[k],chunk.dye[3*ring+d],phase.inlay);
          }
        }
      }
    }
  }
  const area=new Float32Array(n);
  function drawSurface(){
    const t=phase.form, attach=(1-t)*phase.seat;
    if(!t){p.fill(0,shift);normals.fill(0,shift);colors.fill(0,shift);return;}
    if(t===1){p.set(end,shift);normals.set(endNormal,shift);colors.set(endColor,shift);return;}
    for(let k=0;k<n;k++){
      p[shift+k]=mix(start[k],end[k],t)+gaps[k]*attach;
      colors[shift+k]=mix(startColor[k],endColor[k],t);
    }
    area.fill(0);
    for(let i=offset;i<indices.length;i+=3){
      const a=3*indices[i],b=3*indices[i+1],c=3*indices[i+2];
      const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
      const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];
      const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u;
      for(let j=0;j<3;j++){
        const k=3*(indices[i+j]-first);area[k]+=nx;area[k+1]+=ny;area[k+2]+=nz;
      }
    }
    const shape=eased(0,.12,t), weld=eased(.77,1,t);
    for(let v=0;v<count;v++){
      const k=3*v,x=area[k],y=area[k+1],z=area[k+2],len=Math.sqrt(x*x+y*y+z*z)||1;
      // The flattened ribbon has two copies with opposite winding. Choose
      // a consistent hemisphere before interpolation so its normal never
      // passes through zero as the two faces open.
      const sign=startNormal[k]*x+startNormal[k+1]*y+startNormal[k+2]*z<0?-1:1;
      const endSign=endNormal[k]*x+endNormal[k+1]*y+endNormal[k+2]*z<0?-1:1;
      for(let d=0;d<3;d++)normals[shift+k+d]=mix(mix(startNormal[k+d]*sign,area[k+d]/len,shape),endSign*endNormal[k+d],weld);
    }
  }
  function sample(t){
    if(t<=0)return open;
    if(t>=1)return bare;
    if(t===previous)return mesh;
    previous=t;phase=assemblyPhases(t);
    drawSource(phase.form);drawSurface();
    const tracked=mesh.portraitTargets.weave;
    const at=phase.form?shift+3*bare.portraitGrid.track:3*weave.track;
    tracked[0]=p[at];tracked[1]=p[at+1];tracked[2]=p[at+2];
    for(const {src,sleeve} of sites.values()){
      const point=mesh.portraitTargets[src.id], lip=sleeve.lipVertices;
      if(!phase.form){for(let d=0;d<3;d++)point[d]=src.center[d];continue;}
      point.fill(0);
      for(const vertex of lip){
        const k=shift+3*vertex;
        point[0]+=p[k];point[1]+=p[k+1];point[2]+=p[k+2];
      }
      for(let d=0;d<3;d++)point[d]/=lip.length;
    }
    if(wire)wire.update(phase);
    return mesh;
  }
  return {sample};
}

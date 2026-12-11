import {portraitSites} from './portrait-sites.js?v=identity-1';

// One possible three-dimensional portrait: a turning annular skin with three
// tubular openings. All visible relief belongs to the same indexed surface.
const turn = 2*Math.PI;
const {sin, cos} = Math;
const along = 288, around = 96;
const plus = (p,q) => p.map((v,i)=>v+q[i]);
const minus = (p,q) => p.map((v,i)=>v-q[i]);
const times = (p,s) => p.map(v=>v*s);
const dot = (p,q) => p.reduce((a,v,i)=>a+v*q[i],0);
const cross = (p,q) => [p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];
const unit = p => times(p,1/(Math.hypot(...p)||1));
const mix = (p,q,s) => p.map((v,i)=>v+(q[i]-v)*s);
const ease = x => x*x*(3-2*x);
const wrap = (x,n) => (x%n+n)%n;
const centered = (x,n) => wrap(x+n/2,n)-n/2;
const deep = [.065,.265,.255], light = [.40,.67,.56], copper = [.72,.48,.25];

function frame(t) {
  const c=cos(t), s=sin(t);
  const center=[1.62*c+.065*sin(2*t), 1.05*s+.075*cos(2*t+.6), -.56*s+.12*sin(2*t-.25)];
  const tangent=unit([-1.62*s+.13*cos(2*t),1.05*c-.15*sin(2*t+.6),-.56*c+.24*cos(2*t-.25)]);
  const lift=unit(cross([c,s,0],tangent)), radial=cross(tangent,lift);
  const twist=t+.38+.44*sin(2*t-.5);
  return {
    center,
    wide:plus(times(radial,cos(twist)),times(lift,sin(twist))),
    thin:minus(times(lift,cos(twist)),times(radial,sin(twist))),
    a:.50+.08*cos(t-.75), b:.205+.035*sin(2*t+.4)
  };
}

function skin(f,t,v) {
  const across=cos(v), up=sin(v);
  const normal=unit(plus(times(f.wide,across/f.a),times(f.thin,up/f.b)));
  const warp=10*v-2*t+.63*sin(t+v), weft=36*t+.55*sin(2*v+t);
  const crest=(.5+.5*cos(warp))**3;
  const pick=(.5+.5*cos(weft))**4;
  const over=.5+.5*cos(warp/2)*cos(weft/2);
  const height=.019*crest+.011*pick*(1-.67*crest*over);
  const point=plus(plus(f.center,plus(times(f.wide,f.a*across),times(f.thin,f.b*up))),times(normal,height));
  const thread=.18+.53*crest+.17*pick*(1-.5*crest)+.07*cos(v-t);
  const selvage=(.5+.5*cos(v-1.9+.25*sin(t)))**32 * crest;
  return {point,normal,color:mix(mix(deep,light,thread),copper,.65*selvage)};
}

const ports = [
  {id:'A',i:99, u:13, v:16, direction:[-.30,.81,.53], length:1.08, radius:.235, bend:.24},
  {id:'B',i:183,u:14, v:16, direction:[-.78,-.28,.55],length:.98, radius:.255, bend:-.26},
  {id:'C',i:9,  u:13, v:17, direction:[.88,.03,.48],  length:1.06,radius:.21,  bend:.20}
];

function locatePort(port) {
  const t=turn*port.i/along, f=frame(t), axis=unit(port.direction);
  let high=-Infinity, j=0;
  for(let k=0;k<around;k++) {
    const alignment=dot(skin(f,t,turn*k/around).normal,axis);
    if(alignment>high){high=alignment;j=k;}
  }
  return {...port,j,axis};
}

let cached;
export function buildBareGeometry() {
  if(cached)return cached;
  const positions=[], colors=[], indices=[], paths=[];
  const holes=ports.map(locatePort);
  const vertices=new Int32Array(along*around).fill(-1);
  function vertex(p,color) {
    const id=positions.length/3;
    positions.push(...p); colors.push(...color);
    return id;
  }
  const point=id=>positions.slice(3*id,3*id+3);
  function quad(a,b,c,d){indices.push(a,b,c,a,c,d);}
  const grid=(i,j)=>vertices[wrap(i,along)*around+wrap(j,around)];
  function inHole(i,j) {
    return holes.some(h=>Math.abs(centered(i-h.i,along))<h.u && Math.abs(centered(j-h.j,around))<h.v);
  }
  for(let i=0;i<along;i++){
    const t=turn*i/along, f=frame(t);
    for(let j=0;j<around;j++){
      if(inHole(i,j))continue;
      const {point:p,color}=skin(f,t,turn*j/around);
      vertices[i*around+j]=vertex(p,color);
    }
  }
  // Record the longitudinal bands and throat collars before their shared borders
  // disappear into the final mesh. The exploded assembly can open those seams again.
  const bandOffsets=new Uint32Array(along+1), throatOffsets=[];
  for(let i=0;i<along;i++){
    for(let j=0;j<around;j++){
      if(!inHole(i+.5,j+.5))quad(grid(i,j),grid(i+1,j),grid(i+1,j+1),grid(i,j+1));
    }
    bandOffsets[i+1]=indices.length;
  }

  // The wireframe fallback follows the sampled skin. A row encountering an
  // excised patch breaks there; it never bridges a hole or its throat.
  function path(ids,color,radius) {
    if(ids.length>1)paths.push({points:ids.map(point),color,radius});
  }
  function gridLine(count,at,color,radius) {
    let run=[];
    for(let n=0;n<=count;n++){
      const id=at(n);
      if(id>=0)run.push(id);
      else{path(run,color,radius);run=[];}
    }
    path(run,color,radius);
  }
  for(let j=0;j<around;j+=4)gridLine(along,i=>grid(i,j),j%12===0?light:[.22,.47,.43],.0085);
  for(let i=0;i<along;i+=6)gridLine(around,j=>grid(i,j),[.18,.40,.36],.0065);

  let rim, placeA;
  const marks=[];
  for(const h of holes) {
    throatOffsets.push(indices.length);
    const firstPath=paths.length;
    const color=portraitSites.find(mark=>mark.id===h.id).color;
    // Walk the rim counterclockwise in parameter space. These existing
    // vertices weld the throat to the sheet with no overlapping caps.
    const border=[];
    for(let x=-h.u;x<h.u;x++)border.push([x,-h.v]);
    for(let y=-h.v;y<h.v;y++)border.push([h.u,y]);
    for(let x=h.u;x>-h.u;x--)border.push([x,h.v]);
    for(let y=h.v;y>-h.v;y--)border.push([-h.u,y]);
    const root=border.map(([x,y])=>grid(h.i+x,h.j+y));
    const t0=turn*h.i/along, v0=turn*h.j/around, f=frame(t0);
    const origin=skin(f,t0,v0);
    const forward=unit(minus(skin(frame(t0+.004),t0+.004,v0).point,skin(frame(t0-.004),t0-.004,v0).point));
    const across=unit(minus(forward,times(h.axis,dot(forward,h.axis))));
    const up=cross(h.axis,across);
    const transition=6, count=42, rings=[root];
    function join(row) {
      const previous=rings.at(-1);
      for(let k=0;k<row.length;k++){
        const next=(k+1)%row.length;
        quad(previous[k],previous[next],row[next],row[k]);
      }
      rings.push(row);
    }
    // First round off the rectangular parameter patch while remaining exactly
    // on the original body. Displacement starts on the resulting ellipse.
    for(let ring=1;ring<=transition;ring++){
      const blend=ring/transition;
      const row=border.map(([x,y])=>{
        const th=Math.atan2(y/h.v,x/h.u);
        const t=t0+turn/along*((1-blend)*x+blend*.94*h.u*cos(th));
        const v=v0+turn/around*((1-blend)*y+blend*.94*h.v*sin(th));
        const material=skin(frame(t),t,v);
        return vertex(material.point,material.color);
      });
      join(row);
    }
    const forwardCurl=[0,0,.20];
    let endAxis;
    const endRadials=[], endColors=[];

    for(let ring=1;ring<=count;ring++) {
      const s=ring/count, blend=ease(s);
      const center=plus(origin.point,plus(times(h.axis,h.length*s),plus(times(across,h.bend*s*s),times(forwardCurl,s*s*s))));
      const tipAxis=unit(plus(times(h.axis,h.length),plus(times(across,2*h.bend*s),times(forwardCurl,3*s*s))));
      const side=unit(cross(up,tipAxis));
      const span=unit(cross(tipAxis,side));
      const lip=ease(Math.max(0,(s-.70)/.30));
      const radius=h.radius*(1.07-.34*sin(Math.PI*s)+.18*lip);
      const twist=.36*sin(Math.PI*s)+.21*s;
      const flare=.010*Math.exp(-Math.pow((1-s)/.045,2));
      const row=[];
      for(const [x,y] of border) {
        const theta=Math.atan2(y/h.v,x/h.u);
        const t=t0+turn/along*h.u*cos(theta)*(.94-.62*s);
        const v=v0+turn/around*h.v*sin(theta)*(.94-.62*s);
        const material=skin(frame(t),t,v);
        const flute=(.5+.5*cos(15*theta-3*s))**3;
        const r=radius+.01*flute+flare;
        const radial=plus(times(side,cos(theta+twist)),times(span,sin(theta+twist)));
        const bell=plus(center,times(radial,r));
        const portsColor=mix(mix(deep,light,.33+.47*flute),color,.82*lip);
        row.push(vertex(mix(material.point,bell,blend),mix(material.color,portsColor,blend)));
        if(ring===count){endRadials.push(radial);endColors.push(portsColor);}
      }
      join(row);
      if(ring===count)endAxis=tipAxis;
      if(ring%5===0||ring===count)path([...row,row[0]],ring===count?color:[.24,.47,.42],ring===count?.011:.0065);
    }
    // Turn the very same mesh over the rounded lip, then back down the
    // inner wall. The only free edge is recessed inside the throat.
    const outer=rings.at(-1), lip=rings.length-1;
    const center=[0,0,0];
    for(const id of outer) {
      const p=point(id);
      for(let d=0;d<3;d++)center[d]+=p[d]/outer.length;
      if(!rim || p[2]>rim[2])rim=p;
      if(h.id==='A' && (!placeA || p[2]>placeA[2]))placeA=p;
    }
    const thickness=.022;
    for(let k=1;k<=12;k++){
      const angle=Math.PI*Math.min(k,6)/6;
      const inside=Math.max(0,k-6)/6;
      const dr=thickness*(1-cos(angle))+.031*inside;
      const axial=thickness*sin(angle)-.165*inside;
      const row=outer.map((id,j)=>{
        const p=plus(minus(point(id),times(endRadials[j],dr)),times(endAxis,axial));
        const depth=.35*(1-cos(angle))/2+.65*inside;
        return vertex(p,mix(endColors[j],[.052,.19,.17],depth));
      });
      join(row);
      if(k===6 || k===12)path([...row,row[0]],k===6?color:deep,.007);
    }
    for(let k=0;k<root.length;k+=4)path(rings.map(r=>r[k]),light,.0075);
    marks.push({id:h.id,start:throatOffsets.at(-1),columns:root.length,rows:rings.length-1,lip,
      i:h.i,j:h.j,u:h.u,v:h.v,color,center,path:firstPath,pathEnd:paths.length});
  }
  throatOffsets.push(indices.length);
  const normals=new Float32Array(positions.length);
  for(let i=0;i<indices.length;i+=3) {
    const a=3*indices[i], b=3*indices[i+1], c=3*indices[i+2];
    const abX=positions[b]-positions[a], abY=positions[b+1]-positions[a+1], abZ=positions[b+2]-positions[a+2];
    const acX=positions[c]-positions[a], acY=positions[c+1]-positions[a+1], acZ=positions[c+2]-positions[a+2];
    const nx=abY*acZ-abZ*acY, ny=abZ*acX-abX*acZ, nz=abX*acY-abY*acX;
    for(const offset of [a,b,c]) {
      normals[offset]+=nx; normals[offset+1]+=ny; normals[offset+2]+=nz;
    }
  }
  for(let i=0;i<normals.length;i+=3){
    const n=unit(normals.subarray(i,i+3)); normals.set(n,i);
  }
  const a=marks[0], track=grid(a.i,a.j+around/2);
  const portraitGrid={along,around,vertices,track};
  const portraitTargets=Object.fromEntries(marks.map(mark=>[mark.id,mark.center]));
  portraitTargets.weave=point(track).map(Math.fround);
  cached={bandOffsets,throatOffsets,portraitGrid,portraitSites:marks,portraitTargets,positions:new Float32Array(positions), colors:new Float32Array(colors), normals,
    indices:new Uint32Array(indices),paths,anchors:[],tourTargets:{rim,placeA},defaultView:{yaw:-.08,pitch:.05}};
  return cached;
}

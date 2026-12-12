// The wire paths are a spatial index of worked examples. A solid connection has
// an explicit common parameter or calculation. Dashed bridges are analogies.
import {portraitSites} from './portrait-sites.js?v=cover-1';
import {SceneMesh} from './base-geometry.js?v=cover-1';
import {buildGeometry} from './geometry.js?v=cover-1';
import {periodRatio} from './legendre.js';
import {pendulumSample} from './pendulum.js?v=cover-1';
import {principleModel} from './principles.js?v=cover-1';
import {wittReading} from './arithmetic-digits.js';
import {frobeniusProbe} from './frobenius.js';
import {createUnifiedFiber, drawUnifiedFiber} from './unified-projection.js?v=cover-1';

export const unifiedStationIds = [
  'weave', 'shell', 'classical', 'primes', 'fiber', 'quotient', 'frobenius', 'pendulum', 'jets'
];
const stations = new Set(unifiedStationIds);
const turn = 2 * Math.PI;
const {sin, cos} = Math;
const paint = {
  shade: [.060,.105,.125], shell: [.055,.115,.145], grid: [.19,.32,.37], rim: [.50,.63,.64],
  teal: [.20,.74,.67], aqua: [.34,.90,.80], ivory: [.80,.87,.80],
  copper: [.98,.51,.31], amber: [1,.77,.38], palm: [.14,.39,.37]
};
const coreCenter = [-.99,.04,-.07];
const shellCenter = [-.06,.02,-.33], radii = [2.51,1.62,1.26];
const fiberCenter = [1.24,.10,.68], quotientCenter = [1.03,1.59,-.06];
const fiberScale = .82, quotientScale = .52;
const {triple,places} = principleModel(0);
const [a,,c] = triple;
const lambda = a/c;
const tau = periodRatio(lambda);
const add = (p,q) => p.map((s,i)=>s+q[i]);
const sub = (p,q) => p.map((s,i)=>s-q[i]);
const scale = (p,k) => p.map(s=>s*k);
const mix = (p,q,t) => p.map((s,i)=>s+(q[i]-s)*t);
const unit = p => scale(p,1/(Math.hypot(...p)||1));
const cross = (p,q) => [p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];
const sample = (n,fn) => Array.from({length:n+1},(_,i)=>fn(i/n));
const dot = (p,q) => p.reduce((total,s,i)=>total+s*q[i],0);
const framePoint = (origin,axis1,axis2,u,v) => add(origin,add(scale(axis1,u),scale(axis2,v)));
function ring(mesh,center,x,y,r,color,width=.012,n=32) {
  mesh.wire(sample(n,t=>framePoint(center,x,y,r*cos(turn*t),r*sin(turn*t))),color,width,true);
}
function circle(mesh,center,normal,r,color,width) {
  const side=unit(cross(normal,Math.abs(normal[2])<.8?[0,0,1]:[0,1,0]));
  ring(mesh,center,side,unit(cross(normal,side)),r,color,width);
}
function shaded(color,selected,...ids) {
  return selected==='whole'||ids.includes(selected) ? color : mix(color,paint.shade,.77);
}
function bezier(p0,p1,p2,p3,t) {
  const s=1-t;
  return p0.map((v,i)=>s*s*s*v+3*s*s*t*p1[i]+3*s*t*t*p2[i]+t*t*t*p3[i]);
}
function connect(mesh,points,kind,selected,from,to,lo=0,hi=1) {
  const color=shaded(paint[kind],selected,from,to);
  const active=selected===from || selected===to;
  const width=(active ? .030 : .022)*(kind==='copper'?.88:1);
  const first=mesh.positions.length/3, path=mesh.paths.length;
  mesh.wire(points,color,width);
  (mesh.assemblyLeads ??= []).push({first,end:mesh.positions.length/3,path,from,to,lo,hi});
}

// Space dashes by distance so the same material reads at both long and short contacts.
function proposed(mesh,controls,selected,from,to) {
  const points=sample(36,t=>bezier(...controls,t));
  const lengths=[0];
  for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+Math.hypot(...sub(points[i],points[i-1])));
  const length=lengths.at(-1), count=Math.max(2,Math.round(length/.11));
  function pointAt(distance) {
    const i=lengths.findIndex(sum=>sum>=distance);
    if(i<=0)return i===0?points[0]:points.at(-1);
    return mix(points[i-1],points[i],(distance-lengths[i-1])/(lengths[i]-lengths[i-1]));
  }
  for(let i=0;i<count;i++){
    const lo=(i+(i===0?0:.17))/count, hi=(i+(i===count-1?1:.83))/count;
    connect(mesh,sample(3,t=>pointAt(length*(lo+(hi-lo)*t))),'copper',selected,from,to,lo,hi);
  }
}

function fabricSpace(p){
  const angle=-.14, k=.61;
  return add(coreCenter,[k*(p[0]*cos(angle)-p[1]*sin(angle)),k*(p[0]*sin(angle)+p[1]*cos(angle)),k*p[2]]);
}
let sourcePaths;
function fabric(mesh,selected,showConjecture) {
  if(!sourcePaths) {
    // Use the warp coordinates of the same band as the introductory sculpture.
    // Its local deformations are demonstrated separately in the classical view.
    sourcePaths=buildGeometry({orders:[0,0,0],sites:false}).paths;
  }
  const warps=sourcePaths.filter(p=>p.closed).slice(0,-1);
  const steps=warps[0].points.length-1;
  function warp(j,k){return fabricSpace(warps[j].points[(k+steps)%steps]);}
  // A subdued textile underside makes the twist legible between the threads.
  const rows=warps.length-1, columns=104;
  const first=mesh.positions.length/3;
  mesh.surface(rows,columns,(s,t)=>{
    const j=Math.round(s*(warps.length-1)), k=Math.round(t*steps);
    const across=sub(warp(Math.min(j+1,warps.length-1),k),warp(Math.max(0,j-1),k));
    const along=sub(warp(j,k+1),warp(j,k-1));
    const normal=unit(cross(across,along));
    return {point:add(warp(j,k),scale(normal,-.012)),normal};
  },shaded([.095,.29,.27],selected,'weave'));
  const trace=sourcePaths.at(-1), tracePaths=[];
  const anchor=warp(2*Math.floor(warps.length/4),5*Math.round(steps*.54/5));
  let crossIndex=0;
  for(const [i,path] of sourcePaths.entries()) {
    if(path.closed && i%2 && path!==trace)continue;
    if(!path.closed && crossIndex++%3)continue;
    const stride=path.closed?5:6;
    const points=path.points.filter((_,j)=>j%stride===0||j===path.points.length-1).map(fabricSpace);
    if(path===trace){
      if(showConjecture){
        const color=shaded(paint.copper,selected,'weave');
        for(let j=0;j+3<points.length;j+=5){
          tracePaths.push(mesh.paths.length);
          mesh.wire(points.slice(j,j+4),color,.013);
        }
      }
    }else{
      const color=path.closed ? [.30,.56,.52] : [.41,.65,.59];
      mesh.wire(points,shaded(color,selected,'weave'),path.closed?.010:.011,path.closed);
    }
  }
  // The rings sit at the same three coordinates used by the woven portrait
  // and its shell lesson. Their centers and edges remain part of the weave
  // even when the surrounding scaffold is hidden.
  const marks=portraitSites.map(({id,along,across,color})=>{
    const k=Math.round(along*steps), j=Math.round(across*rows);
    const tangent=unit(sub(warp(j,k+1),warp(j,k-1)));
    const acrossBand=unit(sub(warp(j+1,k),warp(j-1,k)));
    const normal=unit(cross(acrossBand,tangent));
    if(normal[2]<0)for(let i=0;i<3;i++)normal[i]*=-1;
    const center=add(warp(j,k),scale(normal,.023));
    const first=mesh.positions.length/3, path=mesh.paths.length;
    ring(mesh,center,tangent,cross(normal,tangent),.117,color,.018);
    return {id,along,across,color,center,first,end:mesh.positions.length/3,path};
  });
  // Opposite A across the ribbon, this intact patch can be tracked past its opening.
  const a=marks[0], track=first+Math.round((1-a.across)*rows)*(columns+1)+Math.round(a.along*columns);
  return {anchor,marks,portraitWeave:{first,rows,columns,track,tracePaths}};
}

function shellPoint(phi,theta) {
  // An elliptical cut along a shallow oblique plane leaves the front open.
  const x=sin(theta)*cos(phi), y=sin(theta)*sin(phi), z=cos(theta);
  const tilt=.17;
  const p=[radii[0]*x,radii[1]*(y*cos(tilt)-z*sin(tilt)),radii[2]*(y*sin(tilt)+z*cos(tilt))];
  return add(shellCenter,p);
}
function shell(mesh,selected) {
  const back=.85*Math.PI, opening=1.38;
  const start=1.49, end=4.54;
  const grid=shaded(paint.grid,selected,'shell'), rim=shaded(paint.rim,selected,'shell');
  const arc=(fraction,theta)=>shellPoint(start+(end-start)*fraction,theta);
  const face=(phi,theta)=>{
    const point=shellPoint(phi,theta);
    return {point,normal:unit(cross(sub(shellPoint(phi+.001,theta),point),sub(point,shellPoint(phi,theta+.001))))};
  };
  // Lay open one sector of the bowl. Its continuous rolled lip frames the weave;
  // narrow separated gores let its thread endpoints be seen through the back.
  mesh.surface(72,4,(u,v)=>face(start+(end-start)*u,opening+.080*v),shaded([.26,.37,.39],selected,'shell'));
  for(const theta of [opening,opening+.08])mesh.wire(sample(78,t=>arc(t,theta)),rim,theta===opening?.019:.011);
  for(let i=0;i<=8;i++){
    const f=i/8,phi=start+(end-start)*f;
    const width=(i===0||i===8)?.036:.018;
    mesh.surface(24,3,(u,v)=>face(phi+(v-.5)*width,opening+(back-opening)*u),shaded(paint.shell,selected,'shell'));
    mesh.wire(sample(24,t=>shellPoint(phi,opening+(back-opening)*t)),grid,.011);
  }
  for(const theta of [1.88,2.34,back])mesh.wire(sample(72,t=>arc(t,theta)),grid,.010);
  const patches=[shellPoint(2.28,opening),shellPoint(3.97,opening),shellPoint(start,back)];
  for(const p of patches){
    const n=unit(sub(p,shellCenter));
    circle(mesh,p,n,.072,grid,.010);
    mesh.ball(p,.030,rim);
  }
  return patches;
}

// Each set of three orders sits in its own curved measuring strip. Its rolled
// edge shares the profile of the shell's lip while leaving the dashed gap visible.
function mountingStrip(mesh,bases,selected,id) {
  const [a,b,c]=bases, middle=sub(scale(b,2),scale(add(a,c),.5));
  const at=t=>add(add(scale(a,(1-t)**2),scale(middle,2*t*(1-t))),scale(c,t*t));
  const color=shaded([.29,.40,.39],selected,id);
  mesh.surface(25,12,(u,v)=>{
    const t=u*1.16-.08, axis=unit(sub(at(t+.001),at(t-.001)));
    const up=unit(cross([0,0,1],axis)), forward=cross(axis,up);
    const normal=add(scale(up,cos(turn*v)),scale(forward,sin(turn*v)));
    return {point:add(at(t),add(scale(up,.027*cos(turn*v)),scale(forward,.105*sin(turn*v)))),normal};
  },color);
  const lip=sample(32,t=>add(at(t*1.16-.08),[0,0,.098]));
  mesh.wire(lip,shaded(paint.rim,selected,id),.009);
  return lip;
}
function classical(mesh,selected) {
  const metal=shaded(paint.ivory,selected,'classical');
  const bases=[[-1.73,1.75,-.07],[-1.28,1.94,-.01],[-.80,2.03,.03]];
  mountingStrip(mesh,bases,selected,'classical');
  [1,1,-2].forEach((order,i)=>{
    const p=bases[i], axis=unit([-.62+.18*i,.90,.16]);
    const color=shaded(order>0?paint.teal:paint.copper,selected,'classical');
    const top=add(p,scale(axis,.20*order));
    circle(mesh,p,axis,.113,metal,.013);
    for(let j=1;j<=Math.abs(order);j++)circle(mesh,mix(p,top,j/Math.abs(order)),axis,.078,color,.018);
    const side=unit([axis[1],-axis[0],0]), forward=cross(axis,side);
    mesh.surface(6,23,(u,v)=>{
      const normal=add(scale(side,cos(turn*v)),scale(forward,sin(turn*v)));
      return {point:add(mix(p,top,u),scale(normal,.065+.025*cos(.5*Math.PI*u))),normal};
    },shaded(mix(order>0?paint.teal:paint.copper,paint.shade,.48),selected,'classical'));
    for(let k=0;k<3;k++){
      const normal=add(scale(side,cos(k*turn/3)),scale(forward,sin(k*turn/3)));
      mesh.wire([add(p,scale(normal,.09)),add(top,scale(normal,.065))],color,.008);
    }
  });
  return bases[1];
}

function primeContacts(mesh,selected) {
  const bases=[[-1.58,-1.42,.18],[-1.20,-1.62,.25],[-.79,-1.74,.32]];
  const strip=mountingStrip(mesh,bases,selected,'primes');
  places.forEach((place,i)=>{
    const base=bases[i], n=unit([-.57+.15*i,-.92,.35]), length=.19+.048*place.depth;
    const color=shaded(paint.teal,selected,'primes');
    const tip=add(base,scale(n,length));
    mesh.wire([base,tip],color,.016);
    for(let j=0;j<place.depth;j++){
      circle(mesh,add(base,scale(n,length*(j+1)/(place.depth+1))),n,.103,color,.009);
    }
    circle(mesh,base,n,.128,shaded(paint.amber,selected,'primes'),.021);
  });
  // The triple selects λ. A single prime observation does not select the fiber.
  const parameter=strip[23];
  mesh.ball(parameter,.038,shaded(paint.amber,selected,'primes','fiber'));
  return {entry:bases[0],parameter};
}

// This is a separate branch from the shared fraction. For each of the two
// rank-21 primes, the first nonzero component of the divided displacement
// sets the hand. The inner hoop counts a second digit only where needed.
function jetComparison(mesh,selected) {
  const paintAt=color=>shaded(paint[color],selected,'jets');
  const x=unit([1,.02,-.04]), y=unit(cross([.03,.04,1],x));
  const center=[-2.80,-1.22,.48], across=[.23,-.34,.045];
  const pivot=add(center,[.02,.015,.025]);
  const gold=paintAt('amber'), rim=paintAt('rim');
  for(const [index,p] of [163,181].entries()){
    const {components}=wittReading(p,2);
    const step=components.findIndex(digit=>digit!==0);
    const hub=add(center,scale(across,index?1:-1));
    const at=(fraction,radius,lift=0)=>framePoint(add(hub,[0,0,lift]),x,y,
      radius*sin(turn*fraction),radius*cos(turn*fraction));
    // A bronze swivel in the middle carries both dials on one shaft.
    mesh.wire([pivot,hub],rim,.021);
    const metal=paintAt('teal');
    ring(mesh,hub,x,y,.32,metal,.018,80);
    if(step===1)ring(mesh,add(hub,[0,0,.035]),x,y,.235,paintAt('copper'),.017,72);
    for(let tick=0;tick<p;tick++){
      const start=at(tick/p,.336);
      mesh.wire([start,at(tick/p,tick===0?.40:tick%10===0?.377:.352)],
        tick===0?gold:rim,tick===0?.009:.003);
    }
    const dial=components[step]/p;
    const pin=at(dial,step===0?.32:.235,.052);
    const axle=at(0,0,.052);
    mesh.wire([hub,axle,pin],gold,.014);
    mesh.ball(axle,.037,gold);
    mesh.ball(pin,.030,gold);
  }
  mesh.ball(pivot,.041,gold);
  return pivot;
}

function probe(mesh,selected) {
  // A bead stands for a point, including the point at infinity, on each
  // finite-field curve. Their positions around the two loops only give a tally.
  const centers=[[2.48,.11,.48],[2.57,-.35,.55]];
  const x=[.96,.11,-.25], y=[-.04,.96,.26];
  for (const [i,d] of [1,-1].entries()) {
    const current=frobeniusProbe(a,c,7,d);
    const center=centers[i],radius=i?.16:.24;
    const color=shaded(i?paint.copper:paint.teal,selected,'frobenius');
    ring(mesh,center,x,y,radius,color,.013);
    for(let k=0;k<current.points;k++) {
      const theta=turn*k/current.points;
      // Assign the identity O to the left bead on the untwisted ring.
      const identity=d===1 && k===current.points/2;
      const bead=framePoint(center,x,y,radius*cos(theta),radius*sin(theta));
      mesh.ball(bead,identity?.043:.032,
        identity?shaded(paint.amber,selected,'frobenius','fiber','quotient'):color);
    }
  }
  const outer=framePoint(centers[0],x,y,-.24,0);
  const inner=framePoint(centers[1],x,y,0,.16);
  mesh.wire([framePoint(centers[0],x,y,0,-.24),inner],shaded(paint.ivory,selected,'frobenius'),.014);
  return outer;
}
function physical(mesh,selected) {
  const pivot=[1.22,-1.02,.53], length=.74;
  const phase=32*Math.PI/180;
  const s=pendulumSample(lambda,32);
  const bobAt=angle=>add(pivot,[length*sin(angle),-length*cos(angle),0]);
  const bob=bobAt(s.angle), color=shaded(paint.aqua,selected,'pendulum');
  const foot=[.59,-1.78,.26];
  mesh.wire(sample(32,t=>bezier(foot,[.60,-1.38,.15],[.70,-.98,.21],[1.20,-1.01,.23],t)),shaded([.37,.51,.48],selected,'pendulum'),.024);
  mesh.wire([[1.20,-1.01,.23],pivot],shaded(paint.rim,selected,'pendulum'),.023);
  mesh.wire([pivot,bob],color,.025);
  mesh.wire(sample(29,t=>bobAt(s.maxAngle*(2*t-1))),shaded(paint.teal,selected,'pendulum'),.012);
  mesh.ball(pivot,.045,color); mesh.ball(bob,.09,color);
  // On the oval shifted by the 2-torsion point τ/2, z=λ sn² U and
  // y=λ sn U cn U dn U. Set am U=π/2+phase to obtain this bob’s z and y.
  // The marked torus coordinate u=U/(2K) is a fraction of a real period.
  // Integrate the small incomplete elliptic integral by composite Simpson.
  const subdivisions=32, step=phase/subdivisions;
  let integral=0;
  for(let i=0;i<=subdivisions;i++) {
    const weight=i===0||i===subdivisions?1:i%2===0?2:4;
    integral+=weight/Math.sqrt(1-lambda*cos(i*step)**2);
  }
  return {bob,u:.5+(integral*step/3)/(Math.PI*s.periodRatio)};
}

function merge(fixed,moving,anchors) {
  const out={paths:fixed.paths.concat(moving.paths),anchors};
  for(const key of ['positions','normals','colors']) {
    out[key]=new Float32Array(fixed[key].length+moving[key].length);
    out[key].set(fixed[key]);out[key].set(moving[key],fixed[key].length);
  }
  const offset=fixed.positions.length/3;
  out.indices=new Uint32Array(fixed.indices.length+moving.indices.length);
  out.indices.set(fixed.indices);
  for(let i=0;i<moving.indices.length;i++)out.indices[fixed.indices.length+i]=moving.indices[i]+offset;
  return out;
}

function stationBounds(positions,start) {
  const lo=[Infinity,Infinity,Infinity], hi=[-Infinity,-Infinity,-Infinity];
  for(let i=start;i<positions.length;i+=3){
    for(let k=0;k<3;k++){
      lo[k]=Math.min(lo[k],positions[i+k]);
      hi[k]=Math.max(hi[k],positions[i+k]);
    }
  }
  const center=mix(lo,hi,.5);
  let radius=0;
  for(let i=start;i<positions.length;i+=3){
    radius=Math.max(radius,Math.hypot(positions[i]-center[0],positions[i+1]-center[1],positions[i+2]-center[2]));
  }
  return {center,radius};
}
function stationary(selected,showConjecture) {
  const mesh=new SceneMesh(), bounds={}, assemblyParts=[];
  const markPart=id=>assemblyParts.push({id,end:mesh.positions.length/3,pathEnd:mesh.paths.length});
  function draw(id,builder) {
    const start=mesh.positions.length;
    const result=builder(mesh,selected,showConjecture);
    bounds[id]=stationBounds(mesh.positions,start);
    markPart(id);
    return result;
  }
  const {anchor,marks,portraitWeave}=draw('weave',fabric), pads=draw('shell',shell);
  const cls=draw('classical',classical), contacts=draw('primes',primeContacts), prime=contacts.parameter;
  const jets=draw('jets',jetComparison);
  const frob=draw('frobenius',probe), {bob,u}=draw('pendulum',physical);
  const quotient=createUnifiedFiber({angle:0,center:quotientCenter,scale:quotientScale,tau:tau/3});
  drawUnifiedFiber(mesh,quotient,{highlighted:selected==='quotient',muted:selected!=='whole' && selected!=='quotient',compact:true});
  // The marked source and quotient have the same good reduction at 7:
  // 3/128 ≡ 27/32 ≡ 5. Show both specializations of the rational identity
  // when inspecting that connection. Surface inlays run from the rim to O.
  const compareReductions=selected==='quotient' || selected==='frobenius';
  let quotientOutlet;
  if(compareReductions){
    const inlay=sample(32,t=>{
      const {point,normal}=quotient.sample(.24*(1-t),-.08*(1-t));
      return add(point,scale(normal,.009*(1-t)));
    });
    quotientOutlet=inlay[0];
    mesh.wire(inlay,shaded(paint.amber,selected,'quotient','frobenius'),.009);
  }
  markPart('quotient');
  bounds.quotient={center:quotientCenter,radius:quotientScale*1.03};
  bounds.fiber={center:fiberCenter,radius:fiberScale*1.05};
  // In marked coordinates the imaginary-axis quotient carries (u,v) to (u,3v).
  const q=quotient.point(.25,3*.25);
  if(showConjecture) {
    for(const [i,mark] of marks.entries()){
      const address=pads[i];
      const strand=mesh.paths[mark.path].points;
      const gap=p=>Math.hypot(...sub(p,address));
      const tip=strand.reduce((best,p)=>gap(p)<gap(best)?p:best);
      proposed(mesh,[tip,add(mix(tip,address,.35),[0,0,.045]),mix(tip,address,.72),address],selected,'weave','shell');
    }
    proposed(mesh,[pads[0],[-1.61,1.43,.01],[-1.60,1.85,-.05],cls],selected,'shell','classical');
    proposed(mesh,[pads[1],[-1.80,-1.21,.14],[-1.75,-1.31,.15],contacts.entry],selected,'shell','primes');
  }
  if(compareReductions){
    const controls=[quotientOutlet,add(quotientOutlet,[.46,-.18,.07]),
      add(frob,[.10,.45,-.05]),frob];
    connect(mesh,sample(32,t=>bezier(...controls,t)),'amber',selected,'quotient','frobenius');
  }
  connect(mesh,sample(36,t=>bezier(prime,[-1.42,-1.48,.65],[-2.02,-1.10,.46],jets,t)),
    'amber',selected,'primes','jets');
  markPart('leads');
  return {geometry:mesh.finish(),marks,portraitWeave,assemblyParts,assemblyLeads:mesh.assemblyLeads || [],bounds:unifiedStationIds.map(id=>bounds[id]),anchor,pads,cls,prime,q,frob,bob,u,jets};
}

let cache;
export function buildUnifiedGeometry({angle=0,selected='whole',showConjecture=true}={}) {
  if(selected!=='whole' && !stations.has(selected))throw new RangeError('Choose a station in the connected model.');
  if(typeof showConjecture!=='boolean')throw new TypeError('Choose whether to display proposed links.');
  if(!cache || cache.selected!==selected || cache.showConjecture!==showConjecture) {
    cache={selected,showConjecture,...stationary(selected,showConjecture)};
  }
  const {geometry,marks,portraitWeave,assemblyParts,assemblyLeads,bounds,anchor,pads,cls,prime,q,frob,bob,u,jets}=cache;
  const fiber=createUnifiedFiber({angle,center:fiberCenter,scale:fiberScale,tau});
  const moving=new SceneMesh();
  drawUnifiedFiber(moving,fiber,{highlighted:selected==='fiber',muted:selected!=='whole' && selected!=='fiber'});
  // The bounded real oval is the real-period loop translated by τ/2.
  // Raise its centre line just enough to keep it visible on the skin.
  const energyColor=shaded(paint.aqua,selected,'fiber','pendulum');
  moving.wire(sample(72,t=>{
    const {point,normal}=fiber.sample(t,.5);
    return add(point,scale(normal,.005));
  }),energyColor,.012,true);
  const energyPoint=fiber.point(u,.5);
  moving.ball(energyPoint,.031,energyColor);
  // (λ,0) is the half-period (1+τ)/2. The reduction thread leaves the
  // identity at (0,0), which specializes to the point at infinity mod 7.
  const quotientSource=fiber.point(.25,.25);
  // Seat each lead on the nearest outer lip and continue over the surface to
  // its true algebraic endpoint. Otherwise a lead to an inner half-period
  // could disappear through the solid torus when read from the side.
  function port(gate,handle,endpoint) {
    return sample(24,t=>{
      const uv=gate.map((g,i)=>(1-t)**2*g+2*t*(1-t)*handle[i]+t*t*endpoint[i]);
      const {point,normal}=fiber.sample(...uv);
      return add(point,scale(normal,.012*(1-t)));
    });
  }
  const intake=port([.23,.63],[.13,.66],[-.5,.5]);
  const drain=port([.22,.014],[.11,.008],[0,0]);
  const energy=port([.23,.80],[.11,.76],[u-1,.5]);
  const lead=(start,c1,c2,end)=>sample(32,t=>bezier(start,c1,c2,end,t));
  function outside(trace,length) {
    return add(trace[0],scale(unit(sub(trace[0],trace[1])),length));
  }
  const goldIn=lead(prime,[.10,-2.03,.50],outside(intake,.64),intake[0]);
  const goldUp=lead(quotientSource,add(quotientSource,[0,.22,.04]),add(q,[.08,-.22,.02]),q);
  const goldOut=lead(drain[0],outside(drain,.15),[frob[0]-.07,frob[1]-.010,frob[2]+.019],frob);
  const aquaIn=lead(bob,[2.00,-1.57,.83],outside(energy,.48),energy[0]);
  // Ferrules at the three inlays mark the transition from the free lead to
  // its surface trace. Their colors follow the same evidence key as the lead.
  function ferrule(points,end,kind,station) {
    const at=end?points.length-3:2, tangent=unit(sub(points[at+1],points[at-1]));
    const color=shaded(paint[kind],selected,station,'fiber');
    const half=scale(tangent,.028);
    moving.wire([sub(points[at],half),add(points[at],half)],color,.036);
    circle(moving,points[at],tangent,.034,shaded(paint.rim,selected,station,'fiber'),.006);
  }
  ferrule(goldIn,true,'amber','primes'); ferrule(goldOut,false,'amber','frobenius');
  ferrule(aquaIn,true,'aqua','pendulum');
  // Keep the mathematical inlays finer than the external cabling. Their last
  // points remain the exact half-period, identity and real energy point.
  moving.wire(intake,shaded(paint.amber,selected,'primes','fiber'),.009);
  moving.wire(drain,shaded(paint.amber,selected,'frobenius','fiber'),.009);
  moving.wire(energy,energyColor,.010);
  const offset=geometry.positions.length/3, pathOffset=geometry.paths.length;
  const fiberEnd=offset+moving.positions.length/3, fiberPathEnd=pathOffset+moving.paths.length;
  connect(moving,goldIn,'amber',selected,'primes','fiber');
  connect(moving,goldUp,'amber',selected,'fiber','quotient');
  connect(moving,goldOut,'amber',selected,'fiber','frobenius');
  connect(moving,aquaIn,'aqua',selected,'pendulum','fiber');
  const targets=[anchor,pads[0],cls,prime,fiber.point(.24,.37),q,frob,bob,jets];
  const result=merge(geometry,moving.finish(),targets);
  result.stationBounds=bounds;
  result.portraitWeave=portraitWeave;
  result.portraitSites=marks;
  result.portraitTargets=Object.fromEntries(marks.map(mark=>[mark.id,mark.center]));
  result.portraitTargets.weave=Array.from(result.positions.subarray(3*portraitWeave.track,3*portraitWeave.track+3));
  result.tourTargets=Object.fromEntries(unifiedStationIds.map((id,i)=>[id,targets[i]]));
  result.tourTargets.placeA=geometry.paths[marks[0].path].points.reduce((a,p)=>p[2]>a[2]?p:a);
  result.assemblyParts=[...assemblyParts,{id:'fiber',end:fiberEnd,pathEnd:fiberPathEnd},
    {id:'leads',end:result.positions.length/3,pathEnd:result.paths.length}];
  result.assemblyLeads=[...assemblyLeads,...moving.assemblyLeads.map(run=>({...run,
    first:offset+run.first,end:offset+run.end,path:pathOffset+run.path}))];
  return result;
}

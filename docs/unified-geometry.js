// The wire paths are a spatial index of worked examples. A solid connection has
// an explicit common parameter or calculation. Dashed bridges are analogies.
import {SceneMesh} from './base-geometry.js';
import {buildGeometry} from './geometry.js';
import {periodRatio} from './legendre.js';
import {pendulumSample} from './pendulum.js';
import {principleModel} from './principles.js';
import {frobeniusProbe} from './frobenius.js';
import {createUnifiedFiber, drawUnifiedFiber} from './unified-projection.js';

export const unifiedStationIds = [
  'weave', 'shell', 'classical', 'primes', 'fiber', 'quotient', 'frobenius', 'pendulum'
];
const stations = new Set(unifiedStationIds);
const turn = 2 * Math.PI;
const {sin, cos} = Math;
const paint = {
  shade: [.084,.122,.154], shell: [.105,.18,.27], grid: [.28,.46,.61], rim: [.62,.79,.91],
  teal: [.20,.74,.67], aqua: [.34,.90,.80], ivory: [.80,.87,.80],
  copper: [.98,.51,.31], amber: [1,.77,.38], palm: [.14,.39,.37]
};
const coreCenter = [-.62,.06,.03];
const shellCenter = [-.63,.04,-.04], radii = [1.73,1.27,1.20];
const fiberCenter = [1.69,.56,.13], quotientCenter = [2.05,1.92,-.56];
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
function ring(mesh,center,x,y,r,color,width=.012,n=36) {
  mesh.wire(sample(n,t=>framePoint(center,x,y,r*cos(turn*t),r*sin(turn*t))),color,width,true);
}
function circle(mesh,center,normal,r,color,width) {
  const side=unit(cross(normal,Math.abs(normal[2])<.8?[0,0,1]:[0,1,0]));
  ring(mesh,center,side,unit(cross(normal,side)),r,color,width);
}
function shaded(color,selected,...ids) {
  return selected==='whole'||ids.includes(selected) ? color : mix(color,paint.shade,.53);
}
function bezier(p0,p1,p2,p3,t) {
  const s=1-t;
  return p0.map((v,i)=>s*s*s*v+3*s*s*t*p1[i]+3*s*t*t*p2[i]+t*t*t*p3[i]);
}
function connect(mesh,points,kind,selected,from,to) {
  const color=shaded(paint[kind],selected,from,to);
  const width=selected===from || selected===to ? .027 : .019;
  const at=t=>bezier(...points,t);
  if(kind==='copper') {
    // Leave a contact at either end but cut the interiors into independent dashes.
    for(let i=0;i<12;i++){
      const start=i===0?0:(i+.14)/12, end=i===11?1:(i+.82)/12;
      mesh.wire(sample(3,t=>at(start+(end-start)*t)),color,width);
    }
    return;
  }
  mesh.wire(sample(40,at),color,width);
}

function fabricSpace(p){return add(coreCenter,scale(p,.74));}
let sourcePaths;
function fabric(mesh,selected) {
  if(!sourcePaths) {
    // Reuse the sculpture's actual warp, weft and gold comparison trace. Keep
    // only the centre lines for this smaller view; the full-resolution mesh is disposable.
    sourcePaths=buildGeometry({orders:[1,1,1],sites:false}).paths;
  }
  let anchor;
  const tips=[null,null];
  const directions=[[-.82,.63,-.2],[-.9,-.54,.15]];
  let best=[-Infinity,-Infinity];
  const max= Math.max(...sourcePaths.map(path=>path.radius));
  for (const [i,path] of sourcePaths.entries()) {
    const isTrace=path.radius===max;
    if(!path.closed && i%2===0)continue;
    const stride=path.closed?5:4;
    const points=path.points.filter((_,j)=>j%stride===0||j===path.points.length-1).map(fabricSpace);
    const color=shaded(path.color,selected,'weave');
    mesh.wire(points,color,Math.max(.006,path.radius*.92),path.closed);
    if(isTrace)anchor=points[Math.round(points.length*.63)];
    for(const p of points)for(let k=0;k<2;k++){
      const score=dot(sub(p,coreCenter),directions[k]);
      if(score>best[k]){tips[k]=p; best[k]=score;}
    }
  }
  return {anchor,tips};
}

function shellPoint(phi,theta) {
  // An elliptical cut along a shallow oblique plane leaves the front open.
  const x=sin(theta)*cos(phi), y=sin(theta)*sin(phi), z=cos(theta);
  const tilt=.17;
  const p=[radii[0]*x,radii[1]*(y*cos(tilt)-z*sin(tilt)),radii[2]*(y*sin(tilt)+z*cos(tilt))];
  return add(shellCenter,p);
}
function shell(mesh,selected) {
  const back=.91*Math.PI, opening=1.40;
  const grid=shaded(paint.grid,selected,'shell'), rim=shaded(paint.rim,selected,'shell');
  // A lattice of split gores, rather than an opaque globe, reveals the
  // inner braid from oblique viewpoints as well as from the cut face.
  for(let j=0;j<12;j++){
    const phi=turn*j/12;
    mesh.wire(sample(19,t=>shellPoint(phi,opening+(back-opening)*t)),grid,.010);
    mesh.surface(12,3,(u,v)=>{
      const theta=opening+(back-opening)*u;
      const point=shellPoint(phi+v*.065,theta);
      return {point,normal:unit(sub(point,shellCenter))};
    },shaded(paint.shell,selected,'shell'));
  }
  for(let j=0;j<=5;j++){
    const theta=opening+(back-opening)*j/5;
    mesh.wire(sample(80,t=>shellPoint(turn*t,theta)),j?grid:rim,j?.009:.023,true);
  }
  const patches=[shellPoint(2.48,opening),shellPoint(3.72,opening)];
  for(const p of patches){
    const n=unit(sub(p,shellCenter));
    circle(mesh,p,n,.093,rim,.018);
    mesh.ball(p,.044,shaded(paint.copper,selected,'shell'));
  }
  return patches;
}

function classical(mesh,selected) {
  const metal=shaded(paint.ivory,selected,'classical');
  const bases=[[-3.04,1.27,-.48],[-2.65,1.38,-.58],[-2.24,1.49,-.68]];
  const axis=unit([-.14,1,.06]);
  mesh.wire(bases,metal,.016);
  [1,1,-2].forEach((order,i)=>{
    const p=bases[i];
    const color=shaded(order>0?paint.teal:paint.copper,selected,'classical');
    const top=add(p,scale(axis,.23*order));
    circle(mesh,p,axis,.113,metal,.013);
    for(let j=1;j<=Math.abs(order);j++)circle(mesh,mix(p,top,j/Math.abs(order)),axis,.078,color,.018);
    for(let k=0;k<5;k++){
      const th=turn*k/5;
      const radial=[.11*cos(th),.016*cos(th)-.006*sin(th),.11*sin(th)];
      mesh.wire([add(p,radial),add(top,scale(radial,.70))],color,.010);
    }
  });
  return bases[1];
}

function primeContacts(mesh,selected) {
  const bases=[[-2.92,-1.48,.35],[-2.56,-1.55,.48],[-2.14,-1.59,.62]];
  const n=unit([-.12,.96,.21]);
  mesh.wire(bases,shaded(paint.ivory,selected,'primes'),.018);
  places.forEach((place,i)=>{
    const base=bases[i], length=.18+.054*place.depth;
    const color=shaded(paint.teal,selected,'primes');
    const tip=add(base,scale(n,length));
    mesh.wire([base,tip],color,.016);
    for(let j=0;j<place.depth;j++){
      circle(mesh,add(base,scale(n,length*(j+1)/(place.depth+1))),n,.103,color,.009);
    }
    circle(mesh,base,n,.128,shaded(paint.amber,selected,'primes'),.021);
  });
  return bases[2];
}

function probe(mesh,selected) {
  // A bead stands for a point, including the point at infinity, on each
  // finite-field curve. Their positions around the two loops only give a tally.
  const centers=[[2.70,-.66,.46],[3.13,-.73,.32]];
  const x=[.96,.11,-.25], y=[-.04,.96,.26];
  for (const [i,d] of [1,-1].entries()) {
    const current=frobeniusProbe(a,c,7,d);
    const center=centers[i],radius=i?.16:.24;
    const color=shaded(i?paint.copper:paint.teal,selected,'frobenius');
    ring(mesh,center,x,y,radius,color,.013);
    for(let k=0;k<current.points;k++) {
      const theta=turn*k/current.points;
      mesh.ball(framePoint(center,x,y,radius*cos(theta),radius*sin(theta)),.032,color);
    }
  }
  const outer=framePoint(centers[0],x,y,-.24,0);
  const inner=framePoint(centers[1],x,y,-.16,0);
  mesh.wire([framePoint(centers[0],x,y,.24,0),inner],shaded(paint.ivory,selected,'frobenius'),.014);
  return outer;
}
function physical(mesh,selected) {
  const pivot=[.86,-1.20,1.04], length=.83;
  const phase=32*Math.PI/180;
  const s=pendulumSample(lambda,32);
  const bobAt=angle=>add(pivot,[length*sin(angle),-length*cos(angle),0]);
  const bob=bobAt(s.angle), color=shaded(paint.aqua,selected,'pendulum');
  mesh.wire([[-.02,-2.15,.63],[.71,-1.12,.63],[1.08,-2.15,.63]],shaded(paint.palm,selected,'pendulum'),.030);
  mesh.wire([[.71,-1.12,.63],pivot],color,.026);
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

function stationary(selected,showConjecture) {
  const mesh=new SceneMesh();
  const {anchor,tips}=fabric(mesh,selected),pads=shell(mesh,selected);
  const cls=classical(mesh,selected), prime=primeContacts(mesh,selected);
  const frob=probe(mesh,selected), {bob,u}=physical(mesh,selected);
  const quotient=createUnifiedFiber({angle:0,center:quotientCenter,scale:.52,tau:tau/3});
  drawUnifiedFiber(mesh,quotient,{highlighted:selected==='quotient',compact:true});
  // In marked coordinates the imaginary-axis quotient carries (u,v) to (u,3v).
  const q=quotient.point(.15,3*.27);
  if(showConjecture) {
    for(let k=0;k<2;k++){
      connect(mesh,[tips[k],mix(tips[k],pads[k],.4),mix(tips[k],pads[k],.7),pads[k]],'copper',selected,'weave','shell');
    }
    connect(mesh,[pads[0],[-2.12,1.15,-.02],[-2.1,1.86,-.5],cls],'copper',selected,'shell','classical');
    connect(mesh,[pads[1],[-2.18,-1.01,.34],[-2.21,-1.03,.80],prime],'copper',selected,'shell','primes');
  }
  return {geometry:mesh.finish(),anchor,pads,cls,prime,q,frob,bob,u};
}

let cache;
export function buildUnifiedGeometry({angle=0,selected='whole',showConjecture=true}={}) {
  if(selected!=='whole' && !stations.has(selected))throw new RangeError('Choose a station in the connected model.');
  if(typeof showConjecture!=='boolean')throw new TypeError('Choose whether to display proposed links.');
  if(!cache || cache.selected!==selected || cache.showConjecture!==showConjecture) {
    cache={selected,showConjecture,...stationary(selected,showConjecture)};
  }
  const {geometry,anchor,pads,cls,prime,q,frob,bob,u}=cache;
  const fiber=createUnifiedFiber({angle,center:fiberCenter,scale:.91,tau});
  const moving=new SceneMesh();
  drawUnifiedFiber(moving,fiber,{highlighted:selected==='fiber'});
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
  const input=fiber.point(.5,.5), quotientSource=fiber.point(.15,.27);
  connect(moving,[prime,[-1.64,-1.27,.65],[.40,-.96,.38],input],'amber',selected,'primes','fiber');
  connect(moving,[quotientSource,[1.30,1.65,-.10],[1.54,1.91,-.65],q],'amber',selected,'fiber','quotient');
  connect(moving,[fiber.point(0,0),[2.63,.43,.34],[2.28,-.26,.46],frob],'amber',selected,'fiber','frobenius');
  connect(moving,[bob,[1.54,-1.96,1.19],[1.19,-.32,.99],energyPoint],'aqua',selected,'pendulum','fiber');
  const targets=[anchor,pads[0],cls,prime,fiber.point(.28,.03),q,frob,bob];
  return merge(geometry,moving.finish(),targets);
}

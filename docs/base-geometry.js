import {portraitSites} from './portrait-sites.js?v=identity-1';
// The three diagrams use Y up. Only the parameter points on the family sphere
// have a canonical coordinate here; the spacing of separate objects is for reading.
import {buildWovenPortrait} from './geometry.js?v=identity-1';
import {buildPeriodGeometry} from './period-geometry.js?v=callouts-1';
import {periodRatio} from './legendre.js';

const turn = 2 * Math.PI;
const {cos, sin, hypot} = Math;
const add = (a,b) => a.map((v,i)=>v+b[i]);
const sub = (a,b) => a.map((v,i)=>v-b[i]);
const scale = (a,s) => a.map(v=>v*s);
const dot = (a,b) => a.reduce((sum,v,i)=>sum+v*b[i],0);
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit = a => scale(a,1/(hypot(...a)||1));
const mix = (a,b,t) => add(scale(a,1-t),scale(b,t));
const sample = (n,fn) => Array.from({length:n},(_,i)=>fn(i/n));

const ink = {
  sea:[.065,.21,.24], ocean:[.12,.37,.41], grid:[.23,.57,.57],
  pale:[.60,.76,.73], teal:[.21,.89,.77], clay:[.90,.48,.28],
  gold:[1,.78,.30], shell:[.075,.13,.20], shellGrid:[.24,.37,.52],
  rim:[.53,.72,.89]
};

// Complete the normal to an orthonormal frame, also valid at either pole.
function tangentFrame(normal) {
  const u = unit(cross(normal, Math.abs(normal[2])<.85 ? [0,0,1] : [0,1,0]));
  return [u,cross(normal,u)];
}
function ring(center, normal, radius, count=64) {
  const [u,v] = tangentFrame(normal);
  return sample(count,t=>add(center,add(scale(u,radius*cos(turn*t)),scale(v,radius*sin(turn*t)))));
}

/** Indexed geometry and centerlines used by the shared WebGL and canvas renderers. */
export class SceneMesh {
  constructor() {
    this.positions=[]; this.normals=[]; this.colors=[]; this.indices=[]; this.paths=[];
  }
  vertex(p,n,c) {
    const index=this.positions.length/3;
    this.positions.push(...p); this.normals.push(...n); this.colors.push(...c);
    return index;
  }
  // Each rectangular patch includes both edges. A sample returns a world-space
  // point and unit normal. Opposite edges can coincide on a periodic parameter.
  surface(rows,columns,samplePoint,color) {
    const start=this.positions.length/3;
    for (let j=0;j<=rows;j++) for (let k=0;k<=columns;k++) {
      const {point,normal}=samplePoint(j/rows,k/columns);
      this.vertex(point,normal,color);
      if (!j || !k) continue;
      const here=start+j*(columns+1)+k, above=here-columns-1;
      this.indices.push(above-1,here-1,here,above-1,here,above);
    }
  }
  wire(points,color,radius,closed=false) {
    if (closed && hypot(...sub(points[0],points.at(-1)))<1e-12) points=points.slice(0,-1);
    const count=points.length, sides=6, start=this.positions.length/3;
    if (count<2) return;
    this.paths.push({points:closed?[...points,points[0]]:points,color,radius,closed});
    let lastSide;
    for (let j=0;j<count;j++) {
      const before=points[closed?(j+count-1)%count:Math.max(0,j-1)];
      const after=points[closed?(j+1)%count:Math.min(count-1,j+1)];
      const tangent=unit(sub(after,before));
      let side=lastSide && sub(lastSide,scale(tangent,dot(lastSide,tangent)));
      if (!side || hypot(...side)<.05) [side]=tangentFrame(tangent);
      side=unit(side); lastSide=side;
      const up=cross(tangent,side);
      for (let k=0;k<sides;k++) {
        const a=turn*k/sides, n=add(scale(side,cos(a)),scale(up,sin(a)));
        this.vertex(add(points[j],scale(n,radius)),n,color);
        if (!closed && j===count-1) continue;
        const next=(k+1)%sides, down=start+((j+1)%count)*sides;
        const here=start+j*sides;
        this.indices.push(here+k,down+k,down+next,here+k,down+next,here+next);
      }
    }
  }
  ball(center,radius,color) {
    this.surface(12,20,(u,v)=>{
      const n=[sin(Math.PI*u)*cos(turn*v),cos(Math.PI*u),sin(Math.PI*u)*sin(turn*v)];
      return {point:add(center,scale(n,radius)),normal:n};
    },color);
    // The 2-D fallback consumes only centerlines, hence these two silhouette rings.
    for (const normal of [[0,0,1],[0,1,0]]) {
      const points=ring(center,normal,radius,24);
      this.paths.push({points:[...points,points[0]],color,radius:radius*.27,closed:true});
    }
  }
  finish(anchors=[],tourTargets={}) {
    return {positions:Float32Array.from(this.positions),normals:Float32Array.from(this.normals),
      colors:Float32Array.from(this.colors),indices:Uint32Array.from(this.indices),paths:this.paths,anchors,tourTargets};
  }
}

// Combine an original sculpture or period mesh using uniform scale and translation,
// preserving all normals, cycle directions and the renderer’s alternate wire paths.
function combine(diagram,object,center,factor) {
  const point = p=>add(center,scale(p,factor));
  const count=diagram.positions.length, offset=count/3;
  const positions=new Float32Array(count+object.positions.length);
  const normals=new Float32Array(positions.length), colors=new Float32Array(positions.length);
  positions.set(diagram.positions); normals.set(diagram.normals); colors.set(diagram.colors);
  for(let i=0;i<object.positions.length;i++) positions[count+i]=center[i%3]+factor*object.positions[i];
  normals.set(object.normals,count); colors.set(object.colors,count);
  const indices=new Uint32Array(diagram.indices.length+object.indices.length);
  indices.set(diagram.indices);
  for(let i=0;i<object.indices.length;i++) indices[diagram.indices.length+i]=offset+object.indices[i];
  const paths=diagram.paths.concat(object.paths.map(p=>({...p,radius:factor*p.radius,points:p.points.map(point)})));
  return {positions,normals,colors,indices,paths,anchors:diagram.anchors,tourTargets:diagram.tourTargets};
}

const sphereCenter=[-1.28,-.13,-.12], sphereRadius=1.18;
// The antipodes 0 and infinity are near the outline at the initial camera angle.
const north=unit([-.55,.81,.14]);
const real=unit(sub([.76,.43,.55],scale(north,dot(north,[.76,.43,.55]))));
const imaginary=cross(north,real);
const baseDirection=(a,b,c)=>add(scale(real,a),add(scale(imaginary,b),scale(north,c)));
const basePosition=(d,lift=0)=>add(sphereCenter,scale(d,sphereRadius+lift));
function realDirection(x) {
  if(x===Infinity) return north;
  return baseDirection(2*x/(1+x*x),0,(x*x-1)/(1+x*x));
}
function sphericalChart(mesh,lambda) {
  const polar=(u,v)=>baseDirection(sin(Math.PI*u)*cos(turn*v),sin(Math.PI*u)*sin(turn*v),cos(Math.PI*u));
  mesh.surface(30,64,(u,v)=>{const normal=polar(u,v);return {point:basePosition(normal),normal};},ink.sea);
  for(let j=1;j<12;j++) mesh.wire(sample(80,t=>basePosition(polar(j/12,t),.004)),j===6?ink.pale:ink.ocean,.007,true);
  for(let k=0;k<18;k++) {
    const meridian=Array.from({length:49},(_,j)=>basePosition(polar(j/48,k/18),.004));
    mesh.wire(meridian,ink.ocean,.007);
  }
  // λ in (0,1) traces a quarter of the great circle for the extended real line.
  mesh.wire(Array.from({length:61},(_,i)=>basePosition(realDirection(i/60),.014)),ink.teal,.018);
  const punctures=[0,1,Infinity].map(x=>realDirection(x));
  for(const n of punctures) {
    const p=basePosition(n,.015);
    mesh.wire(ring(p,n,.095),ink.clay,.023,true);
    mesh.wire(ring(p,n,.137),ink.clay,.007,true);
  }
  const normal=realDirection(lambda);
  return {
    normal, selected:basePosition(normal,.046),
    anchors:punctures.map(n=>basePosition(n,.03))
  };
}

function planarChart(mesh,lambda) {
  // Render a bounded window from the affine chart C = P¹(C) \ {∞}.
  // The linear isometric frame only tilts that window toward the camera.
  const x=unit([1,.08,.18]), normal=unit(cross(x,[-.09,1,.27])), y=cross(normal,x);
  const origin=[-1.80,-.22,-.11], unitSize=1.22;
  const point=(a,b,lift=0)=>add(add(origin,scale(normal,lift)),add(scale(x,a*unitSize),scale(y,b*unitSize)));
  const left=-.55, right=1.45, bottom=-.74, top=.80;
  mesh.surface(1,1,(u,v)=>({point:point(left+(right-left)*u,bottom+(top-bottom)*v),normal}),ink.sea);
  for(let i=-2;i<=5;i++){
    const a=i/4;
    mesh.wire([point(a,bottom,.005),point(a,top,.005)],i===0?ink.pale:ink.ocean,i===0?.013:.006);
  }
  for(let i=-2;i<=3;i++){
    const b=i/4;
    mesh.wire([point(left,b,.005),point(right,b,.005)],i===0?ink.pale:ink.ocean,i===0?.013:.006);
  }
  mesh.wire([point(left,bottom),point(right,bottom),point(right,top),point(left,top)],ink.grid,.010,true);
  mesh.wire([point(0,0,.012),point(1,0,.012)],ink.teal,.019);
  for(const a of [0,1]) {
    mesh.wire(ring(point(a,0,.018),normal,.095),ink.clay,.023,true);
    mesh.wire(ring(point(a,0,.018),normal,.137),ink.clay,.007,true);
  }
  // This arrow passes beyond the visible chart window. Its tip is a tap target
  // for the annotation about infinity; it is deliberately drawn without a dot.
  const tip=point(-.69,1.12,.025);
  mesh.wire([point(-.28,.56,.025),tip],ink.clay,.013);
  mesh.wire([point(-.55,1.04,.025),tip,point(-.665,.965,.025)],ink.clay,.018);
  return {normal,selected:point(lambda,0,.046),anchors:[point(0,0,.03),point(1,0,.03),tip]};
}

function family(lambda,chart) {
  const tau=periodRatio(lambda), mesh=new SceneMesh();
  if(chart!=='sphere' && chart!=='plane') throw new RangeError('Choose the sphere or plane chart.');
  const {normal,selected,anchors}=chart==='plane'?planarChart(mesh,lambda):sphericalChart(mesh,lambda);
  mesh.ball(selected,.055,ink.gold);
  mesh.wire(ring(selected,normal,.093),ink.gold,.011,true);
  const fiber=buildPeriodGeometry({tau,showTrace:false});
  const center=[1.48,.55,.16], factor=.51;
  // Pick an actual point on the torus to attach the projection guide. Use the
  // regular surface vertices at its left rim; the 3-D line itself is symbolic.
  let closest;
  let distance=Infinity;
  for (const path of fiber.paths.filter(p=>p.closed)) {
    for (const v of path.points) {
      const p=add(center,scale(v,factor)), d=hypot(...sub(p,selected));
      if(d<distance) {distance=d; closest=p;}
    }
  }
  const direction=unit(sub(selected,closest));
  const end=sub(selected,scale(direction,.072));
  for(let j=0;j<8;j++) mesh.wire([mix(closest,end,j/8),mix(closest,end,(j+.64)/8)],ink.gold,.014);
  const [side]=tangentFrame(direction);
  const shoulder=sub(end,scale(direction,.11));
  mesh.wire([add(shoulder,scale(side,.045)),end,sub(shoulder,scale(side,.045))],ink.gold,.014);
  // Use a sampled point on the upper rim so the fiber marker stays on the
  // changing torus even when the selected real parameter is near a puncture.
  const upperRim = fiber.paths[0].points.reduce((best,p)=>p[1]>best[1]?p:best);
  const fiberPoint=add(center,scale(upperRim,factor));
  anchors.push(fiberPoint);
  return combine(mesh.finish(anchors,{parameter:selected,fiber:fiberPoint,chartInfinity:anchors[2]}),fiber,center,factor);
}

function legs() {
  const mesh=new SceneMesh(), anchors=[], tourTargets={};
  const orders=[1,1,-2], up=[0,1,0];
  // Each stack is the discrete chain of fractional ideals π^k O at ONE
  // place. A unit in the comparison changes no level. Keep the three charts
  // physically separate because the spacings between places carry no meaning.
  for (const [i,order] of orders.entries()) {
    const x = (i-1)*1.65, step = .65, radius = .38;
    const color = order>0 ? ink.teal : ink.clay;
    const at = k => [x,k*step,0];
    anchors.push(at(0));
    for (let k=-2; k<=2; k++) {
      const moved = k*order>0 && Math.abs(k)<=Math.abs(order);
      mesh.wire(ring(at(k),up,radius), k===0 ? ink.pale : moved ? color : ink.ocean,
        k===0 ? .033 : moved ? .026 : .009,true);
    }
    // The attached arrow starts at O and ends at f O. The coordinates
    // repeat along the whole filtration; only this one shift is highlighted.
    const sign=Math.sign(order), y=step*order;
    if(i===2) tourTargets.legInfinity=[x-radius,y,0];
    mesh.wire([[x-radius,0,0],[x-radius,y,0]],color,.024);
    mesh.wire([[x-radius-.075,y-sign*.14,0],[x-radius,y,0],[x-radius+.075,y-sign*.14,0]],color,.019);
    mesh.wire([[x+radius,-2*step,0],[x+radius,2*step,0]],ink.ocean,.006);
    mesh.ball(at(0),.045,ink.pale);
  }
  return mesh.finish(anchors,tourTargets);
}

function analogy(part, contact) {
  if (!['whole','weave','shell','contact'].includes(part)) throw new RangeError('Choose a visible part of the shell model.');
  if (!Number.isInteger(contact) || contact < 0 || contact > 2) throw new RangeError('Choose one of the three shell contacts.');
  const mesh=new SceneMesh(), radius=2.14, opening=1.18;
  const shadow=[.07,.10,.13], contrast=.19;
  const mute = color => mix(shadow,color,contrast);
  const shellColor = color => part==='whole' || part==='shell' ? color : mute(color);
  const axis=unit([.53,.34,.78]), [u,v]=tangentFrame(axis);
  const latitude=(angle,azimuth)=>{
    const parallel=add(scale(u,cos(azimuth)),scale(v,sin(azimuth)));
    return add(scale(axis,cos(angle)),scale(parallel,sin(angle)));
  };
  const position=(angle,azimuth,r=radius)=>scale(latitude(angle,azimuth),r);
  // Render only the retained shell patch; the foreground opening really is
  // absent, allowing an orbiting observer to see the woven structure inside.
  mesh.surface(25,72,(s,t)=>{
    const normal=latitude(opening+s*(Math.PI-opening),t*turn);
    return {point:scale(normal,radius),normal};
  },shellColor(ink.shell));
  for(let j=0;j<12;j++){
    const phi=opening+(Math.PI-opening)*j/12;
    mesh.wire(sample(96,t=>position(phi,t*turn,radius+.006)),shellColor(j===0?ink.rim:ink.shellGrid),j===0?.026:.009,true);
  }
  for(let k=0;k<28;k++){
    const meridian=Array.from({length:41},(_,j)=>position(opening+(Math.PI-opening)*j/40,k*turn/28,radius+.006));
    mesh.wire(meridian,shellColor(ink.shellGrid),.007);
  }
  // A second lip emphasizes that this is a cutaway rather than an opaque ball.
  mesh.wire(sample(96,t=>position(opening,t*turn,radius-.055)),shellColor(ink.rim),.013,true);
  const fabric=buildWovenPortrait(), factor=.59;
  const candidates=fabric.paths.filter(p=>p.role==='weave').flatMap(p=>p.points);
  const anchors=[];
  const tourTargets={shellGrid:position(opening,turn/4,radius+.006)};
  for(const [index,marker] of fabric.anchors.entries()){
    // The leader ends on the closest woven strand at this selected site.
    // A dashed comparison curve carries different data from the fabric.
    const tip=candidates.reduce((best,p)=>hypot(...sub(p,marker))<hypot(...sub(best,marker))?p:best);
    const source=scale(tip,factor), outward=unit(tip);
    const theta=Math.max(opening+.07,Math.acos(Math.max(-1,Math.min(1,dot(axis,outward)))));
    const azimuth=Math.atan2(dot(outward,v),dot(outward,u));
    const direction=latitude(theta,azimuth), patch=scale(direction,radius-.012);
    anchors.push(patch);
    if(index===contact) {
      tourTargets.shellWeave=source;
      tourTargets.shellThread=mix(source,patch,.5);
      tourTargets.shellRing=patch;
    }
    const emphasized=part==='whole' || (part==='contact' && contact===index);
    const leadColor=emphasized?ink.clay:mute(ink.clay);
    const metal=portraitSites[index].color;
    const ringColor=emphasized?metal:mute(metal);
    mesh.wire([source,patch],leadColor,.022);
    // Two very fine support strands diverge gently and reconverge at the pad.
    const [across]=tangentFrame(unit(sub(patch,source)));
    for(const side of [-1,1]){
      mesh.wire(Array.from({length:19},(_,j)=>add(mix(source,patch,j/18),scale(across,side*.039*sin(Math.PI*j/18)))),leadColor,.008);
    }
    mesh.ball(patch,.055,ringColor);
    for(const r of [.10,.148]) mesh.wire(ring(scale(direction,radius-.026),direction,r),ringColor,.013,true);
  }
  if(part==='shell' || part==='contact'){
    // Match the dimmed mesh to its line rendering on browsers without WebGL.
    for(let i=0;i<fabric.colors.length;i++) {
      fabric.colors[i]=shadow[i%3]*(1-contrast)+fabric.colors[i]*contrast;
    }
    for(const path of fabric.paths) path.color=mute(path.color);
  }
  return combine(mesh.finish(anchors,tourTargets),fabric,[0,0,0],factor);
}

/** Build one complete diagram with orbitable objects and ordered click targets. */
export function buildBaseGeometry({scene='family',lambda=.5,chart='sphere',shellPart='whole',contact=0}={}) {
  if (scene==='family') return family(lambda,chart);
  if (scene==='legs') return legs();
  if (scene==='analogy') return analogy(shellPart,contact);
  throw new RangeError('Choose a supported base diagram.');
}

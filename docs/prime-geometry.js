// Each dock carries one visible prime. The belt is a drawing surface, so distances
// between docks do not represent distances between primes.
import {SceneMesh} from './base-geometry.js?v=callouts-1';

const turn = 2 * Math.PI;
const {sin, cos} = Math;
const colors = {
  warp: [.12,.48,.45], weft: [.11,.34,.36], edge: [.52,.69,.66],
  border: [.41,.48,.48], neutral: [.38,.44,.47], gold: [1,.77,.30],
  teal: [.23,.82,.71], copper: [.95,.50,.30]
};
const slots = [23,55,7,40]; // Angles in 64ths of a turn. All are weft threads.
const samples = (n, fn) => Array.from({length:n}, (_,i)=>fn(i/n));
const plus = (p,v,s=1) => p.map((x,i)=>x+s*v[i]);
const unit = v => {
  const norm = Math.hypot(...v);
  return v.map(x=>x/norm);
};
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

// A gently twisting annular ribbon. Opposite sides of the warp and weft are
// displaced in depth at their intersections to give an open metal weave.
function belt(a,u,relief=0) {
  const c=cos(a), s=sin(a);
  const tilt=.27 + .55*sin(2*a-.4);
  const width=.34 + .05*cos(a+.6);
  const radial=width*u*cos(tilt);
  return [
    (1.44+radial)*c+.05*sin(2*a),
    (.91+radial)*s+.07*cos(2*a+.3),
    -.48*s+.15*cos(a+.4)+width*u*sin(tilt)+.047*(1-u*u)+relief
  ];
}

function weave(mesh) {
  for(let j=0;j<=10;j++) {
    const u=-1+j/5, edge=j===0 || j===10;
    const points=samples(256,t=>belt(turn*t,u,.007*cos(32*turn*t+Math.PI*j)));
    mesh.wire(points,edge ? colors.edge : colors.warp,edge ? .015 : .009,true);
  }
  for(let k=0;k<64;k++) {
    const a=k*turn/64;
    const points=Array.from({length:31},(_,i)=>belt(a,-1+i/15,-.007*cos(Math.PI*(k+i/3))));
    mesh.wire(points,k%4===0 ? colors.edge : colors.weft,.008);
  }
}

// The oval at the foot is common to every lens, even when the local contribution
// is trivial. Color and a second stroke distinguish the two character signs.
function drawPlace(mesh, place, slot, lens, tourTargets) {
  const key='prime'+place.p;
  const a=slots[slot]*turn/64;
  const root=belt(a,0,.011), direction=unit([cos(a),sin(a),.42]);
  const side=unit(cross(direction,[0,0,1])), face=cross(side,direction);
  const foot = t => belt(a+.13*cos(turn*t),.56*sin(turn*t),.011);
  mesh.wire(samples(40,foot),colors.border,.012,true);
  const anchor=belt(a,-.69,.06);
  const hasLeg=lens==='grh' ? place.chi!==0 : place.depth>0;
  if(!hasLeg) {
    mesh.wire([foot(.375),foot(.875)],colors.neutral,.015);
    return anchor;
  }

  const character=lens==='grh', sign=place.chi;
  const branchColor=character ? (sign>0?colors.teal:colors.copper) : colors.warp;
  const axis=t=>plus(root,direction,.98*t);
  const radius=t=>.075+.135*(1-t)**1.7;
  const collar=(t,markColor,thickness)=>{
    const center=axis(t);
    const points=samples(36,f=>{
      const phase=f*turn;
      return plus(plus(center,side,radius(t)*cos(phase)),face,radius(t)*sin(phase));
    });
    mesh.wire(points,markColor,thickness,true);
    return points[9];
  };
  // Ten curved wires spread from the marked patch and meet a common end cap.
  for(let j=0;j<10;j++) {
    const frac=j/10, start=foot(frac), phi=turn*frac;
    const points=Array.from({length:23},(_,i)=>{
      const t=i/22, center=axis(t);
      const radial=plus(side.map(x=>x*cos(phi)),face,sin(phi));
      // At the root each tube coincides with its own point on the foot ring.
      const blend=Math.min(1,t/.32);
      return center.map((x,k)=>x+(1-blend)*(start[k]-root[k])+blend*radial[k]*radius(t));
    });
    mesh.wire(points,branchColor,j%2 ? .009 : .014);
  }
  collar(1,branchColor,.016);

  if(character) {
    // The plus/minus sign sits just in front of the cap in the initial view.
    const cap=plus(axis(1),[0,0,1],.11);
    tourTargets[key+'Sign']=cap;
    mesh.wire([plus(cap,[1,0,0],-.09),plus(cap,[1,0,0],.09)],branchColor,.021);
    if(sign>0) mesh.wire([plus(cap,[0,1,0],-.09),plus(cap,[0,1,0],.09)],branchColor,.021);
  } else {
    tourTargets[key+'Collar']=collar(.84,colors.gold,.028);
    if(lens==='vojta'){
      for(let j=1;j<=place.depth;j++) {
        const mark=collar(.12+.60*j/(place.depth+1),colors.teal,.013);
        if(j===Math.ceil(place.depth/2)) tourTargets[key+'Depth']=mark;
      }
    }
  }
  return anchor;
}

/** 'abc' and 'vojta' count each contact prime once; 'grh' reads χ₋₄(p). */
export function buildPrimeGeometry({places, lens='abc'}) {
  if(!Array.isArray(places) || places.length<1 || places.length>slots.length)
    throw new RangeError('Choose one to four local places.');
  if(!['abc','vojta','grh'].includes(lens)) throw new RangeError('Choose a supported reading.');
  const mesh=new SceneMesh(), tourTargets={};
  weave(mesh);
  // Each featured prime keeps its address when a different triple drops a
  // contact. Other callers can still supply up to four arbitrary places.
  const placeAtSlot=[2,3,5,7].map(p=>places.findIndex(place=>place.p===p));
  for(const index of places.keys()){
    if(!placeAtSlot.includes(index)) placeAtSlot[placeAtSlot.indexOf(-1)]=index;
  }
  const anchors=places.map((place,index)=>{
    if(!Number.isSafeInteger(place.depth) || place.depth<0 || ![-1,0,1].includes(place.chi))
      throw new RangeError('A place needs its nonnegative local depth and a real character value.');
    return drawPlace(mesh,place,placeAtSlot.indexOf(index),lens,tourTargets);
  });
  return mesh.finish(anchors,tourTargets);
}

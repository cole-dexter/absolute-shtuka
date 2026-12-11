import {portraitSites, portraitPrimeOrder} from './portrait-sites.js?v=cover-1';

// The band is a drawing surface. Its coordinates and Euclidean embedding carry
// no arithmetic meaning. Every strand uses this same map, including at a leg.
const tau = Math.PI * 2;
const { sin, cos, abs, min, max } = Math;
const palette = {
  patina: [0.13, 0.51, 0.48],
  deep: [0.10, 0.39, 0.39],
  pale: [0.53, 0.71, 0.69],
  silver: [0.67, 0.78, 0.75],
  copper: [0.84, 0.45, 0.24],
  gold: [0.97, 0.73, 0.35],
};
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
function unit(x, y, z) {
  const len = Math.hypot(x, y, z) || 1;
  return [x/len, y/len, z/len];
}
const normalize = v => unit(...v);
const clamp = (v, lo, hi) => max(lo, min(v, hi));

const longitudeCount = 16; // 17 long fibers including both selvedges
const crossCount = 104;
const directions = [[.24,.95,-.11],[-.72,-.80,.27],[.98,.12,.15]];
const sitesAt = portraitSites.map(({along,across},i) => ({
  angle:tau*along, width:2*across-1, dir:directions[i]
}));

// Placeholder sites on the portrait have neither a signed order nor a measured depth.
export function buildWovenPortrait({twist=1, trace=true}={}) {
  return buildGeometry({twist, trace, unassignedSites:true});
}

/**
 * Returns a world-space indexed triangle mesh and the centerlines of its wires.
 * Y is up. The default camera looks down -Z. The body is about 4.5 units wide.
 * "twist" is an illustration parameter, not an arithmetic or topological invariant.
 */
export function buildGeometry({
  orders = [1, 1, -2], contacts, twist = 1, strands = true, trace = true, sites = true, unassignedSites = false,
} = {}) {
  const twistAmount = clamp(Number.isFinite(twist) ? twist : 1, 0, 1);
  // Keep anchors and orders in the inspector's numeric order. Only the
  // position of a prime on the ribbon comes from the portrait overlay.
  const locations = contacts ? contacts.map(({p}) => {
    const slot = portraitPrimeOrder.indexOf(p);
    if (slot < 0) throw new RangeError('No position for this prime on the arithmetic portrait.');
    return sitesAt[slot];
  }) : sitesAt;
  const legs = locations.map((site, i) => {
    if (unassignedSites) return {...site, scale:1, sign:0};
    const order = Number.isFinite(orders[i]) ? orders[i] : 0;
    const scale = order === 0 ? 0 : 0.82 + Math.log2(abs(order) + 1) * 0.20;
    return { ...site, scale, sign: Math.sign(order) };
  });

  // Moving cross-sections on a closed space curve. All angular frequencies are
  // integers so the first and last frames coincide, even mid-way through a morph.
  function frame(t) {
    const ct = cos(t), st = sin(t), c2 = cos(2*t), s2 = sin(2*t);
    const center = [
      1.72*ct + 0.080*s2 - 0.065,
      0.86*st + 0.095*cos(2*t+0.70) + 0.045*sin(3*t),
      -0.78*st + 0.12*ct + 0.11*sin(2*t-0.50),
    ];
    const tangent = unit(-1.72*st + 0.16*c2, 0.86*ct - 0.19*sin(2*t+0.70) + 0.135*cos(3*t),
      -0.78*ct-0.12*st + 0.22*cos(2*t-0.50));
    const binormal = normalize(cross([ct, 0.74*st, -0.67*st], tangent));
    const radial = normalize(cross(tangent, binormal));
    const angle = 0.28 + twistAmount*(1.03*sin(t-0.48) + 0.65*sin(2*t+0.64));
    const wide = radial.map((v,i) => v*cos(angle) + binormal[i]*sin(angle));
    const normal = normalize(cross(wide, tangent));
    return {center, wide, normal, tangent, width: 0.445 + 0.08*cos(t+1.42) + 0.043*sin(2*t-0.9)};
  }

  function point(t,u,relief=0, f=frame(t)) {
    const crown = 0.052*(1-u*u) + relief;
    const pos = f.center.map((v,i)=> v + u*f.width*f.wide[i] + crown*f.normal[i]);
    // Compact support makes the undeformed comparison visible between sites.
    // A signed displacement in depth and a local shear distinguish opposite
    // orders while keeping the three roots easy to locate from the front.
    for (const leg of legs) {
      if (!leg.scale) continue;
      let dt = t - leg.angle;
      dt -= tau * Math.round(dt/tau);
      if (abs(dt) >= 0.43) continue;
      const du = u-leg.width;
      const r = Math.hypot(dt/0.43, du/0.95);
      if (r >= 1) continue;
      const taper = (1-r)**2.1;
      const length = leg.scale*taper;
      const shear = 0.16 * leg.sign * sin(Math.PI*r) * length;
      pos[0] += length*leg.dir[0] + shear*f.tangent[0];
      pos[1] += length*leg.dir[1] + shear*f.tangent[1];
      pos[2] += length*(leg.dir[2] + 0.28*leg.sign) + shear*f.tangent[2];
    }
    return pos;
  }
  const anchors = legs.map(l => {
    const root = point(l.angle,l.width), base = frame(l.angle);
    const foot = base.center.map((v,i)=> v + l.width*base.width*base.wide[i]);
    return mix(foot, root, 0.50);
  });

  const paths = [], tourTargets={};
  function addPath(points,color,radius,closed=false,role) {
    paths.push({points,color,radius,closed,role});
  }
  const longitudinalSteps = crossCount * 5;
  const frames = Array.from({length:longitudinalSteps+1}, (_,k)=>frame(tau*k/longitudinalSteps));
  // Warp crosses alternately over and under each weft by a small normal offset.
  if (strands) {
    for(let j=0;j<=longitudeCount;j++){
      const u=-1+2*j/longitudeCount;
      const selvedge = j===0 || j===longitudeCount;
      const color = selvedge ? palette.silver : (j%5===2 ? palette.pale : palette.patina);
      const pts=frames.map((f,k)=>{
        const t=tau*k/longitudinalSteps;
        return point(t,u,0.008*cos(0.5*crossCount*t + Math.PI*j),f);
      });
      // A front-facing warp at the initial camera; rotating the model carries
      // the annotation with this very strand.
      if(j===longitudeCount/2) tourTargets.weave=pts[3*longitudinalSteps/4];
      addPath(pts,color,selvedge ? 0.012 : 0.0095,true,'weave');
    }
    for(let k=0;k<crossCount;k++){
      const t=tau*k/crossCount, f=frames[5*k];
      const count=longitudeCount*4;
      const pts=Array.from({length:count+1},(_,j)=>{
        const u=-1+2*j/count;
        return point(t,u,-0.008*cos(Math.PI*(k+j/4)),f);
      });
      addPath(pts,k%5===0 ? palette.pale : palette.deep,0.008,false,'weave');
    }
  }

  if (trace) {
    // This single distinguished warp stays on the drawing surface for a full lap.
    const pts = frames.map((f,k)=>{
      const t=tau*k/longitudinalSteps;
      return point(t,0.54+0.12*sin(t-0.35),0.025,f);
    });
    // At 3/4 of the lap this sample falls inside a visible gold dash.
    tourTargets.comparisonTrace=pts[3*longitudinalSteps/4];
    if (unassignedSites) {
      for (let i=0; i<longitudinalSteps; i+=20) {
        addPath(pts.slice(i,i+14),palette.gold,0.014,false,'proposed-comparison');
      }
    } else {
      addPath(pts,palette.gold,0.014,true);
    }
  }

  if (sites) {
    for(const [index,leg] of legs.entries()){
      if (!leg.scale) continue;
      // Mark the root with a small collar following that same deformed surface.
      // These rings indicate locations; the surrounding body carries the shape.
      for (const [dr, radius] of [[0.69,0.008],[0.78,0.004]]) {
        const pts=Array.from({length:73},(_,j)=>{
          const a=tau*j/72;
          return point(leg.angle + dr*0.34*cos(a),leg.width+dr*0.72*sin(a),0.018);
        });
        addPath(pts,unassignedSites ? portraitSites[index].color : palette.copper,radius,true);
      }
      // Selected fine filaments expose how the leg is pulled from the base.
      for (let j=0;j<5;j++) {
        const a=tau*j/5 + 0.2;
        const pts=Array.from({length:39},(_,k)=>{
          const r=0.72*(1-k/38), phase=a+0.56*leg.sign*(1-r/0.72);
          return point(leg.angle + r*0.41*cos(phase), leg.width + r*0.88*sin(phase),0.013);
        });
        if(j===0) {
          const target = contacts ? 'prime'+contacts[index].p : 'site'+index;
          tourTargets[target]=pts.at(-1);
        }
        addPath(pts,mix(palette.copper,palette.gold,0.14),0.006);
      }
    }
  }

  const sides = 7;
  const vertices = paths.reduce((n,p)=>n+p.points.length*sides,0);
  const triangles = paths.reduce((n,p)=>n+(p.points.length-1)*sides*2,0);
  const positions = new Float32Array(vertices*3), normals = new Float32Array(vertices*3);
  const colors = new Float32Array(vertices*3), indices = new Uint32Array(triangles*3);
  const circle = Array.from({length:sides},(_,k)=>[cos(tau*k/sides),sin(tau*k/sides)]);
  let vertex=0,index=0;
  for(const path of paths){
    const pts = path.points, start=vertex;
    let previousSide;
    for(let j=0;j<pts.length;j++){
      const p=pts[j];
      const a = pts[j===0 && path.closed ? pts.length-2 : max(0,j-1)];
      const b = pts[j===pts.length-1 && path.closed ? 1 : min(j+1,pts.length-1)];
      const tangent = unit(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
      if(!previousSide) previousSide=abs(tangent[2])<0.8 ? [0,0,1]:[0,1,0];
      const side2=normalize(cross(tangent,previousSide));
      const side=normalize(cross(side2,tangent));
      previousSide=side;
      for(let k=0;k<sides;k++){
        const [c,s]=circle[k];
        for(let axis=0;axis<3;axis++){
          const n=side[axis]*c+side2[axis]*s;
          normals[vertex*3+axis]=n;
          positions[vertex*3+axis]=p[axis]+path.radius*n;
          colors[vertex*3+axis]=path.color[axis];
        }
        vertex++;
        if (j===0) continue;
        const current=start+j*sides+k, next=start+j*sides+(k+1)%sides;
        indices.set([current-sides,next-sides,current,next-sides,next,current],index);
        index+=6;
      }
    }
    // Seal a swept fiber exactly. Parallel transport around a space curve can
    // rotate its final normal frame, so copy the first ring to the repeated end.
    if(path.closed){
      positions.copyWithin((vertex-sides)*3,start*3,(start+sides)*3);
      normals.copyWithin((vertex-sides)*3,start*3,(start+sides)*3);
    }
  }
  return {positions,normals,colors,indices,anchors,paths,tourTargets};
}

// Undriven point mass on a massless rod in a uniform gravitational field.
// Use dimensionless time u = t sqrt(g/L); the orbit parameter φ is not time.
import {agmWithOne} from './legendre.js?v=base-1';
import {SceneMesh} from './base-geometry.js?v=callouts-1';

const radians = Math.PI / 180;

function checkLambda(lambda) {
  if (!Number.isFinite(lambda) || lambda <= 0 || lambda >= 1) {
    throw new RangeError('Choose a pendulum oscillation strictly below the separatrix, with 0 < λ < 1.');
  }
}

function orbit(lambda, phi) {
  const c = Math.cos(phi), s = Math.sin(phi);
  const z = lambda * c * c;
  return {
    angle: 2 * Math.asin(Math.sqrt(lambda) * c),
    velocity: -2 * Math.sqrt(lambda) * s,
    z,
    y: -lambda * c * s * Math.sqrt(1 - z)
  };
}

/** θ, θ'(u), and (z, y) on y²=z(z−1)(z−λ), with y=½ dz/du. */
export function pendulumSample(lambda, phase) {
  checkLambda(lambda);
  if (!Number.isFinite(phase)) throw new RangeError('Choose a finite phase in degrees.');
  return {
    ...orbit(lambda, (phase % 360) * radians),
    maxAngle: 2 * Math.asin(Math.sqrt(lambda)),
    periodRatio: 1 / agmWithOne(Math.sqrt(1 - lambda))
  };
}

const colors = {
  dark: [.14,.31,.31], metal: [.37,.55,.53], steel: [.68,.78,.76],
  brass: [.93,.65,.29], axis: [.48,.65,.62], grid: [.16,.32,.33],
  oval: [.20,.77,.70], swing: [.46,.37,.24], selected: [1,.77,.35]
};

const pivot = [-1.51,.42,.26], length = 1.03;
const bobPoint = angle => [pivot[0]+length*Math.sin(angle),pivot[1]-length*Math.cos(angle),pivot[2]];
// Grid width = λ. Both coordinate axes are rescaled by 1/λ so their aspect
// ratio stays fixed and the bounded component remains visible at low amplitudes.
const plotPoint = (lambda,z,y) => [.28+1.88*z/lambda,.05+1.88*y/lambda,.12];

function frame(mesh) {
  const {dark,metal,steel} = colors;
  const foot = [[-2.85,-.93,.51],[-.32,-.93,.51],[-.32,-.93,-.52],[-2.85,-.93,-.52]];
  mesh.wire(foot,metal,.035,true);
  mesh.wire(foot.map(([x,y,z])=>[x,y-.075,z]),dark,.035,true);
  for (const [x,y,z] of foot) mesh.wire([[x,y,z],[x,y-.075,z]],metal,.036);
  // A rear bracket keeps the physical arm readable in front of the frame.
  const bearing = [pivot[0],pivot[1],-.38];
  mesh.wire([[-2.40,-.93,-.38],bearing,[-.67,-.93,-.38]],metal,.033);
  mesh.wire([bearing,pivot],steel,.045);
  mesh.ball(pivot,.059,steel);
}

function fixedScene(lambda,sample) {
  const mesh = new SceneMesh();
  frame(mesh);
  const count = 76, arc = [];
  for (let i=0; i<=count; i++) {
    const p=bobPoint(sample.maxAngle*(2*i/count-1));
    arc.push([p[0],p[1],p[2]-.045]);
  }
  mesh.wire(arc,colors.swing,.008);

  // Draw axes as actual geometry to keep the coordinate plane readable when
  // orbiting in 3D. The trace shows the closed, bounded real component only.
  const left=.14, right=2.32, top=1.40, bottom=-1.12, planeZ=-.035;
  for(let i=0;i<=4;i++) {
    const x=.28+1.88*i/4;
    mesh.wire([[x,bottom,planeZ],[x,top,planeZ]],colors.grid,.005);
  }
  for(let i=-2;i<=2;i++) {
    const y=.05+i*.47;
    mesh.wire([[left,y,planeZ],[right,y,planeZ]],colors.grid,.005);
  }
  mesh.wire([[left,bottom,planeZ],[right,bottom,planeZ],[right,top,planeZ],[left,top,planeZ]],colors.dark,.012,true);
  mesh.wire([[.28,bottom,.035],[.28,top,.035]],colors.axis,.008);
  mesh.wire([[left,.05,.035],[right,.05,.035]],colors.axis,.008);
  for(const z of [0,lambda]) {
    const [x,y]=plotPoint(lambda,z,0);
    mesh.wire([[x,y-.038,.05],[x,y+.038,.05]],colors.steel,.012);
  }
  const oval = [];
  for (let i=0; i<count; i++) {
    // A half-cycle of φ traces the whole oval once.
    const {z,y}=orbit(lambda,Math.PI*i/count);
    oval.push(plotPoint(lambda,z,y));
  }
  mesh.wire(oval,colors.oval,.018,true);
  return mesh.finish([]);
}

function joined(staticGeometry, movingGeometry) {
  const geometry = {};
  for (const key of ['positions','normals','colors']) {
    const fixed = staticGeometry[key], moving = movingGeometry[key];
    const array = new Float32Array(fixed.length + moving.length);
    array.set(fixed); array.set(moving,fixed.length);
    geometry[key]=array;
  }
  const fixedIndices=staticGeometry.indices, movingIndices=movingGeometry.indices;
  const indices=new Uint32Array(fixedIndices.length+movingIndices.length);
  indices.set(fixedIndices);
  const vertexOffset=staticGeometry.positions.length/3;
  for(let i=0;i<movingIndices.length;i++) indices[fixedIndices.length+i]=vertexOffset+movingIndices[i];
  return {...geometry,indices,paths:[...staticGeometry.paths,...movingGeometry.paths],anchors:movingGeometry.anchors,tourTargets:movingGeometry.tourTargets};
}

// Draw the direction of instantaneous motion tangent to the physical arc.
function velocityArrow(mesh, bob, angle, velocity, color) {
  if (Math.abs(velocity) < 1e-8) return;
  const sign = Math.sign(velocity);
  const distance = .28 * Math.abs(velocity);
  const tangent = [sign*Math.cos(angle),sign*Math.sin(angle)];
  const at = (along,across=0) => [
    bob[0]+along*tangent[0]-across*tangent[1],
    bob[1]+along*tangent[1]+across*tangent[0],bob[2]+.018
  ];
  const tip = .105+distance, wing = Math.min(.06,distance*.45);
  mesh.wire([at(.105),at(tip)],color,.012);
  mesh.wire([at(tip-wing,wing*.55),at(tip),at(tip-wing,-wing*.55)],color,.012);
}

// Only one static scene is retained. Animation rebuilds the rod, bob and marker.
let cachedLambda, cachedFixed;
export function buildPendulumGeometry({lambda=.5, phase=45}={}) {
  const sample=pendulumSample(lambda,phase);
  if (cachedLambda !== lambda) {
    cachedFixed=fixedScene(lambda,sample);
    cachedLambda=lambda;
  }
  const mesh=new SceneMesh();
  const bob=bobPoint(sample.angle), marker=plotPoint(lambda,sample.z,sample.y);
  // Half a period later both θ and angular velocity change sign. This second
  // time on the same orbit maps to exactly the same point of the Legendre oval.
  const other=bobPoint(-sample.angle);
  const along=t=>pivot.map((v,k)=>v+(other[k]-v)*t);
  for (let i=0; i<6; i++) {
    mesh.wire([along(i/6),along((i+.58)/6)],colors.steel,.012);
  }
  const outline=Array.from({length:36},(_,i)=>{
    const a=i*2*Math.PI/36;
    return [other[0]+.134*Math.cos(a),other[1]+.134*Math.sin(a),other[2]];
  });
  mesh.wire(outline,colors.steel,.013,true);
  velocityArrow(mesh, other, -sample.angle, -sample.velocity, colors.steel);
  mesh.wire([pivot,bob],colors.brass,.024);
  velocityArrow(mesh, bob, sample.angle, sample.velocity, colors.brass);
  mesh.ball(bob,.103,colors.selected);
  mesh.ball(marker,.060,colors.selected);
  return joined(cachedFixed,mesh.finish([bob,marker],{bob,ovalPoint:marker}));
}

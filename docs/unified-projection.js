import {periodRatio} from './legendre.js';

const turn = 2*Math.PI;
export const unifiedPeriodRatio = periodRatio(3/128);
const tiltCos = Math.cos(-0.64);
const tiltSin = Math.sin(-0.64);

function tilt(x,y,z) {
  return [x, tiltCos*y-tiltSin*z, tiltSin*y+tiltCos*z];
}

// The flat torus with periods 1 and i*tau embeds in S³ as the product
// of two circles. A and B each have period 1 in (u,v); their lengths in
// this embedding have ratio b/a = tau. The scene uses the source tau or
// its selected degree-three quotient's tau/3.
export function createUnifiedFiber({angle=0, center=[0,0,0], scale=1, tau=unifiedPeriodRatio}={}) {
  if (!Number.isFinite(angle) || !Number.isFinite(scale) || scale<=0 ||
      !Number.isFinite(tau) || tau<=0 || center.length!==3 || !center.every(Number.isFinite)) {
    throw new RangeError('Choose a finite angle, center, positive scale and period ratio.');
  }
  const a = 1/Math.hypot(1,tau), b = tau*a;
  const theta = angle*Math.PI/180;
  const c = Math.cos(theta), s = Math.sin(theta);

  // A rotation in the plane spanned by e4 and (h,0,k,0). The pole of
  // stereographic projection has first-circle radius |h sin θ| after
  // inverse rotation. Choosing h < b keeps it off the torus at every θ.
  const h = 0.65*b, k = Math.sqrt(1-h*h);
  function rotate(x,y,z,w) {
    const along = h*x+k*z;
    const change = (c-1)*along-s*w;
    return [x+h*change, y, z+k*change, s*along+c*w];
  }

  // On S³ the projected radius is sqrt((1+w)/(1-w)), increasing in w.
  // Its maximum over both circles gives one uniform display scale.
  const poleB = Math.abs(h*s), poleA = Math.hypot(k*s,c);
  const maxW = b*poleB+a*poleA;
  const gap = ((b-poleB)**2+(a-poleA)**2)/2;
  const zoom = scale*Math.sqrt(gap/(1+maxW));

  function sample(u,v) {
    const cu=Math.cos(turn*u), su=Math.sin(turn*u);
    const cv=Math.cos(turn*v), sv=Math.sin(turn*v);
    const [x,y,z,w] = rotate(b*cv,b*sv,a*cu,a*su);
    const den = 1-w;
    const position = tilt(x*zoom/den,y*zoom/den,z*zoom/den);
    const point = position.map((value,i)=>center[i]+value);

    // The torus normal is tangent to S³. Stereographic projection is
    // conformal, with length factor 1/(1-w), so this normal has unit length.
    const [nx,ny,nz,nw] = rotate(-a*cv,-a*sv,b*cu,b*su);
    const normal = tilt(nx+x*nw/den,ny+y*nw/den,nz+z*nw/den);
    return {point,normal};
  }
  return {sample, point:(u,v)=>sample(u,v).point, scale, tau};
}

export function drawUnifiedFiber(mesh, fiber, {highlighted=false,compact=false,muted=false,detailed=false}={}) {
  const resolution = detailed ? 72 : compact ? 24 : 36;
  const quiet=color=>muted ? color.map((s,i)=>.24*s+.76*[.060,.105,.125][i]) : color;
  const grid = highlighted ? [.43,.74,.66] : [.28,.55,.50];
  const skin = highlighted ? [.12,.35,.34] : [.052,.22,.23];
  mesh.surface(resolution,resolution,fiber.sample,quiet(skin));
  // A small offset along the surface normal keeps each thread legible in
  // the WebGL skin. The 2-D fallback reads the same periodic centerlines.
  function thread(varyU,fixed,color,radius) {
    const count = resolution*2;
    const points = Array.from({length:count},(_,i)=>{
      const t=i/count;
      const {point,normal}=varyU ? fiber.sample(t,fixed) : fiber.sample(fixed,t);
      return point.map((value,axis)=>value+radius*.8*normal[axis]);
    });
    mesh.wire(points,quiet(color),radius,true);
  }
  const lines = detailed ? 16 : compact ? 4 : 8;
  for (let i=0;i<lines;i++) {
    const t=(i+.5)/lines;
    thread(true,t,grid,.009*fiber.scale);
    thread(false,t,grid,.006*fiber.scale);
  }
  thread(true,0,[.29,.88,.83],.017*fiber.scale);
  thread(false,0,[.98,.52,.28],.017*fiber.scale);
}

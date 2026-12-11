// For period ratio iτ, the flat rectangle (u,v) modulo Z² has metric
// proportional to du² + τ²dv². In the unit 3-sphere its product embedding is
// (a cos θ, a sin θ, b cos φ, b sin φ), θ=2πu, φ=2πv,
// a=1/√(1+τ²), b=τ/√(1+τ²). Project from (0,1,0,0), ordering the
// three image coordinates as (b cos φ, b sin φ, a cos θ)/(1−a sin θ).
// The denominator is ≥1−a>0. Stereographic projection preserves angles,
// while lengths in the 3-D image vary with position.
const turn = 2 * Math.PI;
const {cos, sin, hypot} = Math;
const tilt = -.72;
const ct = cos(tilt), st = sin(tilt);
const incline = ([x,y,z]) => [x,ct*y-st*z,st*y+ct*z];
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit = a => {const r=hypot(...a);return r?a.map(x=>x/r):[0,0,0]};
const sub = (a,b) => a.map((x,i)=>x-b[i]);
const offset = (p,n,amount) => p.map((x,i)=>x+amount*n[i]);

const palette = {
  surface: [.042,.22,.22],
  grid: [.13,.43,.41],
  majorGrid: [.25,.54,.53],
  a: [.22,.86,.84],
  b: [.94,.45,.23],
  trace: [1,.78,.31]
};

function chart(tau) {
  if (!Number.isFinite(tau) || tau <= 0) throw new RangeError('Expected a positive imaginary period ratio.');
  const a=1/hypot(1,tau), b=tau/hypot(1,tau);
  // A single uniform zoom fits the projected major radius 1/b and
  // tube radius a/b in the shared camera. It preserves the conformal class.
  const scale=2.1*b/(1+a);
  return function sample(u,v,lift=0){
    const theta=turn*u, phi=turn*v, cu=cos(theta), su=sin(theta);
    const cv=cos(phi), sv=sin(phi);
    // Algebraically 1−a sin θ. The equivalent expression near sin θ=1
    // avoids losing the entire denominator at small positive τ.
    const den=su>0 ? b*b/(1+a)+a*cu*cu/(1+su) : 1-a*su;
    const rho=b/den;
    const radial=(su-a)/den;
    const n=incline([radial*cv,radial*sv,b*cu/den]);
    const p=incline([rho*cv*scale,rho*sv*scale,a*cu/den*scale]);
    return {p:offset(p,n,lift),n};
  };
}

export function buildPeriodGeometry({tau,cycle=[1,0],showTrace=true}) {
  if (!Array.isArray(cycle) || cycle.length!==2 || !cycle.every(Number.isSafeInteger))
    throw new RangeError('A cycle is an integer pair.');
  const sample=chart(tau), paths=[];
  const positions=[],normals=[],colors=[],indices=[];
  function vertex(p,n,c){
    const id=positions.length/3;
    positions.push(...p);normals.push(...n);colors.push(...c);
    return id;
  }
  // The smooth skin supplies depth occlusion for the WebGL drawing. The
  // same projected curves are returned for the renderer’s wire-only fallback.
  const nu=72,nv=120;
  for(let j=0;j<nu;j++)for(let k=0;k<nv;k++){
    const {p,n}=sample(j/nu,k/nv);
    vertex(p,n,palette.surface);
    const i=j*nv+k, next=j*nv+(k+1)%nv;
    const down=((j+1)%nu)*nv+k, diagonal=((j+1)%nu)*nv+(k+1)%nv;
    indices.push(i,down,next,next,down,diagonal);
  }

  // Use the local surface normal as the radial tube frame to keep every
  // sweep smooth and periodic, including curves that wind in both directions.
  function wire(samples,radius,color,closed,sides=6){
    const start=positions.length/3, L=samples.length;
    const points=samples.map(s=>s.p);
    paths.push({points:closed?[...points,points[0]]:points,color,radius,closed});
    for(let j=0;j<L;j++){
      const lo=closed?(j+L-1)%L:Math.max(0,j-1);
      const hi=closed?(j+1)%L:Math.min(L-1,j+1);
      const tangent=unit(sub(points[hi],points[lo]));
      const side=unit(cross(samples[j].n,tangent));
      const outward=cross(tangent,side);
      for(let k=0;k<sides;k++){
        const angle=turn*k/sides;
        const n=outward.map((x,i)=>x*cos(angle)+side[i]*sin(angle));
        vertex(offset(points[j],n,radius),n,color);
        if(!closed && j===L-1)continue;
        const i=start+j*sides+k, next=start+j*sides+(k+1)%sides;
        const down=start+((j+1)%L)*sides+k, diagonal=start+((j+1)%L)*sides+(k+1)%sides;
        indices.push(i,down,next,next,down,diagonal);
      }
    }
  }
  function arrow(sampler,t,size,radius,color){
    const {p,n}=sampler(t);
    const tangent=unit(sub(sampler(t+.00005).p,sampler(t-.00005).p));
    const side=unit(cross(n,tangent));
    const base=offset(p,tangent,-size);
    const wing=size*.46;
    wire([{p:offset(base,side,wing),n},{p,n},{p:offset(base,side,-wing),n}],radius,color,false,7);
  }
  function curve(m,n,u,v,radius,color,marked=false){
    const lift=marked?radius*1.6:.003;
    const sampler=t=>sample(u+m*t,v+n*t,lift);
    // Calculations on Z² can reach large integers. The viewer bounds
    // the legible winding range; cap sampling to bound GPU memory as well.
    const steps=Math.min(4096,Math.ceil((marked?152:96)*Math.max(Math.abs(m),Math.abs(n))));
    const samples=Array.from({length:steps},(_,i)=>sampler(i/steps));
    wire(samples,radius,color,true,marked?9:5);
    if (marked) {
      for(const t of [.08,.41,.74])arrow(sampler,t,radius*7,radius*.64,color);
      // Keep the arrow on an actual strand sample, on the near side of its
      // initial view. The world position then follows the visitor's camera.
      return samples.reduce((front,item)=>item.p[2]>front.p[2]?item:front).p;
    }
  }
  const parallels=16,meridians=Math.min(72,Math.max(24,Math.round(parallels*tau)));
  for(let j=0;j<parallels;j++) curve(0,1,(j+.5)/parallels,0,.004,j%4?palette.grid:palette.majorGrid);
  for(let j=0;j<meridians;j++) curve(1,0,0,(j+.5)/meridians,.004,j%4?palette.grid:palette.majorGrid);
  curve(1,0,0,-.10,.018,palette.a,true);
  const tourTargets={cycleB:curve(0,1,.06,0,.018,palette.b,true)};
  // Translating the representative on the torus preserves its homology class
  // and keeps a primitive basis cycle visible alongside the transported cycle.
  if(showTrace && (cycle[0]||cycle[1]))tourTargets.cycle=curve(cycle[0],cycle[1],.15,.08,.022,palette.trace,true);
  return {positions:Float32Array.from(positions),normals:Float32Array.from(normals),
    colors:Float32Array.from(colors),indices:Uint32Array.from(indices),anchors:[],tourTargets,paths};
}

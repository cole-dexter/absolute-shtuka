import {SceneMesh} from './base-geometry.js?v=cover-1';
import {dialSize} from './transfer.js?v=atlas-2';
import {buildAtlasGeometry} from './atlas-geometry.js';
import {wittReading} from './arithmetic-digits.js';

const tau=Math.PI*2;
const {cos,sin}=Math;
const aqua=[.27,.91,.81], patina=[.08,.47,.45], shadow=[.09,.29,.33];
const copper=[.97,.45,.18], bronze=[.64,.28,.11], gold=[1,.77,.35], silver=[.59,.77,.79];
const sample=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/n));
const path=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));

// Tilt each dial in space. Positive angles run clockwise from twelve.
function frame(center,yaw,pitch) {
  return (angle,r=1,z=0)=>{
    const x=r*sin(angle), y=r*cos(angle);
    const w=y*sin(pitch)+z*cos(pitch);
    return [center[0]+x*cos(yaw)+w*sin(yaw),center[1]+y*cos(pitch)-z*sin(pitch),
      center[2]+w*cos(yaw)-x*sin(yaw)];
  };
}

function hoop(mesh,at,r,z,color,width,n=108) {
  mesh.wire(sample(n,t=>at(tau*t,r,z)),color,width,true);
}

// A single ticked band represents a factor p. All other filigree is decorative.
function band(mesh,at,count,r,z,extra) {
  const low=extra?bronze:patina, high=extra?gold:aqua;
  for(const d of [-1,1]) hoop(mesh,at,r+d*.057,z,extra?copper:patina,.014);
  for(let i=0;i<count;i++) {
    const a=tau*i/count;
    mesh.wire([at(a,r-.055,z),at(a,r+.055,z)],i%5?low:high,.008);
  }
  mesh.ball(at(0,r,z),.045,gold);
}

// Crossed strands on a torus with a small threefold undulation in its profile.
function basket(mesh,at,r,tube,thin,metal) {
  const n=thin?8:16;
  for(let i=0;i<n;i++) for(const sign of [-1,1]) {
    const color=metal ? (sign===1?bronze:copper) : (sign===1?patina:shadow);
    mesh.wire(sample(thin?84:144,t=>{
      const a=t*tau, b=sign*3*a+tau*i/n;
      const scale=tube*(1+.18*sin(3*a)+.036*sign*cos(3*n*a));
      return at(a,r+cos(b)*scale,sin(b)*scale);
    }),i===0?gold:color,thin?.009:.011,true);
  }
}

function primePair(mesh,r) {
  const centers=[[-1.34,.15,0],[1.34,-.15,0]];
  const targets={}, bands=[];
  const frames=centers.map((c,i)=>frame(c,i?-.34:.42,i?-.46:.22));
  r.factors.forEach(({p,exponent},i)=>{
    const at=frames[i];
    basket(mesh,at,.84,.207,false,false);
    hoop(mesh,at,.57,.01,silver,.013);
    hoop(mesh,at,.54,.025,patina,.014);
    band(mesh,at,p,1.14,0,false);
    bands.push(p);
    const extra=exponent===2;
    if(extra) {
      band(mesh,at,p,.915,.45,true);
      bands.push(p);
      for(let k=0;k<12;k++) mesh.wire(path(15,t=>at(tau*k/12+.28*t,1.08-.17*t,.45*t)),bronze,.011);
    }
    for(let k=0;k<9;k++) {
      const a=k*tau/9;
      mesh.wire(path(40,t=>at(a+1.8*t,.53-.31*t,-.1*sin(Math.PI*t)+.025)),k%3?patina:silver,.009);
    }
    hoop(mesh,at,.22,.02,gold,.018);
    const digit=wittReading(p,exponent).components.at(-1);
    const angle=tau*digit/p;
    const tip=at(angle,extra?.915:1.14,extra?.45:0);
    mesh.wire(path(28,t=>at(angle,(extra?.915:1.14)*t,.02*(1-t)+(extra?.45:0)*t+.25*sin(Math.PI*t))),gold,.019);
    mesh.ball(tip,.064,gold);
    mesh.ball(at(0,0,.02),.085,gold);
    targets['dial'+p]=tip;
    if(extra) targets.layer181=at(.85,.915,.45);
  });
  // Both contacts come from the same moving mark. Join the two inner rims.
  for(let j=0;j<9;j++) {
    const a=j*tau/9;
    const l=frames[0](Math.PI/2+.3*cos(a),.54,.025);
    const h=frames[1](-Math.PI/2+.3*cos(a),.54,.025);
    mesh.wire(path(72,t=>{
      const theta=a+tau*t, bulge=sin(Math.PI*t);
      return [l[0]*(1-t)+h[0]*t,l[1]*(1-t)+h[1]*t+.36*bulge*cos(theta),
        l[2]*(1-t)+h[2]*t+.55*bulge*sin(theta)];
    }),j%3===0?gold:patina,j%3===0?.016:.009);
  }
  const out=mesh.finish(centers,targets);
  out.bands=bands;
  out.stationBounds=centers.map(center=>({center,radius:1.29}));
  out.defaultView={yaw:.045,pitch:.08};
  return out;
}

// The finite subgroup example uses the same generator on every dial.
// Index order follows the arrows. Positions of the dials have no metric role.
function ghostClocks(mesh,r) {
  const centers=r.steps===1?[[-1.83,-.36,-.1],[0,.58,.18],[1.83,-.36,-.1]]:
    [[-2.58,.28,-.27],[-.86,-.28,.18],[.86,.28,.18],[2.58,-.28,-.27]];
  const targets={},pins=[];
  r.ghosts.forEach((g,i)=>{
    const dropped=i<r.steps;
    const at=frame(centers[i],-.085*centers[i][0],.08);
    basket(mesh,at,.731,.115,true,dropped);
    hoop(mesh,at,.575,.03,dropped?copper:aqua,.017,76);
    for(let k=0;k<dialSize;k++) {
      const a=tau*k/dialSize;
      mesh.wire([at(a,k?.47:.38,.03),at(a,.58,.03)],k?silver:gold,k?.015:.024);
    }
    const end=at(tau*g/dialSize,.485,.06);
    targets['ghost'+i]=end;
    mesh.wire([at(0,0,.06),end],gold,.025);
    mesh.ball(end,.06,gold);
    mesh.ball(at(0,0,.06),.065,silver);
    pins.push(at(0,.81,.04));
    if(i===0) return;
    const prev=centers[i-1], next=centers[i];
    for(const sign of [1,-1]) mesh.wire(path(32,t=>{
      const pos=prev.map((x,k)=>x+(next[k]-x)*(.34+.32*t));
      pos[2]+=.095*sign*sin(Math.PI*t);
      return pos;
    }),gold,.013);
  });
  const out=mesh.finish(pins,targets);
  out.stationBounds=centers.map(center=>({center,radius:.96}));
  out.defaultView={yaw:0,pitch:0};
  return out;
}

export function buildTransferGeometry(reading) {
  if(reading.view==='atlas') return buildAtlasGeometry(reading);
  const mesh=new SceneMesh();
  return reading.view==='pair'?primePair(mesh,reading):ghostClocks(mesh,reading);
}

// Only the rim, strand count and prime assigned to a bundle have arithmetic
// meaning. Its embedding and the transverse rings illustrate the construction.
import {SceneMesh} from './base-geometry.js?v=cover-1';

const {PI,sin,cos}=Math, turn=2*PI;
const teal=[.19,.84,.77], ice=[.51,.84,.91], blue=[.23,.54,.73], pine=[.055,.36,.38];
const gold=[1,.80,.31], copper=[1,.37,.11], brass=[.76,.46,.16];
const path=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const circle=(n,f)=>Array.from({length:n},(_,i)=>f(turn*i/n));
const center=[0,-.43,-.5];

// A twisted bundle joins each rim to the mark in the middle.
function funnel([x,y,z],hand) {
  const phi=Math.atan2(y-center[1],x);
  return (t,angle,offset=0)=>{
    const roll=angle+hand*2.8*(t-1);
    const r=.16+.49*t**4+.20*sin(PI*t)**2+.14*t+offset;
    const twist=hand*.32*sin(PI*t);
    const pitch=1.24-1.16*t;
    const across=r*cos(roll)+twist;
    const along=r*sin(roll)*cos(pitch);
    return [
      t*x-sin(phi)*across+cos(phi)*along,
      center[1]+t*(y-center[1])+cos(phi)*across+sin(phi)*along,
      center[2]+t*(z-center[2])+r*sin(roll)*sin(pitch)+.38*sin(PI*t)
    ];
  };
}

export function buildAtlasGeometry({groups,chosen}) {
  const mesh=new SceneMesh();
  const rims=[[-2,-.61,.18],[.06,1.22,.43],[2,-.48,.02]];
  const strands=[],beads=[];
  const metal=[teal,ice,blue];
  groups.forEach((group,k)=>{
    const at=funnel(rims[k],k===1?-1:1);
    for(let i=1;i<=24;i++) {
      const t=i/24;
      mesh.wire(circle(60,a=>at(t,a)),i===24?gold:i%6===0?metal[k]:pine,i===24 ? .017 : .006,true);
    }
    for(let i=0;i<8;i++) {
      mesh.wire(circle(180,a=>{
        const w=6*a+turn*i/8;
        return at(1+.026*sin(w),a,.104+.044*cos(w));
      }),i===0?brass:metal[k],.009,true);
    }
    group.forEach(({p,order,depth},index)=>{
      const a=turn*index/group.length+[.56,.62,-.6][k];
      const selected=p===chosen.p;
      for(let j=0;j<order;j++){
        const d=(j-(order-1)/2)*turn/group.length;
        const color=selected?gold:depth>1?copper:j?pine:metal[k];
        const points=path(70,t=>{
          const arch=sin(PI*t);
          const pos=at(t,a+(selected ? .80 : .31)*d*arch**.56,.016*sin(turn*5*t+j)*arch);
          if(selected) pos[2]+=.6*arch+.18*(1-t);
          return pos;
        });
        mesh.wire(points,color,selected ? .021 : depth>1 ? .019 : j ? .009 : .013);
        strands.push({p,tip:points.at(-1)});
      }
      const tip=at(1,a);
      beads.push({p,tip});
      mesh.ball(tip,selected ? .081 : .048,selected?gold:depth>1?copper:metal[k]);
      // A copper collar remains visible when 181 is selected in gold.
      if(depth>1 || selected) {
        for(const rad of [.115,.143]) mesh.wire(circle(32,b=>
          [tip[0]+rad*cos(b),tip[1]+rad*sin(b),tip[2]+.045]),
          depth>1?copper:gold,.014,true);
      }
    });
  });
  // A small armillary sphere marks the common source [21]P.
  const hub=[center[0],center[1],center[2]+.32];
  mesh.ball(hub,.148,gold);
  for(let i=0;i<12;i++){
    const a=turn*i/12;
    mesh.wire(circle(56,b=>[hub[0]+.305*cos(b),hub[1]+.305*sin(b)*cos(a),
      hub[2]+.305*sin(b)*sin(a)]),i%3?brass:gold,.011,true);
  }
  const anchors=rims.map(([x,y,z],i)=>i===1?[x-.16,y-.055,z]:[x,y,z]);
  const scene=mesh.finish(anchors);
  scene.defaultView={yaw:0,pitch:0};
  scene.stationBounds=rims.map(center=>({center,radius:1.1}));
  return {...scene,beads,strands};
}

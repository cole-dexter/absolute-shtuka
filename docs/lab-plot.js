import {contacts, ranks, marks, slice, coefficients, orders} from './lab-data.js';

const tau=2*Math.PI, gold='#ffbc65', mint='#6cebd0', blue='#88baff', white='#ecfff9';
const {sin,cos}=Math;

// Orthographic projection. Coordinates are schematic except for the marked
// data (contact counts and depths, tensor support, degrees and percentages).
export function paint(canvas,scene,v,angle) {
  const w=canvas.clientWidth,h=canvas.clientHeight,ratio=Math.min(2,devicePixelRatio);
  canvas.width=w*ratio;canvas.height=h*ratio;
  const ctx=canvas.getContext('2d'), scale=Math.min(w/760,h/400);
  if(!scale)return [];
  ctx.scale(scale*ratio,scale*ratio);
  ctx.translate(w/(2*scale),h/(2*scale));
  const targets=[];
  const size=Math.max(14,11/scale);
  function line(points,c,width=1,fill=false) {
    ctx.beginPath();
    for(const [x,y] of points) ctx.lineTo(x,y);
    ctx.strokeStyle=c;ctx.lineWidth=width;
    if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
    ctx.stroke();
  }
  function dot([x,y],r,c,glow=0) {
    ctx.beginPath();ctx.arc(x,y,r,0,tau);
    ctx.fillStyle=c;ctx.shadowColor=c;ctx.shadowBlur=glow*ratio;
    ctx.fill();ctx.shadowBlur=0;
  }
  function label([x,y],txt,c=white,align='center',s=size) {
    ctx.fillStyle=c;ctx.font='500 '+s+'px monospace';
    ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(txt,x,y);
  }
  function target([x,y],value) {
    targets.push([w/2+x*scale,h/2+y*scale,value]);
  }
  function project(x,y,z,tilt=.32,roll=-.14) {
    const a=x*cos(angle)-z*sin(angle), b=z*cos(angle)+x*sin(angle);
    const t=b*tilt+y*Math.sqrt(1-tilt**2);
    return [a*cos(roll)-t*sin(roll),a*sin(roll)+t*cos(roll),b];
  }
  if(scene===0) {
    const ring=(i,t,r=237)=>project(r*cos(t),i*96,r*sin(t));
    const circle=(i,r)=>Array.from({length:181},(_,j)=>ring(i,j*tau/180,r));
    const beads=[];
    for(let j=0;j<128;j++) {
      const t=tau*j/128;
      const path=Array.from({length:61},(_,k)=>{
        const f=k/30-1;
        return ring(f,t+.58*f,237-82*sin(Math.PI*(f+1))**2);
      });
      line(path,j%8?'#48dfd530':'#71f3d58c',j%8?.85:1.25);
    }
    for(let k=-1;k<=1;k++) {
      const key=['0','1','∞'][k+1],c=[blue,mint,'#a3d8f1'][k+1];
      for(const r of [216,227,237,247,258]) line(circle(k,r),c+(r===237?'ef':'46'),r===237?2:1);
      for(let j=0;j<120;j++)line([ring(k,j*tau/120,247),ring(k,j*tau/120,j%5?251:258)],c+'99');
      const group=contacts.filter(p=>p.label===key);
      group.forEach((p,i)=>{
        const t=1.18+tau*(i-group.indexOf(contacts[1]))/group.length;
        const xyz=ring(k,t);
        beads.push({xyz,i:contacts.indexOf(p),c,t,k});
      });
      label([-320,k*103],key,c,'center',size+7);
      line([[-296,k*103],[-273,k*103],ring(k,Math.PI-angle,258)],c+'85',1.3);
    }
    const selected=beads.find(b=>b.i===v);
    for(const {xyz,i,c} of beads.sort((a,b)=>a.xyz[2]-b.xyz[2])) {
      target(xyz,i);
      dot(xyz,8,'#0a252c');dot(xyz,5.5,i===1?gold:c,8);
      dot([xyz[0]-1,xyz[1]-1],2,white);
    }
    const {xyz:[x,y],t,k}=selected;
    line(Array.from({length:61},(_,i)=>ring(k,t+(i-30)/100)),gold,3);
    const end=Math.max(-168,Math.min(168,y-57));
    line([[x,y],[x+27,end],[278,end]],gold,1.8);
    dot([x,y],18,gold+'55',15);dot([x,y],11,gold,16);dot([x,y],5,white);
    const prime=contacts[v].p;
    label([325,end],prime.length<=4?prime:'p',gold,'center',size+3);
    return targets;
  }
  if(scene===1) {
    for(let k=0;k<4;k++){
      const pt=(x,y)=>project(x*50,(k-1.5)*84,y*50,.32,-.04);
      const active=v===k,c=k===3?gold:mint;
      const a=pt(-2,-2),b=pt(2,-2),d=pt(-2,2);
      line([a,b,pt(2,2),d],active?c:c+'78',1.5,active?'#105455cb':'#123c4659');
      for(let j=-1;j<=1;j++){
        line([pt(-2,j),pt(2,j)],c+'65');line([pt(j,-2),pt(j,2)],c+'65');
      }
      const mat=slice(k);
      mat.forEach((row,i)=>row.forEach((n,j)=>{
        const pos=pt(j-2,i-2);
        dot(pos,n?active?8:5:2,n?c:'#91c9c9aa',n&&active?14:0);
        target(pos,k);
      }));
      const y=(k-1.5)*84;
      line([[155,y],[198,y]],active?c:c+'80');
      label([213,y],['X','Y','Z','Shift'][k],active?white:c,'left',size+4);
    }
    marks.forEach((name,i)=>label([-280,-140+i*70],name,white));
    for(let j=0;j<4;j++)label([-280,-105+j*70],'↓',gold);
    return targets;
  }
  if(scene===2) {
    const a=coefficients(5,v),first=a.findIndex((d,j)=>j>0&&d);
    for(let i=0;i<=4;i++) {
      line([[-305,122-i*60],[320,122-i*60]],'#8edcc448');
      label([-333,122-i*60],String(i),'#abd1d0');
    }
    for(let j=1;j<=25;j++) {
      const x=-284+(j-1)*24.4,c=j===first?gold:mint;
      line([[x,122],[x,122-60*(a[j]||0)]],c,8);
      dot([x,122-60*(a[j]||0)],a[j]?7:3,j<=v?c:'#497679',a[j]?12:0);
      if(j===1||j%5===0||j===first)label([x,154],String(j),c);
    }
    label([0,-168],'(1 + T)ᵐ − 1   mod 5',white,'center',size+4);
    return targets;
  }
  if(scene===3) {
    const [m,r]=orders(5,v);
    for(const [i,name,last,c] of [[0,'Integral',m,mint],[1,'Residue',r,gold]]) {
      const y=i*155-48;
      label([-320,y-47],name,c,'left',size+3);
      label([320,y-47],'order '+last,white,'right',size+3);
      for(let j=1;j<=25;j++){
        const x=-312+(j-1)*26;
        line([[x,y-12],[x,y+12]],j<=last?c:'#325159',12);
        if(last===j){dot([x,y],12,c,18);dot([x,y],5,'#06262b')}
        if((j%5===0&&j!==last-1)||j===last)label([x,y+42],String(j),j===last?white:'#a1c6ca');
      }
    }
    return targets;
  }
  for(const p of [0,25,50,75,100]) {
    const y=129-2.6*p;
    label([-303,y],p+'%','#c1dcdc','right');
    line([[-288,y],[330,y]],'#8edcc449');
  }
  ranks.forEach(([,left,loss],i)=>{
    const x=-273+i*29,y=129-(1000-loss)*.26,c=left?gold:mint;
    if(v===i+1)line([[x,138],[x,-145]],'#ffffff2c',28);
    line([[x,129],[x,y]],c,14);
    if(left)line([[x,y],[x,-131]],gold+'45',14);
    if(v===i+1)dot([x,y],7,white,14);
    if(i%4===0)label([x,160],String(i+1),white);
    target([x,y],i+1);
  });
  return targets;
}

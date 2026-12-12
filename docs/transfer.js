// JET-TRANSFER.md. The rank-21 calculation and generic 19-torsion example
// use different inputs to the same comparison.
import {atlasHash, atlasModel, atlasReading, atlasRoute, createAtlasControls} from './contact-atlas.js';
import {wittReading} from './arithmetic-digits.js';

const mod = (x,n) => ((x%n)+n)%n;
const number = n => n.toLocaleString('en-US');

function inverse(a,n) {
  let r=n, s=mod(a,n), u=0, v=1;
  while(s) {
    const q=Math.floor(r/s);
    [r,s,u,v]=[s,r-q*s,v,u-q*v];
  }
  if(r!==1) throw new RangeError('Non-unit in the elliptic addition formula');
  return mod(u,n);
}

function contact(p) {
  // All intermediate products here are bounded by 4*(181^3)^2 < 2^53.
  const h=p**3, x=mod(-15*inverse(4,h),h), y=mod(183*inverse(8,h),h);
  let u=x, v=y;
  for(let i=1; i<21; i++) {
    if(u%p===0) throw new Error('Earlier boundary contact');
    const slope=i===1 ? mod(mod(3*u*u,h)*inverse(2*v,h),h)
                     : mod((v-y)*inverse(u-x,h),h);
    const next=mod(slope*slope-u-x,h);
    v=mod(slope*(u-next)-v,h);
    u=next;
  }
  if(u%p!==0 || (v+24)%p!==0 || !u) throw new Error('Check the contact precision');
  const squares=new Array(p).fill(0);
  for(let j=0;j<p;j++) squares[j*j%p]++;
  const count=1+squares.reduce((sum,_,j)=>sum+squares[(j**3+576)%p],0);
  return {p, count, trace:p+1-count, x:u, depth:u%(p*p)===0 ? 2 : 1};
}

export const contacts = [163,181].map(contact);
export const dialSize = 19;
const initial = {view:'pair', full:true, p:181, steps:1, x:3, y:7, prime:'181', slot:1};

export function transferRoute(view, query) {
  const params=new URLSearchParams(query);
  if(view==='atlas') return {...initial,view,...atlasRoute(params)};
  const digit=key=>/^(?:[0-9]|1[0-8])$/.test(params.get(key)) ? +params.get(key) : initial[key];
  return {...initial, view:view==='jet'?'jet':'pair', full:params.get('count')!=='once',
    p:params.get('p')==='163'?163:181, steps:params.get('steps')==='2'?2:1,
    x:digit('x'), y:digit('y')};
}

export function transferHash({view,full,p,steps,x,y,prime,slot}) {
  if(view==='atlas') return atlasHash({prime,slot});
  return view==='pair' ? '#transfer'+(full?'':'?count=once')
    : '#transfer/jet?'+new URLSearchParams({p,steps,x,y});
}

export function transferReading({view, full, p, steps, x, y, prime, slot}) {
  if(view==='atlas') return atlasReading({prime,slot});
  if(view==='pair') {
    const factors=contacts.map(c=>({...c, exponent:full?c.depth:1}));
    const radical=factors.reduce((n,c)=>n*c.p,1);
    const minimum=factors.reduce((n,c)=>n*c.p**c.exponent,1);
    return {view,factors,radical,minimum,ratio:minimum/radical};
  }
  const input=contacts.find(c=>c.p===p);
  if(view!=='jet'||!input||![1,2].includes(steps)||
    ![x,y].every(j=>Number.isInteger(j)&&j>=0&&j<dialSize)) throw new RangeError('Invalid transfer');
  const a=input.trace;
  let left=x, right=y;
  for(let i=0;i<steps;i++) [left,right]=[mod(a*left-right,dialSize),mod(p*left,dialSize)];
  const ghosts=[left,right];
  for(let i=0;i<steps;i++) ghosts.push(mod(a*ghosts.at(-1)-p*ghosts.at(-2),dialSize));
  return {view,p,trace:a,steps,ghosts,minimum:p**steps};
}

const qName = i=>'Q'+'₀₁₂₃'[i];
export function transferModel(settings) {
  const r=transferReading(settings);
  if(r.view==='atlas') return atlasModel(r);
  if(r.view==='pair') return {
    title:'Two prime contacts at the 21st multiple of P', status:'21st multiple of P',
    text:'Each band of ticks adds one prime factor. The gold hand shows the current Witt component, read clockwise from zero at the top.',
    labels:r.factors.map(c=>String(c.p)),
    names:r.factors.map(c=>'Order '+(1+c.exponent)+' jet'),
    tags:r.factors.map(c=>c.exponent===1?'× '+c.p:'× '+c.p+'²'),
    details:r.factors.map(c=>'On Y² = X³ + 576, the horizontal coordinate of [21]P is '+number(c.x)+' modulo '+c.p+'³. It contains '+(c.depth===1?'one factor':'two factors')+' of '+c.p+'. The gold hand reads '+wittReading(c.p,c.exponent).components.at(-1)+'. '+(c.depth>c.exponent?'The second factor is hidden in the once-only count.':c.exponent===2?'The copper band counts the extra factor of 181.':'The first component is nonzero, so the contact ends here.')),
    formula:'D = '+r.factors.map(c=>c.p+(c.exponent===1?'':'²')).join(' × ')+' = '+number(r.minimum),
    foot:'For this pair, D is the least positive multiplier allowing an integral lift through the selected Frobenius shifts. The 21st multiple of P is the first to meet the boundary at either of these primes. Spacing and connecting threads are illustrative.'
  };
  const pair=r.ghosts.slice(-2);
  return {
    title:'Frobenius transfer on a cyclic subgroup', status:'Order 19',
    text:'Each clock shows one output coordinate, called a ghost. Move either input. The shift drops the copper clocks and keeps the last two.',
    labels:r.ghosts.map((_,i)=>qName(i)),
    names:r.ghosts.map((_,i)=>i<r.steps?'Dropped by shift':'Retained by shift'),
    tags:r.ghosts.map(g=>g+' / 19'),
    details:r.ghosts.map((g,i)=>qName(i)+' is '+g+' times the generator of a cyclic subgroup of order 19. '+(i<r.steps?'Frobenius discards this coordinate.':'The multiplier '+number(r.minimum)+' sends input '+(i===r.steps?'X':'Y')+' here modulo 19.')),
    formula:'F'+(r.steps===2?'²':'')+'s'+(r.steps===2?'₃':'₂')+'(X, Y) = ['+number(r.minimum)+'](X, Y) = ('+pair.join(', ')+') mod 19',
    foot:'Take a point of order 19 on the complex elliptic curve and count its multiples clockwise from the top. This tests the generic formula on a finite subgroup. Minimality comes from integrality on the whole jet space.'
  };
}

export function createTransfer(root, update) {
  let state={...initial};
  const get=id=>root.querySelector('#tr-'+id);
  const buttons=[...root.querySelectorAll('button[data-setting]')];
  const showAtlas=createAtlasControls(get('atlas'),set);
  function refresh() {
    const r=transferReading(state);
    const pair=r.view==='pair';
    get('pair').hidden=!pair;
    get('jet').hidden=r.view!=='jet';
    get('atlas').hidden=r.view!=='atlas';
    get('reading').hidden=r.view==='atlas';
    for(const b of buttons) b.setAttribute('aria-pressed', String(String(state[b.dataset.setting])===b.value));
    if(r.view==='atlas') return showAtlas(r);
    get('cost').textContent=number(r.minimum);
    get('summary').textContent=pair ? (r.ratio>1?'163 × 181²  ·  181 times the first count':'163 × 181  ·  one factor per prime')
      : state.p+(state.steps===2?'²':'')+' × ('+state.x+', '+state.y+') ≡ ('+r.ghosts.slice(-2).join(', ')+') mod 19';
    if(!pair) {
      for(const id of ['x','y']) {
        get(id).value=state[id];
        get(id+'-value').textContent=state[id];
      }
      get('ghosts').textContent='('+r.ghosts.slice(0,r.steps).join(', ')+'  |  '+r.ghosts.slice(-2).join(', ')+')';
      get('trace').textContent=r.trace;
    }
  }
  function set(key,value) {
    if(state[key]===value) return;
    state[key]=value;
    refresh();
    update(key==='view'||key==='steps');
  }
  for(const button of buttons) button.addEventListener('click',()=>{
    const key=button.dataset.setting;
    set(key,key==='view'?button.value:key==='full'?button.value==='true':Number(button.value));
  });
  for(const key of ['x','y']) get(key).addEventListener('input',e=>set(key,+e.target.value));
  return {
    restore(view,query){state=transferRoute(view,query); refresh();},
    hash:()=>transferHash(state), model:()=>transferModel(state), reading:()=>transferReading(state)
  };
}

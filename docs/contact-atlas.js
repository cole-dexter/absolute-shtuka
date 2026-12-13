// A finite window on the cubic map t=(24-Y)/48. See research/jets/CONTACT-ATLAS.md.
import {atlasPrimes} from './atlas-data.js';

export const rims = ['0','1','∞'];
const slots = [0,1,2,3,4];

// The linear, quadratic and cubic coefficients have valuations 2m, m and 0.
// Slot j sees coefficients modulo p^(j+1).
export function slotOrder(depth,j) {
  return j<depth ? 3 : j<2*depth ? 2 : 1;
}

export function atlasRoute(params) {
  const prime = params.get('prime');
  return {
    prime:atlasPrimes.some(c=>c.p===prime) ? prime : '181',
    slot:slots.find(j=>String(j)===params.get('slot')) ?? 1
  };
}

export function atlasHash({prime,slot}) {
  const params=new URLSearchParams();
  if(prime!=='181') params.set('prime',prime);
  if(slot!==1) params.set('slot',slot);
  return '#transfer/atlas'+(params.size?'?'+params:'');
}

export function atlasReading({prime,slot}) {
  const rows=atlasPrimes.map(c=>({...c,order:slotOrder(c.depth,slot)}));
  const chosen=rows.find(c=>c.p===prime);
  const groups=rims.map(label=>rows.filter(c=>c.label===label));
  const total=rows.reduce((sum,c)=>sum+c.order,0);
  return {view:'atlas',slot,groups,chosen,total};
}

export function atlasModel({chosen,slot,groups,total}) {
  return {
    title:atlasPrimes.length+' known first contacts of the 21st multiple of P',
    status:'[21]P · '+atlasPrimes.length+' primes',
    text:'Each bead is a prime where the point first meets the boundary. Its rim tells you where. The gold path follows your prime. Copper marks the extra layer at 181.',
    labels:rims,
    names:['Boundary at zero','Boundary at one','Boundary at infinity'],
    tags:groups.map(group=>group.length+' primes'),
    details:groups.map((group,i)=>{
      const location=['numerator of t','numerator of 1 − t','denominator of t'][i];
      const tail=['All first contacts on this rim are known, including a 116-digit prime.','The factor 181 occurs six times in the numerator of 1 − t. A 144-digit composite remains here.','The first contacts on this rim are fully factored.'][i];
      return 'These '+group.length+' primes divide the '+location+' in lowest terms. The smallest is '+group[0].p+'. '+tail;
    }),
    formula:'Slot '+slot+' · '+total+' strands for '+atlasPrimes.length+' primes · order '+chosen.order+' at '+chosen.p,
    foot:'On Y² = X³ + 576 we take t = (24 − Y)/48. The first contacts over zero and infinity are fully factored. One composite remains over one. The counts come from arithmetic. The surface and the spacing are illustrative.'
  };
}

export function createAtlasControls(root,change) {
  const get=id=>root.querySelector('#atlas-'+id);
  const picker=get('prime');
  for(const {p,label} of atlasPrimes) picker.add(new Option(p+'  →  '+label,p));
  picker.addEventListener('change',()=>change('prime',picker.value));
  const buttons=Array.from(root.querySelectorAll('[data-slot]'));
  for(const button of buttons) button.addEventListener('click',()=>change('slot',Number(button.dataset.slot)));
  return ({chosen,slot})=>{
    picker.value=chosen.p;
    for(const b of buttons) b.setAttribute('aria-pressed',String(Number(b.dataset.slot)===slot));
    get('depth').textContent=chosen.depth;
    get('euler').textContent=3*chosen.depth; // all listed primes are larger than 6
    get('order').textContent=chosen.order;
    get('explanation').textContent=[
      '', 'A linear term survives.', 'The first surviving term is quadratic.',
      'Only the cubic and higher terms survive.'
    ][chosen.order]+' At 163 the order is '+slotOrder(1,slot)+', at 181 it is '+slotOrder(2,slot)+'.';
  };
}

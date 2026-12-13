import {atlasPrimes} from './atlas-data.js';
import {orbitCertificates} from './orbit-certificates.js';

export const contacts = atlasPrimes;
export const ranks = orbitCertificates;
export const marks = ['O','P','2P','3P','4P'];
// Primitive representatives of O through 4P in the ordinary plane embedding.
export const points = [
  [0n,1n,0n],
  [-30n,183n,8n],
  [121303380n,-494391309n,14526784n],
  [1940630777719876830n,8546494108076860067n,110778728995683000n],
  [-3773945370309966431219942818181160n,-7244528443524108073316654410465731n,520125545944231893816378371167744n]
];
export function slice(k) {
  return points.map((point,i)=>points.map((_,j)=>k===3 ? BigInt(j===i+1) : i===j ? point[k] : 0n));
}
const det = ([a,b,c],[d,e,f],[g,h,i])=>a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);
function fraction(n,d) {
  if (!d) throw RangeError('Degenerate configuration');
  let x=n,y=d;
  while(y) [x,y]=[y,x%y];
  const g=d/x<0n ? -x : x;
  return d===g ? String(n/g) : n/g+'/'+(d/g);
}
export function ratios([o,p,q,r,s]) {
  const [a,b,c]=[det(r,p,q),det(o,r,q),det(o,p,r)];
  const [u,v,w]=[det(s,p,q),det(o,s,q),det(o,p,s)];
  return [fraction(v*c,w*b),fraction(u*c,w*a)];
}
export function coefficients(p,m) {
  let c=1n;
  return Array.from({length:m+1},(_,j)=>{
    if(j) c=c*BigInt(m-j+1)/BigInt(j);
    return Number(c%BigInt(p));
  });
}
export function orders(p,n) {
  return [p*(n-1)+1,p*n];
}
export function reading(i,v) {
  switch(i) {
    case 0: {
      const {p,depth,label}=contacts[v];
      return ['Depth '+depth+'  ·  boundary '+label, depth===2
        ? '181² contributes two factors. Counting this prime once leaves an extra factor of 181.'
        : 'This prime contributes one factor. Counting it once retains its entire weight.'];
    }
    case 1: {
      return v===3 ? ['Four links preserve order','The shift connects adjacent columns. Its successive kernels distinguish O, P, 2P, 3P and 4P.']
        : [['X','Y','Z'][v]+' · '+slice(v).flat().filter(Boolean).length+' nonzero entries','Each diagonal position gives one coordinate of a point. The ordered points determine two ratios that recover the marked curve.'];
    }
    case 2: {
      const a=coefficients(5,v);
      const j=a.findIndex((d,k)=>k>0 && d);
      return ['First visible term · order '+j,'Coefficient '+a[j]+' at order '+j+'. '+(j===1?'The first differential sees this contact.':'The first differential is zero. A higher term reveals the contact.')];
    }
    case 3: {
      const [m,r]=orders(5,v);
      return ['Orders '+m+' and '+r,'The integral ring retains the signal at order '+m+'. Reducing to the residue field delays it to order '+r+'.'];
    }
    default: {
      const [count,left,loss]=ranks[v-1];
      return [(left?'At least ':'')+((1000-loss)/10).toFixed(1)+'% retained', count+' certified prime'+(count===1?'':'s')+'. '+(left?left+' composite remainder'+(left>1?'s leave':' leaves')+' the precise fraction unknown.':'Complete factorization. No repeated first-contact factors here.')];
    }
  }
}

export const sources = [
  ['What is meant by a shtuka over Spec ℤ?', 'Peter Scholze · first-hand clarification · December 10, 2026', 'https://mathoverflow.net/a/519575'],
  ['The Legendre connection', 'Kiran S. Kedlaya · IPAM lecture · slide 18', 'https://helper.ipam.ucla.edu/publications/scws1/scws1_6220.pdf#page=35'],
  ['abc and truncated boundary counts', 'Paul Vojta · A more general abc conjecture · §2', 'https://arxiv.org/abs/math/9806171'],
  ['Dirichlet L-functions and Euler products', 'NIST Digital Library of Mathematical Functions · §25.15', 'https://dlmf.nist.gov/25.15'],
  ['Monodromy of the Legendre family', 'Chao Li · notes from Stefan Patrikis’s course · Example 23', 'https://www.math.columbia.edu/~chaoli/docs/PureMotives.html'],
  ['Periods and the arithmetic–geometric mean', 'NIST Digital Library of Mathematical Functions · §19.8', 'https://dlmf.nist.gov/19.8'],
  ['The arithmetic fundamental group', 'The Stacks Project · §58.14', 'https://stacks.math.columbia.edu/tag/0BTU'],
  ['Dwork Crystals II', 'Frits Beukers and Masha Vlasenko · equation (1)', 'https://arxiv.org/pdf/1907.10390'],
  ['The Legendre unit root', 'Kiran S. Kedlaya · p-adic Differential Equations, Theorems 0.3.5 and 0.3.8', 'https://assets.cambridge.org/97810091/23341/excerpt/9781009123341_excerpt.pdf'],
  ['The released statements', 'Levent Alpöge · original Lean archive', 'https://alpo.ge/statements_only.tar.gz'],
  ['Forty-one statements and a missing definition', 'Waterloo-hosted reconstruction · §14 · December 9, 2026', 'https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/forty-one-statements-detective.pdf'],
  ['Absolute shtukas reverse engineering', 'José Brox · alternative research program', 'https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering'],
  ['Berkeley Lectures on p-adic Geometry', 'Peter Scholze and Jared Weinstein · §§1 and 11', 'https://www.math.uni-bonn.de/people/scholze/Berkeley.pdf']
];

export const modes = {
  absolute: {
    title:'Absolute shtuka', status:'Conjectural interpretation',
    text:'Imagine recording which values count as integral at each prime. The weave pictures these local records together. The gold trace stands for a proposed rule comparing the object with a transformed copy.',
    labels:['A','B','C'], names:['First marked site','Second marked site','Third marked site'],
    orders:[1,1,1],
    details:['This mark indicates a place to inspect. A comparison could carry the allowed values here onto a smaller grid.','Here the same comparison could have a different effect on the local data. The distance between the marks is a drawing choice.','This is the third site chosen for this sculpture. The drawing uses three to make them easy to follow.'],
    formula:'Local lattices · global comparison?',
    foot:'The loop, its twist, and the three branches are drawing choices. Try changing the visual twist and watching what happens to the marked sites.'
  },
  comparison: {
    title:'Legendre comparison', status:'Exact complex fiber · projected to 3D',
    text:'One value of λ selects the elliptic curve drawn here as a torus. The teal and copper loops mark its two basic winding directions. Take λ around a missing value and watch how the gold loop returns.',
    labels:[], names:[], orders:[], details:[],
    formula:'Eλ(ℂ) ≅ ℂ / (ℤ + τℤ)',
    foot:'The pair (a, b) counts windings along A and B. The torus proportions come from the computed period ratio. The mesh projects a product of circles from four dimensions into three.'
  },
  classical: {
    title:'Function-field shtuka',status:'Defined example',
    text:'Work in arithmetic modulo 5. At each place on the curve, the comparison multiplies a local value by f. The marked places show where this multiplier has a zero or a pole.',
    labels:['0','1','∞'],names:['Zero at t = 0','Zero at t = 1','Pole at infinity'],
    orders:[1,1,-2],
    details:['A simple zero contributes +1. Multiplication by f is invertible on the punctured neighborhood.','The factor t − 1 contributes a second simple zero.','With local coordinate u = 1/t, the leading term has order −2. The three signed orders sum to zero.'],
    formula:'div(f) = [0] + [1] − 2[∞]',
    foot:'Signed orders are exact. Branch direction and length encode sign and size. The base is Spec 𝔽₅, where the parameter Frobenius is the identity.'
  },
  arithmetic: {
    title:'Arithmetic contacts',status:'Computed example',
    text:'Write x = a/c with a + b = c. A prime divisor of a sends x to 0 when you reduce modulo that prime. A divisor of b sends x to 1, and a divisor of c sends x to ∞ on the projective line.',
    foot:'Each prime contributes once to the radical. Depth measures contact multiplicity. Treating these contacts as absolute legs is a hypothesis.'
  }
};
function valuation(n,p){let v=0;while(n%p===0){n/=p;v++}return v}
function primeFactors(n){const primes=[];for(let p=2;p*p<=n;p++){if(n%p)continue;primes.push(p);while(n%p===0)n/=p}if(n>1)primes.push(n);return primes}
export const triples=[[3,125,128],[1,8,9],[1,80,81]];
export function arithmeticModel(id){
 const [a,b,c]=triples[id];
 const primes=primeFactors(a*b*c).sort((x,y)=>x-y);
 const values=primes.map(p=>{
   const boundary=a%p===0?'0':b%p===0?'1':'∞';
   const depth=valuation(boundary==='0'?a:boundary==='1'?b:c,p);
   const local=boundary==='0'?'x':boundary==='1'?'1 − x':'1/x';
   return {p,boundary,depth,local};
 });
 const logs=values.map(({p})=>{
   const exp=valuation(a,p)+valuation(b,p)-2*valuation(c,p);
   return {name:'p = '+p,value:-exp*Math.log(p),exp};
 });
 logs.push({name:'Real place',value:Math.log(a*b/(c*c)),exp:null});
 return {...modes.arithmetic, logs, labels:values.map(v=>String(v.p)), names:values.map(v=>'Prime '+v.p+' · boundary '+v.boundary), orders:values.map(v=>v.depth),
   // At each contact prime, a²+ab+b² is a unit. Thus v_p(j) follows
   // from j = 2^8 (a²+ab+b²)^3 / (abc)^2 even at the prime 2.
   jOrders:values.map(({p,depth})=>(p===2?8:0)-2*depth),
   details:values.map(v=>'For x = '+a+'/'+c+', the local coordinate '+v.local+' has '+v.depth+' '+(v.depth===1?'factor':'factors')+' of '+v.p+' in its reduced numerator. This gives contact depth '+v.depth+' at '+v.boundary+'.'),
   formula:a+' + '+b+' = '+c+'   ·   rad(abc) = '+primes.reduce((x,y)=>x*y,1),foot:modes.arithmetic.foot
 };
}

export const sources = [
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
    text:'A fabric of local lattices with three marked sites. The gold thread imagines a rule comparing them across the whole object.',
    labels:['A','B','C'], names:['First marked site','Second marked site','Third marked site'],
    orders:[1,1,1],
    details:['A marked site stands for a possible local defect. Its position on the ribbon is a drawing choice.','A comparison could change a local lattice here. The public statements leave its action unspecified.','Three sites illustrate one configuration. The proposed theory has no publicly specified number of legs.'],
    formula:'Local lattices · global comparison?',
    foot:'The loop, its twist, and the three branches are a spatial metaphor. The absolute comparison is unknown.'
  },
  comparison: {
    title:'Legendre comparison', status:'Exact complex fiber · projected to 3D',
    text:'This smooth elliptic fiber has two independent cycles. The marked points 0, 1 and ∞ belong to its parameter space. Traveling around them changes a cycle on the fiber.',
    labels:[], names:[], orders:[], details:[],
    formula:'Eλ(ℂ) ≅ ℂ / (ℤ + τℤ)',
    foot:'The marked flat torus has the computed period ratio. Its mesh is a stereographic image of a product of circles in four dimensions. The gold winding shows the transported homology class.'
  },
  classical: {
    title:'Function-field shtuka',status:'Defined example',
    text:'A trivial line bundle on the projective line over 𝔽₅. Multiplication by f compares it with its Frobenius pullback away from three marked points.',
    labels:['0','1','∞'],names:['Zero at t = 0','Zero at t = 1','Pole at infinity'],
    orders:[1,1,-2],
    details:['A simple zero contributes +1. Multiplication by f is invertible on the punctured neighborhood.','The factor t − 1 contributes a second simple zero.','With local coordinate u = 1/t, the leading term has order −2. The three signed orders sum to zero.'],
    formula:'div(f) = [0] + [1] − 2[∞]',
    foot:'Signed orders are exact. Branch direction and length encode sign and size. The base is Spec 𝔽₅, where the parameter Frobenius is the identity.'
  },
  arithmetic: {
    title:'Arithmetic contacts',status:'Computed example',
    text:'Reduce a rational point on the projective line at each prime. Each highlighted prime meets one of the three boundary values 0, 1, or ∞.',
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
   details:values.map(v=>'At '+v.p+', the coordinate '+v.local+' has valuation '+v.depth+'. The section x = '+a+'/'+c+' meets '+v.boundary+' with this multiplicity.'),
   formula:a+' + '+b+' = '+c+'   ·   rad(abc) = '+primes.reduce((x,y)=>x*y,1),foot:modes.arithmetic.foot
 };
}

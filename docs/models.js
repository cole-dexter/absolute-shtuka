export const sources = [
  ['The least multiplier for a Frobenius shift', 'Shtuka Observatory · classification, mark test and field towers', 'https://github.com/cole-dexter/absolute-shtuka/blob/main/research/jets/JET-TRANSFER.md'],
  ['Comparing two lifts in Witt coordinates', 'Shtuka Observatory · arithmetic jets and contact depth', 'https://github.com/cole-dexter/absolute-shtuka/blob/main/research/jets/WITT-COMPARISON.md'],
  ['The basic geometry of Witt vectors I', 'James Borger · affine case', 'https://arxiv.org/abs/0801.1691'],
  ['The basic geometry of Witt vectors II', 'James Borger · spaces and arithmetic jets', 'https://arxiv.org/abs/1006.0092'],
  ['Arithmetic differential characters', 'Alexandru Buium and Santiago R. Simanca · §§1.2 and 3.3', 'https://arxiv.org/abs/0805.0256'],
  ['The marked cubic cover', 'Shtuka Observatory · field extension, differential lines and integral defects', 'https://github.com/cole-dexter/absolute-shtuka/blob/main/research/foundations/POINTED.md'],
  ['New primes along a CM orbit', 'Shtuka Observatory · depth estimates and the remaining height question', 'https://github.com/cole-dexter/absolute-shtuka/blob/main/research/orbits/ITERATES.md'],
  ['Our two comparison tests', 'Shtuka Observatory · worked derivation and assumptions · December 11', 'https://github.com/cole-dexter/absolute-shtuka/blob/main/research/RESEARCH.md#when-two-tests-force-one-count-per-prime'],
  ['Semistable Hodge extension', 'José Brox’s independent reconstruction · December 11 snapshot', 'https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/a8adec04d058dcc97df31891845b288eeced5bef/checkpoints/CP-HM1-reviewed-semistable-hodge-extension.md'],
  ['What is meant by a shtuka over Spec ℤ?', 'Peter Scholze · first-hand clarification · December 10, 2026', 'https://mathoverflow.net/a/519575'],
  ['The Legendre connection', 'Kiran S. Kedlaya · IPAM lecture · slide 18', 'https://helper.ipam.ucla.edu/publications/scws1/scws1_6220.pdf#page=35'],
  ['abc and truncated boundary counts', 'Paul Vojta · A more general abc conjecture · §2', 'https://arxiv.org/abs/math/9806171'],
  ['Dirichlet L-functions and Euler products', 'NIST Digital Library of Mathematical Functions · §25.15', 'https://dlmf.nist.gov/25.15'],
  ['Monodromy of the Legendre family', 'Chao Li · notes from Stefan Patrikis’s course · Example 23', 'https://www.math.columbia.edu/~chaoli/docs/PureMotives.html'],
  ['Periods and the arithmetic–geometric mean', 'NIST Digital Library of Mathematical Functions · §19.8', 'https://dlmf.nist.gov/19.8'],
  ['The arithmetic fundamental group', 'The Stacks Project · §58.14', 'https://stacks.math.columbia.edu/tag/0BTU'],
  ['Dwork Crystals II', 'Frits Beukers and Masha Vlasenko · equation (1)', 'https://arxiv.org/pdf/1907.10390'],
  ['The Legendre unit root', 'Kiran S. Kedlaya · p-adic Differential Equations, Theorems 0.3.5 and 0.3.8', 'https://assets.cambridge.org/97810091/23341/excerpt/9781009123341_excerpt.pdf'],
  ['The December 7 announcement', 'Levent Alpöge · eight items and a comment on the method', 'https://x.com/__alpoge__/status/2130080183470411888'],
  ['The earlier multiplicity argument', 'Levent Alpöge · November note, page 3', 'https://alpo.ge/remark.pdf#page=3'],
  ['The released statements', 'Levent Alpöge · original Lean archive', 'https://alpo.ge/statements_only.tar.gz'],
  ['Forty-one statements and a missing definition', 'Waterloo-hosted reconstruction · §14 · December 9, 2026', 'https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/forty-one-statements-detective.pdf'],
  ['Absolute shtukas reverse engineering', 'José Brox · alternative research program', 'https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering'],
  ['Berkeley Lectures on p-adic Geometry', 'Peter Scholze and Jared Weinstein · §§1 and 11', 'https://www.math.uni-bonn.de/people/scholze/Berkeley.pdf']
];

export const modes = {
  absolute: {
    title:'Absolute shtuka', status:'Visual analogy',
    text:'The weave represents local data. The dashed gold thread stands for the missing rule that would connect them globally.',
    labels:['A','B','C'], names:['Where is the base?','What changes at a place?','How do the places fit together?'],
    details:['A base gives the data an address. Scholze suggests a richer arithmetic base over which one could measure how a family changes. The punctured parameter sphere in the Legendre experiment is a base where we can already do this calculation.', 'A marked point is where a comparison may change a lattice. In the p-adic leg experiment, one more power of a local parameter adds one order of vanishing. The proposed absolute construction has no published list of such points.', 'Our elliptic candidate uses Frobenius shifts. Taking one step at each prime forces a multiplier equal to their product. A deeper contact can force another step. We can measure this extra cost, but its global bound remains open.'],
    formula:'Base → local data → global comparison?',
    foot:'A, B and C are three questions pinned to the drawing. Their positions, the twist and the number of branches are design choices. The public announcement assigns them no numerical orders.'
  },
  correspondence: {
    title:'Three to one', status:'Degree-three map',
    text:'Move the gold point on the target. Three points on the source follow it. One full circuit moves each of them to its neighbor’s starting position.',
    labels:[], names:[], details:[],
    formula:'(u, v) → (u, 3v) modulo 1',
    foot:'This map triples the B coordinate around a torus. The tangent ruler measures a change in the curve’s parameter. Area here means the squared norm of an integral differential. Each torus is scaled to fit the screen.'
  },
  comparison: {
    title:'Legendre comparison', status:'Complex elliptic curve · conformal model',
    text:'A value of λ selects the source elliptic curve. Teal and copper mark two basic cycles on the displayed torus. Move the source parameter around a puncture to transport a cycle, or choose a subgroup to see its image on the quotient.',
    labels:[], names:[], orders:[], details:[],
    formula:'Eλ(ℂ) ≅ ℂ / (ℤ + τℤ)',
    foot:'The period ratio fixes the complex shape in the chosen basis. The 3D drawing preserves angles. Lengths measured on the screen depend on the projection and camera.'
  },
  classical: {
    title:'Function-field shtuka',status:'Rank-one shtuka · projective line over 𝔽₅',
    text:'Start with the trivial line bundle on the projective t-line over 𝔽₅. Multiplication by f compares its Frobenius pullback with itself. The map is an isomorphism away from 0, 1 and ∞. These three places are the legs.',
    labels:['0','1','∞'],names:['Zero at t = 0','Zero at t = 1','Pole at infinity'],
    orders:[1,1,-2],
    details:['A simple zero contributes +1. Multiplication by f is invertible on the punctured neighborhood.','The factor t − 1 contributes a second simple zero.','With local coordinate u = 1/t, the leading term has order −2. The three signed orders sum to zero.'],
    formula:'div(f) = [0] + [1] − 2[∞]',
    foot:'Frobenius raises coefficients to the fifth power and fixes t. Here every coefficient in 𝔽₅ stays fixed. The sculpture records the signed orders.'
  },
  arithmetic: {
    title:'Arithmetic contacts',status:'Computed example',
    text:'Write x = a/c with a + b = c. A prime divisor of a sends x to 0 when you reduce modulo that prime. A divisor of b sends x to 1, and a divisor of c sends x to ∞ on the projective line.',
    foot:'Each prime keeps its position as you switch triples. Its boundary point and depth can change. Treating these contacts as absolute legs is a hypothesis.'
  }
};
function valuation(n,p){let v=0;while(n%p===0){n/=p;v++}return v}
export function primeFactors(n) {
  const primes = [];
  for (let p=2; p*p<=n; p++) {
    if (n%p) continue;
    primes.push(p);
    while (n%p === 0) n /= p;
  }
  if (n>1) primes.push(n);
  return primes;
}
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
 return {...modes.arithmetic, contacts:values, logs, labels:values.map(v=>String(v.p)), names:values.map(v=>'Prime '+v.p+' · boundary '+v.boundary), orders:values.map(v=>v.depth),
   // At each contact prime, a²+ab+b² is a unit. Thus v_p(j) follows
   // from j = 2^8 (a²+ab+b²)^3 / (abc)^2 even at the prime 2.
   jOrders:values.map(({p,depth})=>(p===2?8:0)-2*depth),
   details:values.map(v=>'For x = '+a+'/'+c+', the local coordinate '+v.local+' has '+v.depth+' '+(v.depth===1?'factor':'factors')+' of '+v.p+' in its reduced numerator. This gives contact depth '+v.depth+' at '+v.boundary+'.'+(v.boundary==='∞'?' Here ∞ is the boundary point reached by reducing x modulo '+v.p+'. The real place is a separate entry in Local balance.':'')),
   formula:a+' + '+b+' = '+c+'   ·   rad(abc) = '+primes.reduce((x,y)=>x*y,1),foot:modes.arithmetic.foot
 };
}

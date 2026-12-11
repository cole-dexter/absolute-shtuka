// A place is an input to a global formula. The three readings keep that identity fixed.
import {principleModel} from './principles.js?v=cover-1';
import {buildPrimeGeometry} from './prime-geometry.js?v=cover-1';
import {portraitPrimeOrder} from './portrait-sites.js?v=cover-1';

const $ = id => document.getElementById(id);
const readings = {
  abc: {
    status:'abc · distinct prime divisors', title:'The size of c and its prime support',
    text:'One gold collar marks each prime dividing a, b, or c. A prime contributes to the radical once, however many times it divides the triple.',
    formula:'rad(abc) = ∏ p over primes dividing abc',
    foot:'Gold counts distinct prime divisors. A prime outside the support contributes the factor 1. This example uses positive coprime integers over ℚ.',
    question:'The abc conjecture asks whether c is bounded by a constant times rad(abc) raised to 1 + ε, for every ε > 0 and every coprime positive triple a + b = c. The constant may depend on ε.'
  },
  vojta: {
    status:'Vojta · truncated boundary count', title:'From boundary contact to a height inequality',
    text:'The rational point x = a/c can meet 0, 1, or ∞ when reduced at a prime. Fine hoops record how deeply it meets that boundary. One gold collar marks the contact counted by Vojta’s truncated formula.',
    formula:'N⁽¹⁾(D, x) = log rad(abc)  ·  D = [0] + [1] + [∞]',
    foot:'The sum includes every finite prime. The boundary point ∞ can be reached at a finite prime, as when 3/128 reduces to ∞ at 2. Each gold collar contributes log p.',
    question:'For these rational points the truncated boundary count equals log rad(abc) exactly. Vojta’s conjecture on the projective line with this three-point boundary gives the abc inequality up to an ε-dependent constant. The same constant must work across all triples.'
  },
  grh: {
    status:'GRH example · Dirichlet L-function', title:'From a local Euler factor to a question about zeros',
    text:'The primitive Dirichlet character χ₋₄ assigns a sign to each odd prime. Teal means 1 modulo 4 and sign +1. Copper means 3 modulo 4 and sign −1. At 2 its value is zero.',
    formula:'L(s, χ₋₄) = ∏ₚ (1 − χ₋₄(p) p⁻ˢ)⁻¹   for Re(s) > 1',
    foot:'The triple selects primes to inspect. The L-function stays fixed. Its full value at s = 2 is Catalan’s constant, 1 − 1/3² + 1/5² − 1/7² + ⋯ ≈ 0.915966.',
    question:'Dirichlet GRH predicts that nontrivial zeros have real part ½ for every primitive Dirichlet character. Here you can inspect Euler factors for one character at s = 2, where the infinite product converges absolutely. Its nontrivial zeros lie in the critical strip 0 < Re(s) < 1.'
  }
};

function countedTerm(place) {return place.depth ? 'log '+place.p : '0';}
function chiLabel(chi) {return chi > 0 ? '+1' : chi < 0 ? '−1' : '0';}
function gaussianReading({p,chi}) {
  if (!chi) return '2 ramifies in the Gaussian integers. Since it divides the character modulus 4, χ₋₄(2) = 0.';
  if (p===5) return 'The factorization 5 = (2 + i)(2 − i) shows how 5 splits in the Gaussian integers. Hence χ₋₄(5) = +1.';
  return p+' is '+(chi>0?'1':'3')+' modulo 4 and '+(chi>0?'splits':'stays prime')+' in the Gaussian integers. Its character is '+chiLabel(chi)+'.';
}
function explain(place, data, lens) {
  const {p,boundary,local,depth} = place;
  if (lens==='grh') {
    return gaussianReading(place)+' The factor at s = 2 is '+place.eulerFactor+'.';
  }
  if (!depth) return p+' divides none of the three integers. The point meets no boundary at this prime, so its radical factor is 1 and its truncated contribution is 0.';
  const [a,b,c]=data.triple;
  if (lens==='abc') {
    const integer=boundary==='0'?a:boundary==='1'?b:c;
    return p+' divides '+integer+' to exponent '+depth+'. The radical includes a single factor of '+p+'.';
  }
  return 'At p = '+p+', x = '+a+'/'+c+' meets '+boundary+'. The local coordinate '+local+' has valuation '+depth+'. Its full local term is '+(depth===1?'':depth+' × ')+'log '+p+' and its truncated term is log '+p+'.';
}
function values(lens, data) {
  if (lens==='abc') return [['c',String(data.height)],['Distinct primes',data.places.filter(p=>p.depth).map(v=>v.p).join(' × ')],['Radical',String(data.radical)]];
  if (lens==='vojta') {
    const denominatorTerms = data.places.filter(place=>place.vx<0).map(({vx,p})=>
      (vx===-1?'':(-vx)+' ')+'log '+p);
    return [['Height','log '+data.height+' = '+denominatorTerms.join(' + ')],
      ['Full finite contact sum','log '+data.triple.reduce((a,b)=>a*b,1)],['Truncated finite count','log '+data.radical]];
  }
  return [['Character','χ₋₄ mod 4'],['Evaluation','s = 2'],['Product over displayed primes',data.eulerProduct]];
}

// Assign the three drawing contacts to a fully specified arithmetic example.
export function withPrimeLabels(model) {
  const {places} = principleModel(0);
  const ordered = portraitPrimeOrder.map(prime=>places.find(place=>place.p===prime));
  return {...model,labels:ordered.map(place=>String(place.p)),
    names:ordered.map(place=>'Boundary '+place.boundary+' · depth '+place.depth),
    details:ordered.map(place=>'In the arithmetic overlay, this mark shows prime '+place.p+'. The rational point x = 3/128 meets '+place.boundary+' with depth '+place.depth+' there. Its local coordinate '+place.local+' has valuation '+place.depth+'.'),
    foot:'The overlay uses the three prime contacts of 3 + 125 = 128. Their positions and branch sizes belong to the sculpture. Switch off the overlay to return to the conceptual labels.'};
}

export function createPrimeView(pick) {
  let lens='abc';
  let data;
  const inLens = name => Object.hasOwn(readings,name);
  const fields = Array.from(document.querySelectorAll('input[name="prime-lens"]'));
  const tableBody = $('prime-table').tBodies[0];
  function choose(name) {
    lens=inLens(name)?name:'abc';
    for(const field of fields)field.checked=field.value===lens;
  }
  function prepare(index) {
    data=principleModel(index,$('include-seven').checked);
    const info=readings[lens];
    $('prime-result-title').textContent=info.title;
    $('prime-global-question').textContent=info.question;
    $('prime-twist-bridge').hidden=lens!=='grh';
    const numbers=$('prime-numbers');
    numbers.replaceChildren();
    for(const [label,value] of values(lens,data)) {
      const pair=document.createElement('div'), term=document.createElement('dt'), valueNode=document.createElement('dd');
      term.textContent=label;
      valueNode.textContent=value;
      pair.append(term,valueNode);numbers.append(pair);
    }
    for(const header of $('prime-table').querySelectorAll('th[data-lens]'))header.classList.toggle('current-column',header.dataset.lens===lens);
    tableBody.replaceChildren();
    for(const [i,place] of data.places.entries()){
      const row=tableBody.insertRow(), head=document.createElement('th'), button=document.createElement('button');
      head.scope='row';button.type='button';button.textContent=place.p;button.setAttribute('aria-label','Inspect prime '+place.p);
      button.onclick=()=>pick(i);head.append(button);row.append(head);
      const terms={abc:String(place.radicalFactor),vojta:countedTerm(place),grh:place.eulerFactor};
      for(const [reading,value] of Object.entries(terms)){
        const cell=row.insertCell();cell.textContent=value;cell.classList.toggle('current-column',reading===lens);
      }
    }
    const foot = lens==='vojta' ? info.foot+' Since 0 < x < 1, its real contribution to the projective height is '+data.realHeightTerm+'.' : info.foot;
    return {...info,foot,labels:data.places.map(p=>String(p.p)),
      names:data.places.map(p=>lens==='grh'?('Prime '+p.p):p.depth?('Boundary '+p.boundary):'Outside the boundary'),
      tags:data.places.map(p=>lens==='abc'?'×'+p.radicalFactor:lens==='vojta'?'depth '+p.depth:'χ = '+chiLabel(p.chi)),
      details:data.places.map(p=>explain(p,data,lens))};
  }
  return {
    choose,prepare,lens:()=>lens,
    geometry:()=>buildPrimeGeometry({places:data.places,lens}),
    highlight(index) {
      for(const [i,row] of Array.from(tableBody.rows).entries()) {
        row.classList.toggle('selected-place',i===index);
        row.querySelector('button').setAttribute('aria-pressed',String(i===index));
      }
    }
  };
}

import {contacts,reading,points,ratios,slice} from './lab-data.js';
import {paint} from './lab-plot.js';

const $=id=>document.getElementById(id);
const repository='https://github.com/cole-dexter/absolute-shtuka/blob/main/research/';
const scenes=[
  {id:'contacts',name:'Contacts',fig:'21P  /  Contact atlas',status:'Verified example',title:'Why does 181 count twice?',
    desc:'Start at P = (−15/4, 183/8). Each bead is a prime where 21P first reaches boundary 0, 1 or ∞. Compare 163 and 181 on the middle ring.',
    legend:'48 certified primes · One composite remains. Ring positions illustrate the three boundaries.',
    note:'marks/RANK-CERTIFICATES',link:'transfer/atlas',more:'Explore the Witt slots',start:1,min:0,max:47},
  {id:'tensor',name:'Tensor',fig:'4 × 5 × 5  /  Support',status:'Project derivation',title:'Five points, one tensor',
    desc:'Record O through 4P on y² = x³ + 576. Three layers store the coordinates. A fourth keeps the points in order, even when the bases change.',
    legend:'Bright dots are nonzero entries. The four layers share a 5 × 5 grid. The three tensor sites stay labelled.',
    note:'foundations/ORDERED-TENSOR',link:'unified',more:'See the marked curve',start:3,min:0,max:3},
  {id:'digits',name:'Digits',fig:'Prime 5  /  Coefficients',status:'Exact calculation',title:'A hidden contact',
    desc:'Subtract 1 from (1 + T)ᵐ to measure contact depth m. Each bar is a coefficient modulo 5. Try depth 15, observed at the 625th multiple.',
    legend:'Horizontal axis · power of T. Gold marks the first nonzero coefficient after the constant term.',
    note:'foundations/ARITHMETIC-DIAGONAL',link:'research/transfer',more:'Read about the two lifts',start:15,min:1,max:25,control:'Contact depth m'},
  {id:'fields',name:'Fields',fig:'τ⁵ = 5  /  Precision',status:'Project derivation',title:'What survives a field change?',
    desc:'Adjoin a fifth root of 5. To recover order n downstairs, how far must you read upstairs? Keeping the integral coefficients reveals a signal earlier.',
    legend:'One tick per order. For this extension, the integral threshold is 5(n − 1) + 1 and the residue threshold is 5n.',
    note:'descent/WILD-PRECISION',link:'structure',more:'Compare Frobenius shifts',start:2,min:1,max:5,control:'Order downstairs n'},
  {id:'growth',name:'Growth',fig:'Ranks 1–21  /  Weight',status:'Finite bounds · open question',title:'From one prime to all ranks',
    desc:'How much log weight survives when each new prime counts once? Our argument for subquadratic loss uses OpenAI’s tensor geometry. An independent proof remains open.',
    legend:'Teal · exact fraction. Gold · certified lower bound, with uncertainty above it. The horizontal axis gives rank.',
    note:'heights/TWO-SLOT-BOUND',link:'research/transfer',more:'Check the height argument',start:21,min:1,max:21,control:'Rank n'}
];
const collection=[
  ['unified','One marked fraction','Follow 3/128 across the models.'],
  ['transfer','Frobenius transfer','Measure the cost of a shift.'],
  ['arithmetic','Prime contacts','Calculate the radical of a triple.'],
  ['base','Base and fibers','Vary a family over a known base.'],
  ['classical','Classical shtuka','Inspect a zero and a pole.'],
  ['comparison','Legendre family','Transport cycles around a puncture.'],
  ['correspondence','Three to one','Follow an isogeny on two tori.'],
  ['principles','Global questions','Compare abc, Vojta and GRH.'],
  ['absolute','The woven surface','Explore a visual analogy.'],
  ['structure','What survives a shift?','Compare a torus, curve and Jacobian.']
];
const model=id=>id==='structure'?'./structure.html':'./models.html#'+(id==='absolute'?'observatory':id);
$('library').innerHTML=collection.map(([id,title,desc])=>'<a href="'+model(id)+'"><img loading="lazy" alt="" src="./media/model-'+id+'.webp"><span>'+title+' →<small>'+desc+'</small></span></a>').join('');
const url=(i,v=scenes[i].start)=>'#lab/'+scenes[i].id+'/'+v;
$('chapters').innerHTML=scenes.map((s,i)=>'<a href="'+url(i)+'"><small>0'+(i+1)+'</small>'+s.name+'</a>').join('');
const canvas=$('plot');
let index=0,value=1,angle=0,targets=[],drag=null;
function draw(){targets=paint(canvas,index,value,angle)}
function select(v,save=true){
  const s=scenes[index];
  if(!Number.isInteger(v)||v<s.min||v>s.max)return;
  value=v;
  if(save)history.replaceState(null,'',url(index,value));
  if($('choice'))$('choice').value=value;
  if($('quantity'))$('quantity').textContent=value;
  for(const b of $('controls').querySelectorAll('button'))b.setAttribute('aria-pressed',+b.dataset.v===value);
  [$('value').textContent,$('interpret').textContent]=reading(index,value);
  if(index===1){
    $('entries').textContent=slice(v).map(row=>row.map(String).join('   ')).join('\n')+'\n\nC = '+ratios(points).join('\nD = ');
  }
  $('related').href=model(s.link)+(index===0?'?prime='+contacts[v].p:'');
  canvas.setAttribute('aria-label',s.fig+' · '+$('value').textContent);
  draw();
}
function navigate(){
  const [,name,n]=location.hash.split('/');
  const i=scenes.findIndex(s=>s.id===name);
  if((location.hash==='#collection'||location.hash==='#experiment') && $('headline').textContent)return;
  index=Math.max(0,i);
  angle=index===1?.67:0;
  const s=scenes[index];
  [...$('chapters').children].forEach((a,j)=>j===index?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'));
  for(const [id,key] of Object.entries({fig:'fig',status:'status',headline:'title',description:'desc',legend:'legend'}))$(id).textContent=s[key];
  $('method').textContent=[
    'On y² = x³ + 576, the function (24 − y)/48 sends P to 3/128. Its three boundaries correspond to (0, 24), (0, −24) and the point at infinity. Depth measures approach on the curve, before projecting to the fraction.',
    'O is the identity. The first three points give a projective basis. Write 3P and 4P in it as (a, b, c) and (u, v, w). The two ratios C = vc/(wb) and D = uc/(wa) survive rescaling and changes of coordinates. The derivation explains how to read the order from a normalized shift.',
    'At a prime p, the first visible positive power equals the largest power of p dividing m. At depth 15, (1 + T)¹⁵ becomes (1 + T⁵)³ modulo 5. This example uses the logarithmic diagonal. The earlier dials measure Witt components.',
    'The lower variable U maps to (1 + T)⁵ − 1. Modulo the upper uniformizer τ, only T⁵ survives. The integral calculation also uses the relation 5U = 0 downstairs. These thresholds concern this particular extension.',
    'At each rank n, sum log p once per new prime and divide by the sum weighted by contact depth. Missing factors limit the precision. The open target is a direct proof that lost log weight divided by n² tends to zero. A finite plot cannot establish that limit.'
  ][index];
  $('note').href=repository+s.note+'.md';
  $('related').textContent=s.more+' →';
  $('next').textContent=index===4?'Start again':scenes[index+1].name+' →';
  $('camera').hidden=index>1;
  $('hint').textContent=['Drag to rotate · Select a bead','Drag to rotate · Select a layer','Orders 1–25','Precision upstairs','Select a bar to inspect a rank'][index];
  const buttons=names=>'<div class="rail">'+names.map((label,j)=>'<button data-v="'+j+'">'+label+'</button>').join('')+'</div>';
  $('controls').innerHTML=index===0?buttons(['163','181'])+'<select aria-label="Certified prime" id="choice">'+contacts.map(({p},j)=>'<option value="'+j+'">'+p+'</option>').join('')+'</select>'
    :index===1?buttons(['X','Y','Z','Shift'])+'<details><summary>Exact matrix and invariants</summary><pre id="entries"></pre></details>'
    :'<label for="choice" class="rail">'+s.control+'<output id="quantity"></output></label><input id="choice" type="range" min="'+s.min+'" max="'+s.max+'">';
  if($('choice'))$('choice').oninput=e=>select(+e.target.value);
  for(const b of $('controls').querySelectorAll('button'))b.onclick=()=>select(+b.dataset.v);
  select(/^\d+$/.test(n)&&+n>=s.min&&+n<=s.max?+n:s.start,false);
}
$('next').onclick=()=>{
  location.hash=url((index+1)%scenes.length);
  $('experiment').scrollIntoView({block:'start'});
  $('chapters').children[(index+1)%scenes.length].focus({preventScroll:true});
};
$('copy').onclick=async()=>{
  const link=location.href.split('#')[0]+url(index,value);
  try{await navigator.clipboard.writeText(link);$('copy').textContent='Copied'}
  catch{prompt('Copy this experiment link',link)}
  setTimeout(()=>$('copy').textContent='Copy link →',1800);
};
$('left').onclick=()=>{angle-=.35;draw()};
$('right').onclick=()=>{angle+=.35;draw()};
$('reset').onclick=()=>{angle=index===1?.67:0;draw()};
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);
  drag={x:e.clientX,y:e.clientY,a:angle};
};
canvas.onpointermove=e=>{
  if(drag&&index<2){angle=drag.a+(e.clientX-drag.x)/100;draw()}
};
canvas.onpointercancel=()=>drag=null;
canvas.onpointerup=e=>{
  if(!drag)return;
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6){
    const box=canvas.getBoundingClientRect();
    let distance=20;
    let pick;
    for(const [x,y,k] of targets){
      const d=Math.hypot(x+box.left-e.clientX,index===4?0:y+box.top-e.clientY);
      if(d<distance){distance=d;pick=k}
    }
    if(pick!==undefined)select(pick);
  }
  drag=null;
};
navigate();
addEventListener('hashchange',navigate);
new ResizeObserver(draw).observe(canvas);
document.fonts.ready.then(draw);

import {buildGeometry} from './geometry.js';
import {createBaseView} from './base-view.js';
import {createPrimeView, withPrimeLabels} from './prime-view.js';
import {createComparison} from './comparison.js?v=isogeny-1';
import {createRenderer} from './renderer.js?v=primes-1';
import {modes,arithmeticModel,triples,sources} from './models.js?v=legendre-1';
const $=id=>document.getElementById(id);
const stage=$('viewport'), buttons=$('sites'), markers=$('markers');
let mode='absolute', model=modes.absolute, selected=-1, variant=0, auto=false, frame=0, cameraState=null;
const renderer=createRenderer($('scene'),{onPick:i=>selectSite(i),onView:view=>{cameraState=view;placePins()}});
const comparison = createComparison(()=>redraw(false));
const baseView = createBaseView({repaint:()=>redraw(false),sceneChanged:()=>loadModel(true)});
const primeView = createPrimeView(i=>selectSite(i));
let rememberedPrime = 5;
let usingPrimeLabels = false;
const defaultSummary = $('viewer-summary').textContent;
function primeHash(lens, tripleIndex, prime, includeSeven) {
 const params=new URLSearchParams();
 if(tripleIndex)params.set('x',triples[tripleIndex].join('-'));
 if(prime && prime!==5)params.set('p',prime);
 if(includeSeven)params.set('extra','7');
 const suffix=params.toString();
 return '#principles/'+lens+(suffix?'?'+suffix:'');
}
function currentModelHash() {
 if(mode==='principles')return primeHash(primeView.lens(),variant,rememberedPrime,$('include-seven').checked);
 if(mode==='base')return baseView.hash();
 return mode==='absolute'?'#observatory':'#'+mode;
}
function savePrimeHash() {history.replaceState(null,'',currentModelHash());}
function el(tag,cls,body){const n=document.createElement(tag);if(cls)n.className=cls;if(body)n.textContent=body;return n}
function placePins(){
 if(!cameraState)return;
 Array.from(markers.children).forEach((pin,i)=>{const a=cameraState.anchors[i];pin.hidden=!a||!a[2];if(!pin.hidden){pin.style.left=a[0]+'px';pin.style.top=a[1]+'px'}});
}
function redraw(resetCamera=false,keepCamera=false){
 cancelAnimationFrame(frame);
 frame=requestAnimationFrame(()=>{
 if(mode==='comparison' || mode==='base' || mode==='principles'){
   const views = {comparison,base:baseView,principles:primeView};
   renderer.setGeometry(views[mode].geometry(),{keepCamera});
   if(resetCamera===true)renderer.reset();
   return;
 }
 const orders=drawnOrders();while(orders.length<3)orders.push(0);
 renderer.setGeometry(buildGeometry({orders,twist:Number($('twist').value)/100,strands:true,trace:$('trace').checked,sites:true}));if(resetCamera===true)renderer.reset();});
}
function drawnOrders(){
 return mode==='arithmetic' && $('defect').value==='j'
   ? model.jOrders.map(v=>Math.max(0,-v)) : [...model.orders];
}
function selectSite(i,focus=true){
 if(i<0||i>=model.labels.length)return;
 selected=i;if(focus){renderer.focus(i);setAuto(false);}
 if(mode==='principles'){
   rememberedPrime=Number(model.labels[i]);primeView.highlight(i);
   if(focus)savePrimeHash();
 }
 if(mode==='arithmetic'||usingPrimeLabels){
   $('principles-link').href=primeHash('abc',usingPrimeLabels?0:variant,Number(model.labels[i]),false);
   $('principles-link').textContent='Follow prime '+model.labels[i]+' into abc, Vojta, and GRH';
 }
 $('detail').hidden=false;$('detail').textContent=model.details[i]+(mode==='arithmetic'?' The elliptic j-invariant has valuation '+model.jOrders[i]+' here.':'');
 [...buttons.children].forEach((b,j)=>{b.classList.toggle('active',j===i);b.setAttribute('aria-pressed',String(i===j))});
 [...markers.children].forEach((b,j)=>b.classList.toggle('selected',j===i));
}
function clearSelection(){
 selected=-1;$('detail').hidden=true;
 if(mode==='principles')primeView.highlight(-1);
 $('principles-link').textContent='Follow a marked prime into abc, Vojta, and GRH';
 $('principles-link').href=mode==='arithmetic'?primeHash('abc',variant,null,false):'#principles';
 [...buttons.children].forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
 [...markers.children].forEach(b=>b.classList.remove('selected'));
}
function setAuto(v){auto=v;renderer.setAuto(v);$('rotate').setAttribute('aria-pressed',v)}
function loadModel(resetCamera=true,keepCamera=false){
 const inBase=mode==='base', inPrime=mode==='principles';
 model=inBase ? baseView.model() : inPrime ? primeView.prepare(variant) : mode==='arithmetic' ? arithmeticModel(variant) : modes[mode];
 const allowOverlay=mode==='absolute'||(inBase&&baseView.hash()==='#base');
 $('prime-overlay').hidden=!allowOverlay;
 usingPrimeLabels=allowOverlay&&$('prime-overlay-toggle').checked;
 if(usingPrimeLabels)model=withPrimeLabels(model);
 $('viewer-title').textContent=inPrime?'Primes & global questions':inBase?'Base, fibers & legs':'The absolute shtuka';
 $('viewer-summary').textContent=inPrime?'Keep one prime in view as you change the question.':inBase?'Compare a shell, a mathematical family, and a physical system you can measure.':defaultSummary;
 for(const id of ['prime-lenses','prime-extra','prime-results'])$(id).hidden=!inPrime;
 $('principles-link').hidden=inPrime;
 $('base-scenes').hidden=!inBase;
 if(inBase)baseView.updateReadings();
 else {$('base-controls').hidden=true;baseView.stop();}
 $('sites-title').textContent=inPrime?'Inspect a prime':inBase?'Inspect the scene':'Marked sites';
 $('base-link').hidden=inBase;
 markers.hidden=!inBase && !inPrime && !$('labels').checked;
 $('defect-picker').hidden=mode!=='arithmetic';
 const inComparison=mode==='comparison';
 for(const id of ['transport','period-legend','fiber-experiment','period-value'])$(id).hidden=!inComparison;
 $('appearance').hidden=inComparison||inBase||inPrime;
 for(const id of ['site-section','comparison-link'])$(id).hidden=inComparison;
 if(inComparison)comparison.setTriple(variant);
 $('intro').textContent=model.text;$('foot').textContent=model.foot;$('stagelabel').textContent=model.status;
 if(mode==='arithmetic'&&$('defect').value==='j'){
   $('foot').textContent='Branch size encodes max(0, −vₚ(j)). The factor 2⁸ in the Legendre j-invariant changes the behavior at 2. A contact can survive on the base while its j-pole vanishes.';
 }
 $('formula').textContent=mode==='classical'?(variant?'f = 2t(t − 1)':'f = t(t − 1)')+'   ·   '+model.formula:model.formula;
 if(mode==='classical'&&variant)$('intro').textContent='Multiplying the comparison by 2 changes the shtuka over 𝔽₅. Its zeros, pole, and their orders stay the same, so both objects have the same silhouette.';
 clearSelection();buttons.replaceChildren();markers.replaceChildren();
 model.labels.forEach((s,i)=>{
 const b=el('button','site-row');b.type='button';b.setAttribute('aria-pressed','false');b.append(el('span','sigil',s),el('span','',model.names[i]),el('span','order',inPrime?model.tags[i]:inBase||mode==='absolute'?'inspect':(mode==='classical'&&model.orders[i]>0?'+':'')+drawnOrders()[i]));b.onclick=()=>selectSite(i);buttons.append(b);
 const p=el('button','sitepin',s);p.setAttribute('aria-label',inPrime||usingPrimeLabels?'Inspect prime '+s:'Inspect '+model.names[i]);p.hidden=true;p.onclick=()=>selectSite(i);markers.append(p);
 });
 if(inPrime){
   const index=model.labels.indexOf(String(rememberedPrime));
   selectSite(index>=0?index:model.labels.length-1,false);
 }
 if(resetCamera){setAuto(false);$('view').value='perspective'}
 $('ledger').hidden=mode!=='arithmetic';
 if(model.logs){const list=$('balance');list.replaceChildren();const peak=Math.max(...model.logs.map(v=>Math.abs(v.value)));
  for(const v of model.logs){const row=el('div','balance-row'),track=el('span','balance-track'),bar=el('i');
   bar.style.width=(Math.abs(v.value)/peak*49)+'%';bar.className=v.value<0?'negative':'positive';track.append(bar);
   row.append(el('span','',v.name),track,el('span','amount',(v.value>0?'+':'')+v.value.toFixed(3)));list.append(row)}
  list.append(el('small','','Sum over all places = 0 exactly. Displayed terms are rounded.'))}
 if(mode==='classical')$('foot').textContent='At the ordinary point t = 2, the comparison acts by '+(variant?'4':'2')+' in 𝔽₅. '+model.foot;
 redraw(resetCamera,keepCamera);
}
function changeMode(v,tripleIndex=0){
 if(v!=='base'&&v!=='principles'&&!Object.hasOwn(modes,v))return;mode=v;variant=tripleIndex;$('mode').value=mode;
 $('variants').hidden=mode==='absolute'||mode==='base';$('variant-title').textContent=mode==='classical'?'Comparison map':'Coprime triple';
 $('variant').replaceChildren();
 const choices=mode==='classical'?['f = t(t − 1)','f = 2t(t − 1)']:triples.map(([a,b,c])=>a+' + '+b+' = '+c);
 choices.forEach((name,i)=>$('variant').add(new Option(name,i)));
 $('variant').value=String(variant);
 loadModel();
}
function nav(){const research=location.hash==='#research';$('observatory').hidden=research;$('research').hidden=!research;
 for(const id of ['observatory','research']){const a=$('nav-'+id);if((id==='research')===research)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 $('nav-observatory').href=research?currentModelHash():'#observatory';
 if(research){setAuto(false);baseView.stop();}
 const [path,query]=location.hash.slice(1).split('?');
 const [destination,perspective]=path.split('/');
 if(destination==='principles'){
   const params=new URLSearchParams(query);
   const index=triples.findIndex(t=>t.join('-')===params.get('x'));
   const requestedPrime=Number(params.get('p'));
   rememberedPrime=Number.isSafeInteger(requestedPrime)&&requestedPrime>1?requestedPrime:5;
   $('include-seven').checked=params.get('extra')==='7'||requestedPrime===7;
   primeView.choose(perspective);
   changeMode('principles',Math.max(0,index));
   return;
 }
 if(destination==='base'){
   if(mode!=='base')changeMode('base');
   baseView.selectScene(perspective||'analogy');
 }else if(['comparison','classical','arithmetic'].includes(destination)&&mode!==destination){
   changeMode(destination);
 }else if((destination===''||destination==='observatory')&&mode!=='absolute'){
   changeMode('absolute');
 }
}
$('mode').onchange=e=>{
 const next=e.target.value;
 const carryTriple=mode==='arithmetic'&&next==='principles';
 if(carryTriple&&selected>=0)rememberedPrime=Number(model.labels[selected]);
 changeMode(next,carryTriple?variant:0);
 history.replaceState(null,'',currentModelHash());
};
$('variant').onchange=e=>{
 variant=Number(e.target.value);loadModel(mode==='arithmetic'||mode==='comparison'||mode==='principles');
 if(mode==='principles')savePrimeHash();
};
for(const field of document.querySelectorAll('input[name="prime-lens"]')){
 field.onchange=()=>{if(field.checked){primeView.choose(field.value);loadModel(false,true);savePrimeHash();}};
}
$('prime-overlay-toggle').onchange=()=>{
 const previous=selected;
 loadModel(false);
 if(previous>=0)selectSite(previous,false);
};
$('include-seven').onchange=()=>{
 const removedFocus=rememberedPrime===7&&!$('include-seven').checked;
 if(removedFocus)rememberedPrime=5;
 loadModel(removedFocus);savePrimeHash();
};
$('twist').oninput=e=>{$('twistval').textContent=e.target.value+'%';redraw()};
$('defect').onchange=()=>{
 const previousSite=selected;
 loadModel(false);
 if(previousSite>=0)selectSite(previousSite);
};
$('trace').onchange=redraw;$('labels').onchange=e=>markers.hidden=!e.target.checked;
$('reset').onclick=()=>{clearSelection();setAuto(false);$('view').value='perspective';renderer.reset()};
$('view').onchange=e=>{clearSelection();setAuto(false);renderer.setView(e.target.value)};
$('in').onclick=()=>renderer.zoomBy(1.2);$('out').onclick=()=>renderer.zoomBy(1/1.2);
$('rotate').onclick=()=>setAuto(!auto);
$('scene').addEventListener('pointerdown',()=>{if(auto)setAuto(false)});
$('scene').addEventListener('keydown',e=>{const moves={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]};if(moves[e.key]){e.preventDefault();setAuto(false);renderer.orbit(...moves[e.key])}else if(e.key==='+'||e.key==='=')renderer.zoomBy(1.15);else if(e.key==='-')renderer.zoomBy(1/1.15)});
function expanded(v){stage.classList.toggle('expanded',v);$('full').setAttribute('aria-label',v?'Exit expanded viewer':'Expand viewer');document.body.style.overflow=v?'hidden':''}
$('full').onclick=()=>expanded(!stage.classList.contains('expanded'));document.addEventListener('keydown',e=>{if(e.key==='Escape')expanded(false)});
$('capture').onclick=()=>{const a=el('a');a.href=renderer.snapshot();a.download='shtuka-'+mode+'.png';a.click()};
for(const b of document.querySelectorAll('.jump[data-mode]'))b.onclick=()=>{location.hash=b.dataset.mode;window.scrollTo(0,0)};
for(const [name,desc,url] of sources){const a=el('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.append(el('strong','',name),el('small','',desc));$('sources').append(a)}
window.addEventListener('hashchange',nav);changeMode('absolute');nav();

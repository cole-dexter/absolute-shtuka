import {buildGeometry} from './geometry.js';
import {createBaseView} from './base-view.js';
import {createComparison} from './comparison.js?v=isogeny-1';
import {createRenderer} from './renderer.js';
import {modes,arithmeticModel,triples,sources} from './models.js?v=legendre-1';
const $=id=>document.getElementById(id);
const stage=$('viewport'), buttons=$('sites'), markers=$('markers');
let mode='absolute', model=modes.absolute, selected=-1, variant=0, auto=false, frame=0, cameraState=null;
const renderer=createRenderer($('scene'),{onPick:i=>selectSite(i),onView:view=>{cameraState=view;placePins()}});
const comparison = createComparison(()=>redraw(false));
const baseView = createBaseView({repaint:()=>redraw(false),sceneChanged:()=>loadModel(true)});
const defaultSummary = $('viewer-summary').textContent;
function el(tag,cls,body){const n=document.createElement(tag);if(cls)n.className=cls;if(body)n.textContent=body;return n}
function placePins(){
 if(!cameraState)return;
 Array.from(markers.children).forEach((pin,i)=>{const a=cameraState.anchors[i];pin.hidden=!a||!a[2];if(!pin.hidden){pin.style.left=a[0]+'px';pin.style.top=a[1]+'px'}});
}
function redraw(resetCamera=false){
 cancelAnimationFrame(frame);
 frame=requestAnimationFrame(()=>{
 if(mode==='comparison' || mode==='base'){
   renderer.setGeometry(mode==='base' ? baseView.geometry() : comparison.geometry());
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
function selectSite(i){
 if(i<0||i>=model.labels.length)return;
 selected=i;renderer.focus(i);setAuto(false);
 $('detail').hidden=false;$('detail').textContent=model.details[i]+(mode==='arithmetic'?' The elliptic j-invariant has valuation '+model.jOrders[i]+' here.':'');
 [...buttons.children].forEach((b,j)=>{b.classList.toggle('active',j===i);b.setAttribute('aria-pressed',String(i===j))});
 [...markers.children].forEach((b,j)=>b.classList.toggle('selected',j===i));
}
function clearSelection(){
 selected=-1;$('detail').hidden=true;
 [...buttons.children].forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
 [...markers.children].forEach(b=>b.classList.remove('selected'));
}
function setAuto(v){auto=v;renderer.setAuto(v);$('rotate').setAttribute('aria-pressed',v)}
function loadModel(resetCamera=true){
 const inBase=mode==='base';
 model=inBase ? baseView.model() : mode==='arithmetic' ? arithmeticModel(variant) : modes[mode];
 $('viewer-title').textContent=inBase?'Base, fibers & legs':'The absolute shtuka';
 $('viewer-summary').textContent=inBase?'Compare a shell, a mathematical family, and a physical system you can measure.':defaultSummary;
 $('base-scenes').hidden=!inBase;
 if(inBase)baseView.updateReadings();
 else {$('base-controls').hidden=true;baseView.stop();}
 $('sites-title').textContent=inBase?'Inspect the scene':'Marked sites';
 $('base-link').hidden=inBase;
 markers.hidden=!inBase && !$('labels').checked;
 $('defect-picker').hidden=mode!=='arithmetic';
 const inComparison=mode==='comparison';
 for(const id of ['transport','period-legend','fiber-experiment','period-value'])$(id).hidden=!inComparison;
 $('appearance').hidden=inComparison||inBase;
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
 const b=el('button','site-row');b.type='button';b.setAttribute('aria-pressed','false');b.append(el('span','sigil',s),el('span','',model.names[i]),el('span','order',inBase||mode==='absolute'?'inspect':(mode==='classical'&&model.orders[i]>0?'+':'')+drawnOrders()[i]));b.onclick=()=>selectSite(i);buttons.append(b);
 const p=el('button','sitepin',s);p.setAttribute('aria-label','Inspect '+model.names[i]);p.hidden=true;p.onclick=()=>selectSite(i);markers.append(p);
 });
 if(resetCamera){setAuto(false);$('view').value='perspective'}
 $('ledger').hidden=mode!=='arithmetic';
 if(model.logs){const list=$('balance');list.replaceChildren();const peak=Math.max(...model.logs.map(v=>Math.abs(v.value)));
  for(const v of model.logs){const row=el('div','balance-row'),track=el('span','balance-track'),bar=el('i');
   bar.style.width=(Math.abs(v.value)/peak*49)+'%';bar.className=v.value<0?'negative':'positive';track.append(bar);
   row.append(el('span','',v.name),track,el('span','amount',(v.value>0?'+':'')+v.value.toFixed(3)));list.append(row)}
  list.append(el('small','','Sum over all places = 0 exactly. Displayed terms are rounded.'))}
 if(mode==='classical')$('foot').textContent='At the ordinary point t = 2, the comparison acts by '+(variant?'4':'2')+' in 𝔽₅. '+model.foot;
 redraw(resetCamera);
}
function changeMode(v){
 if(v!=='base'&&!Object.hasOwn(modes,v))return;mode=v;variant=0;$('mode').value=mode;
 $('variants').hidden=mode==='absolute'||mode==='base';$('variant-title').textContent=mode==='classical'?'Comparison map':'Coprime triple';
 $('variant').replaceChildren();
 const choices=mode==='classical'?['f = t(t − 1)','f = 2t(t − 1)']:triples.map(([a,b,c])=>a+' + '+b+' = '+c);
 choices.forEach((name,i)=>$('variant').add(new Option(name,i)));
 loadModel();
}
function nav(){const research=location.hash==='#research';$('observatory').hidden=research;$('research').hidden=!research;
 for(const id of ['observatory','research']){const a=$('nav-'+id);if((id==='research')===research)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 if(research){setAuto(false);baseView.stop();}
 const [destination,perspective]=location.hash.slice(1).split('/');
 if(destination==='base'){
   if(mode!=='base')changeMode('base');
   baseView.selectScene(perspective||'analogy');
 }else if(destination==='comparison'&&mode!=='comparison')changeMode('comparison');
}
$('mode').onchange=e=>{
 changeMode(e.target.value);
 history.replaceState(null,'',mode==='base'?baseView.hash():mode==='comparison'?'#comparison':'#observatory');
};
$('variant').onchange=e=>{variant=Number(e.target.value);loadModel(mode==='arithmetic'||mode==='comparison')};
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
for(const b of document.querySelectorAll('.jump[data-mode]'))b.onclick=()=>{location.hash='observatory';changeMode(b.dataset.mode);window.scrollTo(0,0)};
for(const [name,desc,url] of sources){const a=el('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.append(el('strong','',name),el('small','',desc));$('sources').append(a)}
window.addEventListener('hashchange',nav);changeMode('absolute');nav();

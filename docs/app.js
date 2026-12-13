import {createTransfer} from './transfer.js?v=atlas-2';
import {buildTransferGeometry} from './transfer-geometry.js?v=atlas-2';
import {createCatalogue} from './catalogue.js?v=jets-1';
import {buildGeometry,buildWovenPortrait} from './geometry.js?v=cover-1';
import {createBaseView} from './base-view.js?v=cover-1';
import {createPrimeView, withPrimeLabels} from './prime-view.js?v=cover-1';
import {createComparison} from './comparison.js?v=cover-1';
import {createCoverView} from './cover-view.js';
import {createNodeSieve} from './node-sieve.js?v=library-1';
import {createPrimeCheck} from './prime-check.js';
import {createSharesProbe} from './orbit-shares.js';
import {createBranchProbe} from './inverse-branches.js';
import {createSectorProbe} from './cubic-sectors.js';
import {createDepthProbe, createLiftProbe} from './frobenius-depth.js';
import {createAffineProbe} from './affine-probe.js';
import {createDerivativeTest} from './derivatives.js';
import {createArithmeticDigits} from './arithmetic-digits.js';
import {createMarkFlow} from './mark-flow.js';
import {createOrderProbe} from './order-probe.js';
import {createCMProbe} from './cm-probe.js';
import {createJetProbe, createDivisionProbe} from './jet-probe.js';
import {createCubicProbe} from './cubic-probe.js?v=library-1';
import {createFieldTests} from './field-tests.js?v=towers-2';
import {createRenderer} from './renderer.js?v=jets-1';
import {createAssemblyControls,createAssemblyTrace} from './assembly-controls.js?v=cover-1';
import {createTour, compactTourQuery} from './tour.js?v=jets-1';
import {createTourAnnotations} from './tour-annotations.js?v=cover-1';
import {annotationFor} from './tour-callouts.js?v=jets-1';
import {createTourActions} from './tour-actions.js?v=jets-1';
import {createNavigationMotion} from './navigation-motion.js?v=models-1';
import {createScenePreparation} from './scene-preparation.js?v=jets-1';
import {createScenePresenter} from './scene-presenter.js?v=scrub-1';
import {createUnifiedView} from './unified-view.js?v=atlas-2';
import {buildBareGeometry} from './bare-geometry.js?v=cover-1';
import {buildUnifiedGeometry} from './unified-geometry.js?v=jets-1';
import {unifiedOverview, unifiedStations} from './unified-model.js?v=atlas-2';
import {readUnifiedRoute, unifiedHash} from './unified-route.js?v=jets-1';
import {createTangentRulers} from './tangent-rulers.js?v=accuracy-1';
import {createHeightWindow} from './height-window.js?v=library-1';
import {createLogMark} from './log-mark.js';
import {createIsogenyComparison} from './isogeny-comparison.js?v=accuracy-1';
import {modes,arithmeticModel,triples,sources} from './models.js?v=library-1';
const $=id=>document.getElementById(id);
const stage=$('viewport'), workbench=stage.parentElement, buttons=$('sites'), markers=$('markers');
let mode='absolute', model=modes.absolute, selected=-1, variant=0, auto=false, cameraState=null;
let bareForm=false;
const canvasInstructions='Drag or use the arrow keys to orbit. Pinch, scroll or use the zoom buttons to move closer.';
const arrival=$('scene-arrival');
let arrivalRetiring=false;
function retireArrival() {
 if(arrival.hidden || arrivalRetiring || !presenter.key)return;
 arrivalRetiring=true;
 const hide=()=>{arrival.hidden=true;arrival.firstElementChild.removeAttribute('src')};
 if(!arrival.animate || !arrival.firstElementChild.naturalWidth || window.matchMedia('(prefers-reduced-motion: reduce)').matches){hide();return;}
 const fade=arrival.animate([{opacity:1},{opacity:0}],{duration:175,easing:'ease-out',fill:'forwards'});
 fade.onfinish=()=>{hide();fade.cancel()};
 fade.oncancel=hide;
}
const assemblyControls=createAssemblyControls({
 onSeek:position=>{
   if(auto)setAuto(false);
   unified.markAssemblyPosition(position);
   presenter.scrubAssembly(position);
 },
 onPause:()=>presenter.pauseAssembly(),
 onPlay:end=>presenter.playAssemblyTo(end),
 onCommit:saveUnifiedHash,
 isPending:()=>presenter.assemblyPending
});
const assemblyTrace=createAssemblyTrace($('assembly-trace'),$('assembly-trace-reading'),$('assembly-trace-pin'),$('scene'));
const annotations=createTourAnnotations({
 stage:$('scene').parentElement, overlay:$('tour-annotation-layer'),
 toggle:$('tour-annotations-toggle'), jump:$('tour-annotation-jump')
});
let tourTarget=null;
let tourSceneKey=null;

function requestTourPoint(){
 const key=tourTarget ? describeScene().key : null;
 if(key!==tourSceneKey)annotations.project(null,0,0);
 tourSceneKey=key;
 renderer.setTourTarget(tourTarget,key);
}
function projectTourCallout(view){
 if(!tourTarget || !view)return;
 const matches=view.sceneKey===tourSceneKey && view.tourTarget===tourTarget;
 annotations.project(matches ? view.tourPoint : null,view.width,view.height);
}
function showTourCallout(stop,phase='start'){
 const annotation=annotationFor(stop.action,phase);
 annotations.show(annotation);
 tourTarget=annotation?.target ?? null;
 requestTourPoint();
 // A new caption can point to the same stationary feature as the previous beat.
 projectTourCallout(cameraState);
}
function clearTourCallout(){
 tourTarget=tourSceneKey=null;
 annotations.clear();
 renderer.setTourTarget(null);
}

const renderer=createRenderer($('scene'),{
 onPick:i=>{if(presenter.key===markers.dataset.scene)inspectPin(i)},
 onView:view=>{
   cameraState=view;
   if($('capture').disabled && view.sceneKey===markers.dataset.scene)$('capture').disabled=false;
   projectTourCallout(view);
   if(mode==='unified')assemblyTrace.update(view);
   if(mode==='unified' && view.sceneKey===markers.dataset.scene && Number.isFinite(view.assemblyProgress)){
     assemblyControls.update(view);
     if(!presenter.assemblyPending)unified.markAssemblyPosition(view.assemblyProgress);
   }
   placePins();
   retireArrival();
 }
});
const presenter=createScenePresenter(renderer,createScenePreparation(),()=>{
 const scene=describeScene();
 if(!arrival.hidden && arrival.dataset.scene!==scene.key)arrival.hidden=true;
 return scene;
},kind=>kind==='bare'?buildBareGeometry():buildUnifiedGeometry());
const navigation=createNavigationMotion();
const comparison = createComparison(()=>redraw(false));
const transfer = createTransfer($('transfer-controls'),reset=>{
 if(mode!=='transfer')return;
 loadModel(reset,!reset&&selected===-1);
 saveModelHash();
});
const cover = createCoverView(()=>redraw(false,true),saveModelHash);
const baseView = createBaseView({repaint:()=>redraw(false),sceneChanged:()=>loadModel(true)});
const primeView = createPrimeView(i=>selectSite(i));
let tour;
const unifiedModel = {
 status:'Conceptual synthesis', text:unifiedOverview.text,
 formula:'3 + 125 = 128   ·   λ = 3/128',
 foot:'Solid links share a specified input or map. The dashed links are analogies. The 4D control rotates the source elliptic curve in its chosen embedding.',
 labels:unifiedStations.map(s=>s.pin), names:unifiedStations.map(s=>s.name), details:unifiedStations.map(s=>s.text)
};
const bareModel = {
 status:'Sculptural interpretation', text:'', formula:'',
 foot:'The mesh is a surface with one handle and three boundary circles. Its topology belongs to the sculpture. The announced definition supplies no comparable silhouette or leg count.',
 labels:[], names:[], details:[]
};
function returnToEndpoint(end) {
 const away=Number.isFinite(cameraState?.assemblyProgress) && cameraState.assemblyProgress!==end;
 const movingAway=cameraState?.assemblyPlaying && cameraState.assemblyGoal!==end;
 if(presenter.assemblyPending || cameraState?.assemblyHeld || away || movingAway)presenter.playAssemblyTo(end);
}
const unified = createUnifiedView({
 onCurrentView:returnToEndpoint,
 onSelect: id => {
   if (id === 'whole') resetUnifiedCamera();
   else {selectSite(unifiedStations.findIndex(s=>s.id===id));returnToEndpoint(0);}
 },
 onChange: () => {
   redraw(false,true);
   saveUnifiedHash();
 },
 onReset: resetUnifiedCamera
});
let showingRulers = false;
const comparisonPanels = ['rulers','hodge','norms'];
let rememberedPrime = 5;
let usingPrimeLabels = false;
const compactLayout = window.matchMedia(compactTourQuery);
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
 if(mode==='unified'){
   const settings=bareForm ? {bare:true} : unified.settings();
   const percent=assemblyControls.percent;
   if(percent!==(bareForm ? 100 : 0))settings.assembly=percent;
   return unifiedHash(settings);
 }
 if(mode==='transfer')return transfer.hash();
 if(mode==='correspondence')return cover.hash();
 if(mode==='comparison' && showingRulers){
   if($('norm-comparison').querySelector('details').open)return '#comparison/norms';
   if(tangentRulers.hodgeOpen())return '#comparison/hodge';
   return '#comparison/rulers';
 }
 if(mode==='principles')return primeHash(primeView.lens(),variant,rememberedPrime,$('include-seven').checked);
 if(mode==='base')return baseView.hash();
 return mode==='absolute'?($('local-leg').open?'#observatory/local':'#observatory'):'#'+mode;
}
function saveModelHash() {
 if (!tour?.active) history.replaceState(null,'',currentModelHash());
}
function saveUnifiedHash() {
 if(mode!=='unified' || tour?.active || !location.hash.startsWith('#unified'))return;
 const hash=currentModelHash();
 if(location.hash!==hash)history.replaceState(history.state,'',hash);
}
function resetUnifiedCamera() {
 presenter.cancelGuide();
 if(renderer.assembling)renderer.reset();
 clearSelection();
 redraw(true);
 setAuto(false);
 $('view').value='perspective';
 saveUnifiedHash();
}
function el(tag,cls,body){const n=document.createElement(tag);if(cls)n.className=cls;if(body)n.textContent=body;return n}
function placePins(){
 if(!cameraState)return;
 const current=presenter.key===markers.dataset.scene;
 Array.from(markers.children).forEach((pin,i)=>{
   const a=cameraState.anchors[i];
   pin.hidden=!current||!a||!a[2];
   if(pin.hidden)return;
   pin.style.left=a[0]+'px';
   pin.style.top=a[1]+'px';
   if(mode!=='unified')pin.classList.toggle('pin-below',a[1]<41);
   if(mode==='unified')pin.classList.toggle('point-left',a[0]>cameraState.width/2);
 });
}
function describeScene(){
 if(mode==='transfer')return {key:mode+'/'+transfer.reading().view,family:mode,build:()=>buildTransferGeometry(transfer.reading())};
 if(mode==='correspondence')return {key:mode,family:mode,build:cover.geometry};
 if(mode==='unified'){
   if(bareForm)return {key:'unified/bare',family:'bare',kind:'bare',build:buildBareGeometry};
   const settings=unified.settings();
   const plain=settings.selected==='whole' && !settings.angle && settings.showConjecture;
   return {key:'unified',family:'unified',kind:plain?'unified':null,build:()=>buildUnifiedGeometry(settings)};
 }
 if(mode==='comparison' || mode==='base' || mode==='principles'){
   const views = {comparison,base:baseView,principles:primeView};
   let key=mode;
   if(mode==='base'){
     key=baseView.hash().split('?')[0];
     if(key==='#base/family')key+='/'+$('base-chart').value;
   }else if(mode==='principles')key+='/'+primeView.lens();
   else key+='/'+$('quotient-kernel').value;
   return {key,family:mode,build:views[mode].geometry};
 }
 const twist=Number($('twist').value)/100, trace=$('trace').checked;
 if(mode==='absolute')return {key:mode,family:mode,kind:twist===1 && trace?'woven':null,build:()=>buildWovenPortrait({twist,trace})};
 const orders=drawnOrders(), contacts=model.contacts;
 return {key:mode,family:mode,build:()=>buildGeometry({orders,contacts,twist,trace})};
}
function redraw(resetCamera=false,keepCamera=false){
 if($('observatory').hidden)return;
 if(tourTarget)requestTourPoint();
 presenter.redraw(resetCamera,keepCamera);
}
function drawnOrders(){
 return mode==='arithmetic' && $('defect').value==='j'
   ? model.jOrders.map(v=>Math.max(0,-v)) : [...model.orders];
}
const narrowInspector=matchMedia('(max-width: 820px)');
// Keep the first experiment and its controls next to the canvas on small screens.
// Moving the existing nodes keeps the tab sequence in visual order.
function dockExperiment(){
 const before=narrowInspector.matches ? workbench.querySelector('.model-position') : $('cover-controls');
 before.before($('transfer-link'),$('transfer-controls'));
}
narrowInspector.addEventListener('change',dockExperiment);
dockExperiment();
let fromCanvas=false;
function dockReading(){
 const detail=$('detail');
 if(!detail.hidden && !tour?.active && mode!=='unified' && stage.classList.contains('expanded')){
   stage.querySelector('.stage-scene').after(detail);
 }else if(!detail.hidden && !tour?.active && mode!=='unified' && narrowInspector.matches && fromCanvas){
   stage.after(detail);
 }else if(detail.parentElement!==$('site-section')){
   $('site-section').append(detail);
 }
}
narrowInspector.addEventListener('change',dockReading);

function inspectPin(i){
 selectSite(i,true,true,true);
}
function selectSite(i,focus=true,saveRoute=true,pin=false){
 if(i<0||i>=model.labels.length)return;
 if(mode==='base' && baseView.hash()==='#base'){
   if(i!==0 && tourTarget)clearTourCallout();
   baseView.inspectShellSite(i);
 }
 selected=i;
 if(mode==='unified'){
   unified.setStation(unifiedStations[i].id);
   $('stagelabel').textContent=model.names[i];
   redraw(false,true);
   if(focus)frameGuide({site:i});
   if(saveRoute)saveUnifiedHash();
 }else if(focus)presenter.focus(i);
 if(focus)setAuto(false);
 if(mode==='principles'){
   rememberedPrime=Number(model.labels[i]);primeView.highlight(i);
   if(focus)saveModelHash();
 }
 if(mode==='arithmetic'||usingPrimeLabels){
   $('principles-link').href=primeHash('abc',usingPrimeLabels?0:variant,Number(model.labels[i]),false);
   $('principles-link').textContent='Compare prime '+model.labels[i]+' in the three readings';
 }
 const detail=$('detail');
 detail.hidden=false;
 detail.replaceChildren(el('strong','',model.names[i]),model.details[i]+(mode==='arithmetic'?' The elliptic j-invariant has valuation '+model.jOrders[i]+' here.':''));
 if(mode==='absolute' && !usingPrimeLabels){
   const [route,name]=[['#base/family','Explore a family of curves'],['#observatory/local','Try a p-adic lattice'],['#transfer','Test our elliptic comparison']][i];
   const link=el('a','',name+' →');link.href=route;detail.append(link);
 }
 fromCanvas=pin;
 dockReading();
 if(focus && !tour?.active && mode!=='unified' && !stage.classList.contains('expanded')){
   const rail=workbench.querySelector('aside');
   if(narrowInspector.matches){
     detail.scrollIntoView({block:'nearest'});
   }else{
     const height=detail.getBoundingClientRect().bottom-rail.getBoundingClientRect().bottom;
     if(height>0)rail.scrollTop+=height+16;
   }
 }
 [...buttons.children].forEach((b,j)=>{b.classList.toggle('active',j===i);b.setAttribute('aria-pressed',String(i===j))});
 [...markers.children].forEach((b,j)=>{
   b.classList.toggle('selected',j===i);
   b.setAttribute('aria-pressed',String(j===i));
 });
 navigation.update();
}
function clearSelection(){
 selected=-1;$('detail').hidden=true;dockReading();
 if(mode==='unified' && !bareForm){
   unified.setStation('whole');
   $('stagelabel').textContent=model.status;
 }
 if(mode==='principles')primeView.highlight(-1);
 $('principles-link').textContent='Compare a prime in three different questions';
 $('principles-link').href=mode==='arithmetic'?primeHash('abc',variant,null,false):'#principles';
 [...buttons.children].forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
 [...markers.children].forEach(b=>{
   b.classList.remove('selected');
   b.setAttribute('aria-pressed','false');
 });
 navigation.update();
}
function setAuto(v){auto=v;renderer.setAuto(v);$('rotate').setAttribute('aria-pressed',v)}
function updateHeading(){
 const inShell=mode==='base' && baseView.hash()==='#base';
 const headings = {
   unified:bareForm ? ['The bare form','One sculpted surface, one handle and three open rims. Scrub the assembly to see how this illustration fits together. The topology of the proposed arithmetic object is open.'] : ['The unified model','Follow the same rational parameter through an elliptic curve, a finite-prime count and a physical swing. Dashed paths show how these examples inform the portrait.'],
   transfer:transfer.reading().view==='atlas'
     ? ['One point, 48 primes','The 21st multiple of P meets three boundaries. Change the Witt slot to see how the strands separate.']
     : ['Frobenius transfer',transfer.reading().view==='pair'?'Why does 181 count twice? Switch between the counts and watch the copper ring.':'Follow the output points of a jet as Frobenius shifts the sequence.'],
   absolute:['An absolute shtuka?',usingPrimeLabels?'At 3/128, three primes meet the boundary. Select a prime to inspect its contact depth.':defaultSummary],
   base:inShell?['The shell analogy','The shell gives places an address. Follow a copper thread to inspect one place, or move a point on a known base to see how its fiber changes.']:['Base, fibers & legs','Compare a family of elliptic curves, a classical shtuka and a pendulum you can measure.'],
   principles:['Primes & global questions','Keep one prime in view as you change the question.'],
   classical:['Classical shtuka','See where a comparison over a finite field has a zero or a pole.'],
   arithmetic:['Arithmetic contacts','Compare a prime’s depth of contact with its contribution to the radical.'],
   correspondence:['Three to one','Follow a degree-three map between two elliptic curves. Then test which ways of counting primes give the same answer on both sides.'],
   comparison:['Legendre comparison','Follow cycles on a torus and test what changes at a finite prime.']
 };
 const compactGuide=tour?.active && compactLayout.matches;
 $('viewer-kicker').textContent=!tour?.active && mode==='transfer' && transfer.reading().view==='atlas' ? 'Contact atlas · partial sample' : mode==='absolute'&&!tour?.active?'Visual analogy':'Arithmetic geometry';
 [$('viewer-title').textContent,$('viewer-summary').textContent]=compactGuide
   ? ['Guided tour','Choose Next to explore one stop at a time, or Play tour to follow the demonstrations.']
   : headings[mode];
 $('transfer-link').hidden=compactGuide||mode!=='absolute';
 $('transfer-notes-link').hidden=compactGuide||mode!=='transfer';
 $('atlas-link').hidden=compactGuide||mode!=='absolute';
 $('evidence-link').hidden=compactGuide||mode!=='absolute';
 $('unified-link').hidden=compactGuide||mode==='unified';
 navigation.update();
}
function loadModel(resetCamera=true,keepCamera=false){
 const inBase=mode==='base', inPrime=mode==='principles', inUnified=mode==='unified';
 const inTransfer=mode==='transfer';
 $('transfer-controls').hidden=!inTransfer;
 model=inTransfer?transfer.model():inUnified ? (bareForm ? bareModel : unifiedModel) : inBase ? baseView.model() : inPrime ? primeView.prepare(variant) : mode==='arithmetic' ? arithmeticModel(variant) : modes[mode];
 if(!inUnified)assemblyTrace.clear();
 unified.show(inUnified,bareForm);
 const sceneName = bareForm ? 'Illustrative surface with one handle and three openings' : inUnified ? 'Sculpture linking the worked examples' : model.title || model.status;
 $('scene').setAttribute('aria-label',sceneName+'. '+canvasInstructions);
 $('intro').hidden=inUnified;
 const inShell=inBase && baseView.hash()==='#base';
 $('shell-key').hidden=!inShell;
 $('local-leg').hidden=mode!=='absolute';
 const allowOverlay=mode==='absolute'||inShell;
 $('prime-overlay').hidden=!allowOverlay;
 usingPrimeLabels=allowOverlay&&$('prime-overlay-toggle').checked;
 if(usingPrimeLabels)model=withPrimeLabels(model);
 updateHeading();
 markers.dataset.scene=describeScene().key;
 $('capture').disabled=cameraState?.sceneKey!==markers.dataset.scene;
 for(const id of ['prime-lenses','prime-extra','prime-results'])$(id).hidden=!inPrime;
 $('principles-link').hidden=inPrime||inUnified||inTransfer;
 $('base-scenes').hidden=!inBase;
 if(inBase)baseView.updateReadings();
 else {$('base-controls').hidden=true;baseView.stop();}
 $('sites-title').textContent=inTransfer?({pair:'Inspect a prime',jet:'Inspect a ghost',atlas:'Inspect a boundary'}[transfer.reading().view]):inPrime||usingPrimeLabels?'Inspect a prime':inBase?'Inspect the scene':mode==='absolute'?'Open questions':'Marked sites';
 $('base-link').hidden=inBase||bareForm||inTransfer;
 markers.hidden=bareForm||(!inTransfer && !inBase && !inPrime && !inUnified && !$('labels').checked);
 $('defect-picker').hidden=mode!=='arithmetic';
 const inComparison=mode==='comparison';
 const inCover=mode==='correspondence';
 cover.show(inCover);
 const canCompareRulers = inComparison && variant===0;
 $('show-rulers').hidden=!canCompareRulers;
 if (!canCompareRulers && showingRulers) setRulers(false);
 for(const id of ['transport','period-legend','fiber-experiment','period-value'])$(id).hidden=!inComparison;
 $('appearance').hidden=inComparison||inBase||inPrime||inUnified||inCover||inTransfer;
 $('site-section').hidden=inComparison||inUnified||inCover;
 $('comparison-link').hidden=inComparison||bareForm||inTransfer;
 if(inComparison)comparison.setTriple(variant);
 $('intro').textContent=model.text;$('foot').textContent=model.foot;$('stagelabel').textContent=model.status;
 if(mode==='arithmetic'&&$('defect').value==='j'){
   $('foot').textContent='Branch size encodes pole order max(0, −vₚ(j)). At 2 the factor 2⁸ can cancel the pole. Determining good reduction needs more information.';
 }
 $('formula').hidden=bareForm;
 $('formula').textContent=mode==='classical'?(variant?'f = 2t(t − 1)':'f = t(t − 1)')+'   ·   '+model.formula:model.formula;
 if(mode==='classical'&&variant)$('intro').textContent='Multiplying the comparison by 2 changes the shtuka over 𝔽₅. Its zeros, pole, and their orders stay the same, so both objects have the same silhouette.';
 clearSelection();buttons.replaceChildren();markers.replaceChildren();
 model.labels.forEach((s,i)=>{
 if(!inUnified){
 const b=el('button','site-row');b.type='button';b.setAttribute('aria-pressed','false');b.append(el('span','sigil',s),el('span','',model.names[i]),el('span','order',inPrime||inTransfer?model.tags[i]:inBase||mode==='absolute'?'›':(mode==='classical'&&model.orders[i]>0?'+':'')+drawnOrders()[i]));b.onclick=()=>selectSite(i);buttons.append(b);
 }
 const p=el('button',inUnified?'sitepin station-pin':'sitepin',inUnified?'':s);
 p.setAttribute('aria-pressed','false');
 p.setAttribute('aria-label',inTransfer ? 'Inspect '+s+', '+model.names[i]
   : inPrime||usingPrimeLabels?'Inspect prime '+s:'Inspect '+model.names[i]);
 if(inUnified){
   const label=el('span','station-name',model.names[i]);
   label.setAttribute('aria-hidden','true');
   p.append(label);
 }
 p.hidden=true;p.onclick=()=>inspectPin(i);markers.append(p);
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
 placePins();
 redraw(resetCamera,keepCamera);
}
function changeMode(v,tripleIndex=0,bare=false){
 if(v!=='transfer'&&v!=='base'&&v!=='principles'&&v!=='unified'&&!Object.hasOwn(modes,v))return;
 presenter.cancelGuide();
 // Move the inspector rail with the sculpture only when crossing between its two views.
 workbench.classList.toggle('unified-handoff',mode==='unified' && v==='unified' && bareForm!==bare);
 if(v==='unified' && mode!=='unified')assemblyControls.update({assemblyProgress:bare?1:0,assemblyPlaying:false,assemblyHeld:false});
 if(mode!==v)workbench.querySelector('aside').scrollTop=0;
 const [experiment,question]={
   absolute:['tensor/3','What can one tensor actually recover?'],
   unified:['tensor/0','See the coordinates behind the mark'],
   arithmetic:['growth/21','Measure the weight lost by counting once'],
   transfer:['digits/15','Compare Witt slots with a higher differential'],
   principles:['growth/21','Separate finite evidence from the height question'],
   base:['fields/2','Track precision through a field extension'],
   comparison:['fields/2','Compare with arithmetic base change'],
   correspondence:['contacts/1','Inspect the three boundary points upstairs'],
   classical:['digits/5','Compare with contact order at a prime']
 }[v];
 $('bridge-link').href='./#lab/'+experiment;
 $('bridge-link').textContent=question+' →';
 mode=v;bareForm=v==='unified'&&bare;variant=tripleIndex;$('mode').value=mode;updateCatalogue();
 workbench.dataset.model=mode;
 $('variants').hidden=mode==='transfer'||mode==='absolute'||mode==='base'||mode==='unified'||mode==='correspondence';$('variant-title').textContent=mode==='classical'?'Comparison map':'Coprime triple';
 $('variant').replaceChildren();
 const choices=mode==='classical'?['f = t(t − 1)','f = 2t(t − 1)']:triples.map(([a,b,c])=>a+' + '+b+' = '+c);
 choices.forEach((name,i)=>$('variant').add(new Option(name,i)));
 $('variant').value=String(variant);
 loadModel();
 if(!tour?.active)presenter.warm(v==='unified' ? (bare?'unified':'bare') : null);
}
function showRoute(hash){
 const [path,query]=hash.slice(1).split('?');
 const [destination,perspective]=path.split('/');
 const research=destination==='research', wasResearch=$('observatory').hidden;
 $('observatory').hidden=research;
 $('research').hidden=!research;
 for(const id of ['observatory','research']){const a=$('nav-'+id);if((id==='research')===research)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 $('nav-observatory').href=research?currentModelHash():'#observatory';
 navigation.update();
 if(research){
   workbench.classList.remove('unified-handoff');
   setAuto(false);baseView.stop();presenter.suspend();
   if(perspective==='nodes')$('node-heading').scrollIntoView({block:'start'});
   if(perspective==='fields'){
     showFieldTests(query);
     $('field-heading').scrollIntoView({block:'start'});
   }
   if(perspective==='isogenies'){
     showPrimeCheck(query);
     $('prime-check-heading').scrollIntoView({block:'start'});
   }
   if(perspective==='height') showHeightWindow(query);
   if(perspective==='log-mark') showLogMark(query);
   if(perspective==='frobenius') showCubicProbe(query);
   if(perspective==='jet') showJetProbe(query);
   if(perspective==='cm') showCMProbe(query);
   if(perspective==='shares') showSharesProbe(query);
   if(perspective==='branches') showBranchProbe(query);
   if(perspective==='sectors') showSectorProbe(query);
   if(perspective==='depth') showDepthProbe(query);
   if(perspective==='lift53') showLiftProbe(query);
   if(perspective==='affine') showAffineProbe(query);
   if(perspective==='derivatives') showDerivatives(query);
   if(perspective==='arithmetic-digits') showArithmeticDigits(query);
   if(perspective==='continuity') showMarkFlow(query);
   if(perspective==='parity') showOrderProbe(query);
   return;
 }
 if(wasResearch)redraw(false,true);
 if(destination==='transfer'){
   transfer.restore(perspective,query);
   changeMode('transfer');
   return;
 }
 if(destination==='correspondence'){
   cover.restore(query);
   changeMode('correspondence');
   return;
 }
 if(destination==='unified'){
   const settings=readUnifiedRoute(perspective,query);
   // Re-entering the same presentation (for example on leaving the tour)
   // can still mean travelling from a hand-held intermediate pose.
   const sameEndpoint=mode==='unified' && !wasResearch && bareForm===Boolean(settings.bare);
   changeMode('unified',0,settings.bare===true);
   if(!bareForm){
     unified.setSettings(settings);
     if(settings.selected!=='whole')selectSite(unifiedStations.findIndex(s=>s.id===settings.selected), settings.assembly===undefined, false);
   }
   if(settings.assembly!==undefined){
     const position=settings.assembly/100;
     unified.markAssemblyPosition(position);
     assemblyControls.update({assemblyProgress:position,assemblyPlaying:false,assemblyHeld:true});
     presenter.scrubAssembly(position);
   }else if(sameEndpoint)returnToEndpoint(bareForm?1:0);
   return;
 }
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
 if(destination==='comparison' && comparisonPanels.includes(perspective)){
   if(mode!=='comparison' || variant!==0)changeMode('comparison');
   setRulers(true,perspective);
   if(perspective!=='rulers' && !tour?.active){
     const panel=perspective==='hodge' ? $('tangent-rulers').querySelector('.hodge-tilt') : $('norm-comparison');
     panel?.scrollIntoView({block:'nearest'});
   }
   return;
 }else if(destination==='base'){
   if(mode!=='base')changeMode('base');
   baseView.selectScene(perspective||'analogy');
   baseView.selectLambda(new URLSearchParams(query).get('lambda')||'1/2');
 }else if(['comparison','classical','arithmetic'].includes(destination)&&mode!==destination){
   changeMode(destination);
 }else if(destination===''||destination==='observatory'){
   if(mode!=='absolute')changeMode('absolute');
   $('local-leg').open=perspective==='local';
   if(perspective==='local'){
     $('local-leg').scrollIntoView({block:'nearest'});
     $('local-leg').querySelector('summary').focus({preventScroll:true});
   }
 }
 if(showingRulers)setRulers(false);
}
function chooseModel(next){
 if(tour.active)tour.takeOver();
 const carryTriple=mode==='arithmetic'&&next==='principles';
 if(carryTriple&&selected>=0)rememberedPrime=Number(model.labels[selected]);
 if(next==='transfer')transfer.restore();
 changeMode(next,carryTriple?variant:0);
 history.replaceState(null,'',currentModelHash());
}
const updateCatalogue=createCatalogue($('mode'), chooseModel);
$('mode').onchange=e=>chooseModel(e.target.value);
$('variant').onchange=e=>{
 variant=Number(e.target.value);loadModel(mode==='arithmetic'||mode==='comparison'||mode==='principles');
 if(mode==='principles')saveModelHash();
 if(!tour?.active && mode==='comparison' && variant!==0 && comparisonPanels.some(panel=>location.hash==='#comparison/'+panel)) history.replaceState(null,'',currentModelHash());
};
for(const field of document.querySelectorAll('input[name="prime-lens"]')){
 field.onchange=()=>{if(field.checked){primeView.choose(field.value);loadModel(false,true);saveModelHash();}};
}
$('prime-overlay-toggle').onchange=()=>{
 const previous=selected;
 loadModel(false);
 if(previous>=0)selectSite(previous,false);
};
$('include-seven').onchange=()=>{
 const removedFocus=rememberedPrime===7&&!$('include-seven').checked;
 if(removedFocus)rememberedPrime=5;
 loadModel(removedFocus);saveModelHash();
};
$('twist').oninput=e=>{$('twistval').textContent=e.target.value+'%';redraw()};
$('defect').onchange=()=>{
 const previousSite=selected;
 loadModel(false);
 if(previousSite>=0)selectSite(previousSite);
};
$('trace').onchange=redraw;$('labels').onchange=e=>markers.hidden=!e.target.checked;
$('reset').onclick=()=>{if(mode==='unified'){resetUnifiedCamera();return;}clearSelection();setAuto(false);$('view').value='perspective';renderer.reset()};
$('view').onchange=e=>{clearSelection();setAuto(false);if(mode==='unified'){redraw(false,true);saveUnifiedHash();}renderer.setView(e.target.value)};
$('in').onclick=()=>renderer.zoomBy(1.2);$('out').onclick=()=>renderer.zoomBy(1/1.2);
$('rotate').onclick=()=>setAuto(!auto);
$('scene').addEventListener('pointerdown',()=>{if(auto)setAuto(false)});
$('scene').addEventListener('keydown',e=>{const moves={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]};if(moves[e.key]){e.preventDefault();setAuto(false);renderer.orbit(...moves[e.key])}else if(e.key==='+'||e.key==='=')renderer.zoomBy(1.15);else if(e.key==='-')renderer.zoomBy(1/1.15)});
function expanded(v){
 stage.classList.toggle('expanded',v);
 dockReading();
 // Keep keyboard navigation inside the expanded camera and its active tools.
 for(const node of document.querySelectorAll('.mast, footer, #observatory > :not(.workbench), .workbench > aside')){
   node.inert=v;
 }
 $('full').title=v?'Exit expanded viewer':'Expand viewer';
 $('full').setAttribute('aria-label',$('full').title);
 document.body.style.overflow=v?'hidden':'';
}
$('full').onclick=()=>expanded(!stage.classList.contains('expanded'));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && stage.classList.contains('expanded')){
   e.preventDefault();
   expanded(false);
   $('full').focus({preventScroll:true});
 }
},true);
$('capture').onclick=()=>{const a=el('a');a.href=renderer.snapshot();a.download='shtuka-'+(bareForm?'bare-form':mode)+'.png';a.click()};
for(const [name,desc,url] of sources){const a=el('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.append(el('strong','',name),el('small','',desc));$('sources').append(a)}
// Frame the whole model on arrival. Each demonstration can then move closer to a marked site.
const tourViews = {
 weave:{yaw:-.32,pitch:.22}, shell:{yaw:.25,pitch:.16}, chart:{yaw:.09,pitch:.14},
 fiber:{yaw:-.12,pitch:.20}, swing:{yaw:.06,pitch:.08}, leg:{yaw:.14,pitch:.24},
 multiplier:{yaw:.3,pitch:.2}, contacts:{yaw:-.18,pitch:.22},
 cover:{yaw:0,pitch:.26},
 radical:{yaw:.12,pitch:.13}, truncate:{yaw:.12,pitch:.13}, euler:{yaw:.12,pitch:.13},
 loop:{yaw:-.32,pitch:.28}, quotient:{yaw:.32,pitch:.24}, rulers:{yaw:.16,pitch:.18}, hodge:{yaw:.16,pitch:.18}, norms:{yaw:.16,pitch:.18},
 transfer:{yaw:.045,pitch:.08}, frobenius:{yaw:.08,pitch:.30}, descent:{yaw:.22,pitch:.18}, unified:{yaw:.16,pitch:.16}
};
function frameGuide(pose) {
 presenter.guideTo(pose);
}
const demonstrations = createTourActions({selectSite,clearSelection,focusSite:i=>frameGuide({site:i}),setTurntable:setAuto});
const tangentRulers = createTangentRulers($('tangent-rulers'));
const normHost = document.createElement('div');
normHost.id='norm-comparison';
$('tangent-rulers').append(normHost);
const isogenyComparison=createIsogenyComparison(normHost);
const showHeightWindow=createHeightWindow($('height-window'));
const showLogMark=createLogMark($('log-mark'));
createNodeSieve($('node-sieve'));
const showPrimeCheck=createPrimeCheck($('prime-check'));
createDivisionProbe($('division-probe'));
const showSharesProbe=createSharesProbe($('shares-probe'));
const showBranchProbe=createBranchProbe($('branch-probe'));
const showSectorProbe=createSectorProbe($('sector-probe'));
const showLiftProbe=createLiftProbe($('lift-probe'));
const showAffineProbe=createAffineProbe($('affine-probe'));
const showDerivatives=createDerivativeTest($('derivative-test'));
const showArithmeticDigits=createArithmeticDigits($('arithmetic-digits'));
const showMarkFlow=createMarkFlow($('mark-flow'));
const showOrderProbe=createOrderProbe($('order-probe'));
const showDepthProbe=createDepthProbe($('depth-probe'));
const showCMProbe=createCMProbe($('cm-probe'));
const showJetProbe=createJetProbe($('jet-probe'));
const showCubicProbe=createCubicProbe($('cubic-probe'));
const showFieldTests=createFieldTests($('field-tests'));
function readLocalLeg(){
 const m=Number($('local-leg-order').value);
 const terms=$('local-leg').querySelectorAll('.local-chain li');
 terms.forEach((term,i)=>i===m?term.setAttribute('aria-current','true'):term.removeAttribute('aria-current'));
 const lattice=terms[m].textContent;
 $('local-leg-reading').textContent=m===0 ? 'Every local section is allowed. The quotient R/R has length 0.' :
   'The allowed sections form '+lattice+'. The quotient R/'+lattice+' has length '+m+', one residue-field layer per power of ξ.';
}
$('local-leg-order').addEventListener('change',readLocalLeg);
readLocalLeg();

function setRulers(open,panel='rulers') {
 showingRulers=open;
 if(open){
   const kernel=$('quotient-kernel');
   if(kernel.value!=='imaginary'){
     kernel.value='imaginary';
     kernel.dispatchEvent(new Event('change'));
   }
   tangentRulers.show();
 }else tangentRulers.hide();
 tangentRulers.setHodgeOpen(open && panel==='hodge');
 isogenyComparison.setOpen(open && panel==='norms');
 $('show-rulers').setAttribute('aria-pressed',String(open));
}
$('quotient-kernel').addEventListener('change',event=>{
 if(showingRulers && event.target.value!=='imaginary'){
   setRulers(false);
   if(!tour?.active)history.replaceState(null,'',currentModelHash());
 }
});
$('show-rulers').onclick=()=>{
 if(tour.active)tour.takeOver();
 setRulers(!showingRulers);
 history.replaceState(null,'',currentModelHash());
 if(showingRulers)$('tangent-rulers').scrollIntoView({block:'nearest'});
};
function stopGuidedMotion() {
 presenter.cancelGuide();
 demonstrations.cancel();
 tangentRulers.cancel();
}
tour = createTour({
 compactLayout,
 enterStop(stop,{nextStop}) {
   showRoute(stop.route);
   setAuto(false);
   demonstrations.prepare(stop);
   if(stop.action==='rulers')setRulers(true);
   showTourCallout(stop);
   updateHeading();
   frameGuide(tourViews[stop.action]);
   const upcoming={unified:'unified',bare:'bare',weave:'woven'};
   presenter.warm(upcoming[nextStop?.action]);
 },
 async runAction(stop,options){
   const onAnnotation=phase=>{
     if(tour.active && !options.signal.aborted)showTourCallout(stop,phase);
   };
   if(stop.action==='rulers'){
     setRulers(true);
     onAnnotation('start');
     const reading=await tangentRulers.run(options);
     onAnnotation('mapped');
     return reading;
   }
   return demonstrations.run(stop,{...options,onAnnotation});
 },
 leaveStop(stop,{exiting}) {
   clearTourCallout();
   stopGuidedMotion();
   if(exiting){presenter.warm(null);updateHeading();}
 },
 onPause:stopGuidedMotion,
 getManualHash:currentModelHash
});
$('tour-annotation-jump').addEventListener('click',()=>{if(tour.active)tour.pause()});
function retireEditedCallout(event){
 if(!event.isTrusted || !tour.active)return;
 if(event.target.closest('#variant, #base-lambda, #defect, #prime-overlay-toggle, #include-seven, #quotient-kernel, #curve-twist, #probe-prime, #descent input, .hodge-tilt input, .isogeny-comparison select, #cover-controls, #cover-turn, #transfer-controls')){
   clearTourCallout();
 }
}
document.addEventListener('input',retireEditedCallout);
document.addEventListener('change',retireEditedCallout);
$('tangent-rulers').addEventListener('click',event=>{
 if(event.isTrusted && tour.active && event.target.closest('[data-reverse]'))clearTourCallout();
});
// The ordinary controls remain usable during a lesson. A deliberate switch of scene returns to exploration.
document.addEventListener('change',event=>{
 if(event.isTrusted && tour.active && event.target.matches('#mode, [name="base-scene"], [name="prime-lens"]')) {
   tour.takeOver();
 }
},true);
function nav() {
 if(stage.classList.contains('expanded'))expanded(false);
 if (!tour.handleRoute(location.hash)) showRoute(location.hash);
}
compactLayout.addEventListener('change',()=>{if(tour.active)updateHeading()});
window.addEventListener('hashchange',nav);
window.addEventListener('pagehide',event=>presenter.suspend({keepHeld:event.persisted}));
window.addEventListener('pageshow',event=>{if(event.persisted)redraw(false,true)});
changeMode('absolute');
nav();

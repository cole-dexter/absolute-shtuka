// Screen positions use the renderer's CSS pixels, with the origin at the canvas.
const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
const svgNamespace = 'http://www.w3.org/2000/svg';
const sessionKey = 'shtuka-tour-annotations';

function overlap(a,b) {
  return Math.max(0, Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)) *
    Math.max(0, Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));
}

export function placeSceneNote(point,width,height,w,h,obstacles=[]) {
  const [px,py]=point, inset=6;
  if (w+2*inset>width || h+2*inset>height) return null;
  const left=inset, right=width-w-inset, top=inset, bottom=height-h-inset;
  const rows=[clamp(py-h*.5,top,bottom),top,bottom];
  // Each toolbar can use a different amount of space at this viewport size.
  for (const box of obstacles) {
    rows.push(clamp(box.y+box.h+inset,top,bottom),clamp(box.y-h-inset,top,bottom));
  }

  let best;
  for (const x of [left,right]) {
    for (const y of rows) {
      const box={x,y,w,h};
      // Start on the near edge of the card and leave room around its corners.
      const startX=clamp(px,x,x+w), startY=clamp(py,y,y+h);
      const distance=Math.hypot(px-startX,py-startY);
      const blocked=obstacles.reduce((sum,item)=>sum+overlap(box,item),0);
      const score=blocked*8 + Math.abs(distance-60) +
        Math.max(0,28-distance)*55;
      if (!best || score<best.score) best={x,y,startX,startY,distance,score};
    }
  }
  return best.distance>10 ? best : null;
}

function describe(node,id,add) {
  if (!node) return;
  const words=(node.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
  const next=words.filter(word=>word!==id);
  if (add) next.push(id);
  if (next.length) node.setAttribute('aria-describedby',next.join(' '));
  else node.removeAttribute('aria-describedby');
}

function copyInto(card,annotation) {
  card.querySelector('strong').textContent=annotation.title;
  card.querySelector('.tour-note-text').textContent=annotation.text;
}

export function createTourAnnotations({stage,overlay,toggle,jump}) {
  const canvas=stage.querySelector('#scene');
  const chrome=[...stage.querySelectorAll('.stagehead,.scenefoot,#period-legend')];
  const svg=document.createElementNS(svgNamespace,'svg');
  svg.setAttribute('aria-hidden','true');
  svg.setAttribute('focusable','false');
  svg.innerHTML='<path class="tour-arrow-line"/><path class="tour-arrow-tip"/><circle class="tour-arrow-ring" r="3.5"/>';
  const shaft=svg.children[0], head=svg.children[1], ring=svg.children[2];
  const card=document.createElement('div');
  card.className='tour-scene-note';
  card.id='tour-scene-note';
  card.innerHTML='<strong></strong><span class="tour-note-text"></span>';
  const compactDetail=document.createElement('div');
  compactDetail.className='tour-compact-detail';
  compactDetail.id='tour-compact-detail';
  compactDetail.hidden=true;
  const lesson=document.getElementById('tour-copy');
  lesson?.after(compactDetail);
  overlay.classList.add('tour-annotation-layer');
  overlay.replaceChildren(svg,card);

  const note=document.createElement('div');
  note.className='tour-panel-note'; note.id='tour-panel-note';
  note.innerHTML='<svg class="tour-panel-arrow" aria-hidden="true" focusable="false"><path/></svg><strong></strong><span class="tour-note-text"></span><button class="tour-note-return" type="button" hidden>Back to guide</button>';
  const back=note.querySelector('button');
  const status=document.createElement('span');
  status.className='sr-only';
  status.setAttribute('role','status');
  status.setAttribute('aria-atomic','true');
  (toggle?.parentElement || stage).append(status);

  let annotation=null, reading=null, point=null, width=0,height=0, frame=0;
  let dirty=true, obstacles=[], cardWidth=0,cardHeight=0, lastDrawing='';
  let readingVisible=false, noteVisible=false, enabled=true;
  try { enabled=sessionStorage.getItem(sessionKey)!=='off'; } catch {}

  function updateJump() {
    if (jump) jump.hidden=!enabled || !reading || !reading.getClientRects().length ||
      (readingVisible && noteVisible);
  }

  const inView=new IntersectionObserver(entries=>{
    for (const entry of entries) {
      if (entry.target===reading) readingVisible=entry.isIntersecting && entry.intersectionRatio>.06;
      if (entry.target===note) noteVisible=entry.isIntersecting && entry.intersectionRatio>.06;
    }
    updateJump();
  },{threshold:[0,.07,.5]});

  function alignPanelArrow() {
    if (!reading?.getClientRects().length || !note.getClientRects().length) return;
    const from=note.getBoundingClientRect(), target=reading.getBoundingClientRect();
    // When the target is a number inside a live region, attach the caption
    // outside that region and keep the pointed end on the highlighted number.
    const x=clamp(target.left+Math.min(18,target.width*.5)-from.left,1,from.width-1);
    const y=target.bottom-from.top+1;
    const start=clamp(x,9,from.width-9);
    const line=note.querySelector('path');
    if (y< -2 && y> -64) {
      line.setAttribute('d','M'+start+' 3 L'+x+' '+y+' m-3 4 3 -4 3 4');
    } else {
      // Side-by-side siblings can share a row. Highlighting still identifies
      // the precise control while this short pointer identifies its section.
      line.setAttribute('d','M10 5 V-4 m-3 4 3 -4 3 4');
    }
  }

  function detachReading() {
    inView.disconnect();
    if (reading) {
      sizes.unobserve(reading); sizes.unobserve(note);
      reading.classList.remove('tour-annotated-reading');
      describe(reading,note.id,false);
    }
    reading=null;
    note.remove();
    back.hidden=true;
    if (jump) jump.hidden=true;
  }

  function attachReading() {
    reading=document.querySelector(annotation.selector);
    if (!reading) return;
    // Avoid inserting a caption into a changing number, an input label, or a live region.
    const anchor=reading.closest('[aria-live],label') || reading;
    anchor.after(note);
    copyInto(note,annotation);
    reading.classList.add('tour-annotated-reading');
    describe(reading,note.id,true);
    readingVisible=noteVisible=false;
    sizes.observe(reading); sizes.observe(note);
    inView.observe(reading); inView.observe(note);
    alignPanelArrow();
    updateJump();
  }

  function announce() {
    status.textContent=enabled && annotation ? annotation.title+'. '+annotation.text : '';
  }

  function schedule() {
    if (!frame) frame=requestAnimationFrame(()=>{
      frame=0;
      if (reading) alignPanelArrow();
      else draw();
    });
  }

  function changedSize() {
    dirty=true;
    if (annotation && enabled) schedule();
  }
  const sizes=new ResizeObserver(changedSize);
  for (const item of [stage,canvas,card,...chrome]) sizes.observe(item);

  function measure() {
    const area=stage.getBoundingClientRect(), view=canvas.getBoundingClientRect();
    overlay.style.left=(view.left-area.left-stage.clientLeft)+'px';
    overlay.style.top=(view.top-area.top-stage.clientTop)+'px';
    overlay.style.width=view.width+'px'; overlay.style.height=view.height+'px';
    const compact=view.height<160 || view.width<500;
    overlay.classList.toggle('tour-annotation-compact',compact);
    compactDetail.hidden=!compact || !enabled || !annotation?.target;
    obstacles=[];
    // A compact card can fit above or below the subject on portrait phones.
    if (compact && view.height > 230) {
      obstacles.push({x:0,y:view.height*.24,w:view.width,h:view.height*.52});
    }
    for (const item of chrome) {
      if (!item.getClientRects().length) continue;
      const box=item.getBoundingClientRect();
      obstacles.push({x:box.left-view.left,y:box.top-view.top,w:box.width,h:box.height});
    }
    cardWidth=card.offsetWidth;
    cardHeight=card.offsetHeight;
    dirty=false;
    lastDrawing='';
  }

  function draw() {
    if (!enabled || !annotation?.target || !point?.[2] || width<=0 || height<=0 ||
        point[0]<0 || point[0]>width || point[1]<0 || point[1]>height) {
      overlay.hidden=true;
      return;
    }
    if (overlay.hidden) {overlay.hidden=false; dirty=true;}
    if (dirty) measure();
    const px=Math.round(point[0]*2)/2, py=Math.round(point[1]*2)/2;
    const signature=px+','+py;
    if (signature===lastDrawing) return;
    lastDrawing=signature;
    const box=placeSceneNote([px,py],width,height,cardWidth,cardHeight,obstacles);
    if (!box) { overlay.hidden=true; return; }

    card.style.transform='translate('+box.x+'px,'+box.y+'px)';
    const ux=(px-box.startX)/box.distance, uy=(py-box.startY)/box.distance;
    const tx=px-ux*6, ty=py-uy*6;
    const bx=tx-ux*8, by=ty-uy*8;
    shaft.setAttribute('d','M'+box.startX+' '+box.startY+' L'+tx+' '+ty);
    head.setAttribute('d','M'+(bx-uy*3.8)+' '+(by+ux*3.8)+' L'+tx+' '+ty+' L'+(bx+uy*3.8)+' '+(by-ux*3.8));
    ring.setAttribute('cx',px); ring.setAttribute('cy',py);
  }

  function present() {
    detachReading();
    describe(canvas,card.id,false);
    describe(canvas,compactDetail.id,false);
    overlay.hidden=true;
    compactDetail.hidden=true;
    dirty=true; lastDrawing='';
    if (enabled && annotation) {
      if (annotation.selector) attachReading();
      else {
        copyInto(card,annotation);
        compactDetail.textContent=annotation.text;
        describe(canvas,card.id,true);
        describe(canvas,compactDetail.id,true);
        draw();
      }
    }
    announce();
  }

  function show(next) {
    if (annotation===next) return;
    // show() may run while the previous cue's mesh is still on screen.
    point=null;
    annotation=next || null;
    present();
  }

  function updateToggle() {
    if (!toggle) return;
    toggle.setAttribute('aria-pressed',String(enabled));
    toggle.title=enabled?'Hide tour annotations':'Show tour annotations';
  }
  toggle?.addEventListener('click',()=>{
    enabled=!enabled;
    try { sessionStorage.setItem(sessionKey,enabled?'on':'off'); } catch {}
    updateToggle(); present();
  });

  function jumpTo(element) {
    const behavior=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
    element.scrollIntoView({block:'center',inline:'nearest',behavior});
  }
  jump?.addEventListener('click',()=>{
    if (!reading) return;
    back.hidden=false;
    note.tabIndex=-1;
    note.focus({preventScroll:true});
    jumpTo(note);
  });
  back.addEventListener('click',()=>{
    const where=document.getElementById('tour-cue') || toggle;
    if (where) { where.focus({preventScroll:true}); jumpTo(where); }
  });
  updateToggle(); overlay.hidden=true;
  return {
    show, clear:()=>show(null), get enabled(){return enabled;},
    project(next,w,h) {
      if (!annotation?.target) return;
      if (w!==width || h!==height) dirty=true;
      point=next; width=w; height=h;
      draw();
    }
  };
}

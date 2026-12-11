import test from 'node:test';
import assert from 'node:assert/strict';
import {createNavigationMotion} from '../docs/navigation-motion.js';

function harness(t) {
  const document = new EventTarget(), window = new EventTarget(), media = new EventTarget();
  let pending, scheduled = 0, playing = 0;
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) {
      elements.set(id, {
        hidden:false, value:'', textContent:'', classList:{contains:()=>false},
        closest() { return this.hidden ? this : null; },
        getBoundingClientRect: () => ({top:25,bottom:70,height:45}),
        animate() {
          playing++;
          return {cancel() { playing--; this.oncancel?.(); }};
        }
      });
    }
    return elements.get(id);
  }
  document.getElementById = element;
  document.querySelector = () => null;
  document.querySelectorAll = selector => {
    if (selector.includes('#detail')) return [element('detail')];
    if (selector.includes('#research .headrow')) return [element('research-heading')];
    return [];
  };
  window.matchMedia = () => media;
  window.requestAnimationFrame = fn => { pending=fn; return ++scheduled; };
  window.cancelAnimationFrame = () => { pending=null; };
  window.getComputedStyle = () => ({opacity:'.8',transform:'none'});
  window.innerHeight = 700;
  window.location = {hash:'#classical'};
  window.setTimeout = () => {};
  for (const [name,value] of Object.entries({window,document})) {
    const previous = Object.getOwnPropertyDescriptor(globalThis,name);
    Object.defineProperty(globalThis,name,{configurable:true,value});
    t.after(() => previous ? Object.defineProperty(globalThis,name,previous) : delete globalThis[name]);
  }
  function paint() { const run=pending; pending=null; run?.(); }

  element('research').hidden = true;
  element('detail').hidden = true;
  element('mode').value = 'classical';
  return {element, paint, motion:createNavigationMotion(), document, window, media,
    get playing() {return playing;}, get scheduled() {return scheduled;}, get pending() {return pending;}};
}

test('navigation coalesces intermediate routes and settles immediately on a motion preference change', t => {
  const env=harness(t);
  const {motion,paint,element,media}=env;
  motion.update(); paint();
  assert.equal(env.playing,0,'a direct visit loads normally');
  element('detail').hidden=false;
  element('detail').textContent='First place';
  motion.update();
  element('detail').textContent='Second place';
  motion.update(); paint();
  assert.equal(env.scheduled,2,'both selections share a single paint');
  assert.equal(env.playing,1);
  motion.update(); paint();
  assert.equal(env.playing,1,'revisiting the same reading leaves the animation alone');

  element('research').hidden=false;
  element('detail').hidden=true;
  motion.update(); paint();
  assert.equal(env.playing,1,'leaving a panel retires its motion');
  motion.update();
  media.matches=true;
  media.dispatchEvent(new Event('change'));
  assert.equal(env.playing,0);
  assert.equal(env.pending,null);
  element('research').hidden=true;
  motion.update(); paint();
  assert.equal(env.playing,0,'reduced motion continues to update the route without animation');
});

test('an explicit cross-page link reveals and focuses the destination once, even with reduced motion', t => {
  const {motion,paint,element,document,window,media}=harness(t);
  const heading=element('research-heading'), link=element('link');
  let focusCount=0, scrollCount=0;
  media.matches=true;
  link.closest=()=>link;
  link.getAttribute=()=>'#research';
  link.hasAttribute=()=>false;
  element('research').querySelector=()=>heading;
  heading.focus=options=>{ assert.equal(options.preventScroll,true); focusCount++; };
  heading.getBoundingClientRect=()=>({top:-1500,bottom:-1410,height:90});
  window.scrollTo=options=>{ assert.deepEqual(options,{top:0,behavior:'auto'}); scrollCount++; };
  motion.update(); paint();
  const click=new Event('click');
  Object.defineProperty(click,'target',{value:link});
  document.dispatchEvent(click);
  element('research').hidden=false;
  window.location.hash='#research';
  motion.update(); paint();
  assert.equal(heading.tabIndex,-1);
  assert.equal(focusCount,1);
  assert.equal(scrollCount,1);
  element('research').hidden=true;
  window.location.hash='#classical';
  motion.update(); paint();
  element('research').hidden=false;
  window.location.hash='#research';
  motion.update(); paint();
  assert.equal(focusCount,1,'Back and Forward do not refocus');
  assert.equal(scrollCount,1,'Back and Forward leave browser scroll restoration alone');
});

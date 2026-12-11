import test from 'node:test';
import assert from 'node:assert/strict';
import {createRenderer} from '../docs/renderer.js';
import {buildBareGeometry} from '../docs/bare-geometry.js';
import {buildUnifiedGeometry} from '../docs/unified-geometry.js';

function viewer(t) {
  const queued=new Map(), views=[], backdrops=[];
  let seq=0;
  const document=new EventTarget();
  document.documentElement={dataset:{theme:'light'}};
  const motion=Object.assign(new EventTarget(), {matches:false});
  const rect={width:820,height:480};
  const context={
    setTransform(){}, beginPath(){}, moveTo(){}, lineTo(){}, stroke(){},
    fillRect(){backdrops.push(this.fillStyle);},
    createRadialGradient:()=>({addColorStop(){}})
  };
  const canvas=Object.assign(new EventTarget(), {
    style:{}, dataset:{}, getBoundingClientRect:()=>rect,
    getContext:type=>type==='2d' ? context : null,
    toDataURL:()=> 'data:image/png,test'
  });
  let renderer;
  t.after(()=>renderer?.dispose());
  for (const [key,value] of Object.entries({
    window:{matchMedia:()=>motion}, document,
    requestAnimationFrame:fn=>{queued.set(++seq,fn);return seq;},
    cancelAnimationFrame:id=>queued.delete(id),
    ResizeObserver:class {observe(){} disconnect(){}}
  })) {
    const saved=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true});
    t.after(()=>{if(saved) Object.defineProperty(globalThis,key,saved);else delete globalThis[key];});
  }
  renderer=createRenderer(canvas,{onView:v=>views.push(v)});
  function paint(time) {
    const work=[...queued.values()];
    queued.clear();
    work.forEach(fn=>fn(time));
    return views.at(-1);
  }
  return {renderer,paint,motion,document,backdrops};
}

test('manual assembly moves in both directions from its current material position and accepts camera input', t=>{
  const {renderer,paint,motion}=viewer(t), open=buildUnifiedGeometry(), closed=buildBareGeometry();
  renderer.setGeometry(open,{sceneKey:'unified'});
  renderer.orbit(.31,.08);
  renderer.zoomBy(1.35);
  const first=paint(10);
  assert.ok(first.anchors.length);
  renderer.setGeometry(closed,{sceneKey:'unified/bare'});
  assert.ok(renderer.assembling);
  paint(20);
  const middle=paint(970);
  assert.ok(middle.assemblyProgress>.3 && middle.assemblyProgress<.6);
  assert.equal(middle.anchors.length,0);
  assert.equal(middle.yaw,first.yaw);
  assert.ok(Math.abs(middle.zoom-first.zoom)<1e-8);
  renderer.setGeometry(open,{sceneKey:'unified'});
  renderer.zoomBy(1.1);
  const reversing=paint(1002);
  assert.ok(reversing.assemblyProgress<middle.assemblyProgress && reversing.assemblyProgress>middle.assemblyProgress-.04);
  assert.ok(Math.abs(reversing.zoom-first.zoom*1.1)<1e-8);
  renderer.setGeometry(open,{sceneKey:'unified',keepCamera:true});
  assert.ok(renderer.assembling);
  const done=paint(2500);
  assert.equal(done.assemblyProgress,null);
  assert.equal(done.anchors.length,first.anchors.length);
  renderer.setGeometry(closed,{sceneKey:'unified/bare'});
  paint(2600);
  motion.matches=true;
  motion.dispatchEvent(new Event('change'));
  const direct=paint(2700);
  assert.equal(direct.assemblyProgress,null);
  assert.equal(direct.anchors.length,0);
  renderer.setGeometry(open,{sceneKey:'unified'});
  assert.equal(renderer.assembling,false);
});

test('dark canvas snapshots and idle theme changes paint a solid black background',t=>{
  const {renderer,paint,document,backdrops}=viewer(t);
  renderer.setGeometry({positions:[],colors:[],indices:[],anchors:[],paths:[]},{sceneKey:'unified/bare'});
  paint(10);
  assert.equal(typeof backdrops.at(-1),'object');
  document.documentElement.dataset.theme='dark';
  document.dispatchEvent(new Event('themechange'));
  paint(20);
  assert.equal(backdrops.at(-1),'#000');
  renderer.snapshot();
  assert.equal(backdrops.at(-1),'#000');
  document.documentElement.dataset.theme='light';
  document.dispatchEvent(new Event('themechange'));
  paint(30);
  assert.equal(typeof backdrops.at(-1),'object');
});

test('a station reading arrives after the correct rotated cutaway has unfolded',t=>{
  const {renderer,paint,motion}=viewer(t);
  const source=buildUnifiedGeometry({selected:'pendulum',angle:60,showConjecture:false});
  const target=buildUnifiedGeometry({selected:'fiber',angle:37,showConjecture:true});
  const bare=buildBareGeometry();
  renderer.setGeometry(source,{sceneKey:'unified'});
  motion.matches=true;
  renderer.focus(7);
  assert.equal(paint(16).focused,7);
  motion.matches=false;
  renderer.setGeometry(bare,{sceneKey:'unified/bare'});
  assert.ok(renderer.assembling);
  paint(32); paint(2600);
  renderer.setGeometry(target,{sceneKey:'unified'});
  renderer.guideTo({site:4});
  paint(2800);
  assert.ok(paint(4300).assemblyProgress>0);
  paint(5800);
  const final=paint(6800);
  assert.equal(final.assemblyProgress,null);
  assert.equal(final.focused,4);
  assert.ok(final.anchors[4][2],'incoming fiber station is framed and visible');
});

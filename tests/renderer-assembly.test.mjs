import test from 'node:test';
import assert from 'node:assert/strict';
import {createRenderer} from '../docs/renderer.js';
import {buildBareGeometry} from '../docs/bare-geometry.js';
import {buildUnifiedGeometry} from '../docs/unified-geometry.js';

function viewer(t) {
  const queued=new Map(), views=[], backdrops=[];
  let seq=0, resize;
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
    ResizeObserver:class {constructor(fn){resize=fn;} observe(){} disconnect(){}}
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
  return {renderer,paint,motion,document,backdrops,queued,rect,resize,canvas};
}

test('manual assembly moves in both directions from its current material position and accepts camera input', t=>{
  const {renderer,paint,motion}=viewer(t), open=buildUnifiedGeometry(), closed=buildBareGeometry();
  renderer.setGeometry(open,{sceneKey:'unified'});
  renderer.setTourTarget('weave','unified');
  renderer.orbit(.31,.08);
  renderer.zoomBy(1.35);
  const first=paint(10);
  assert.ok(first.anchors.length);
  assert.deepEqual(first.tourPoint,first.anchors[0]);
  renderer.setGeometry(closed,{sceneKey:'unified/bare'});
  assert.ok(renderer.assembling);
  paint(20);
  const middle=paint(970);
  assert.ok(middle.assemblyProgress>.3 && middle.assemblyProgress<.6);
  assert.equal(middle.anchors.length,0);
  assert.equal(middle.tourPoint,null);
  assert.equal(middle.yaw,first.yaw);
  assert.ok(Math.abs(middle.zoom-first.zoom)<1e-8);
  renderer.setGeometry(open,{sceneKey:'unified'});
  renderer.zoomBy(1.1);
  const reversing=paint(1002);
  assert.ok(reversing.assemblyProgress<middle.assemblyProgress && reversing.assemblyProgress>middle.assemblyProgress-.04);
  assert.ok(Math.abs(reversing.zoom-first.zoom*1.1)<1e-8);
  assert.equal(reversing.tourPoint,null,'an opening surface has not yet reached its weave target');
  renderer.setGeometry(open,{sceneKey:'unified',keepCamera:true});
  assert.ok(renderer.assembling);
  const done=paint(2500);
  assert.equal(done.assemblyProgress,0);
  assert.equal(done.anchors.length,first.anchors.length);
  renderer.setGeometry(closed,{sceneKey:'unified/bare'});
  paint(2600);
  motion.matches=true;
  motion.dispatchEvent(new Event('change'));
  const direct=paint(2700);
  assert.equal(direct.assemblyProgress,1);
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
  assert.equal(final.assemblyProgress,0);
  assert.equal(final.focused,4);
  assert.ok(final.anchors[4][2],'incoming fiber station is framed and visible');
});

test('a held material sample preserves orbit, zoom and focus through idle frames and replays to either exact endpoint',t=>{
  const {renderer,paint,queued,motion,rect,resize,document}=viewer(t), open=buildUnifiedGeometry(), closed=buildBareGeometry();
  renderer.setGeometry(closed,{sceneKey:'unified/bare'}); paint(10);
  assert.ok(renderer.scrubAssembly(.781,open,closed));
  renderer.scrubAssembly(.4371);
  const held=paint(30);
  assert.equal(held.assemblyProgress,.4371);
  assert.equal(held.assemblyPlaying,false);
  assert.equal(held.assemblyHeld,true);
  assert.equal(queued.size,0);
  renderer.orbit(.27,-.14); renderer.zoomBy(1.18);
  const camera=paint(400);
  assert.equal(camera.assemblyProgress,.4371);
  assert.ok(Math.abs(camera.yaw-held.yaw-.27)<1e-8);
  assert.ok(Math.abs(camera.zoom/held.zoom-1.18)<1e-8);
  Object.assign(rect,{width:380,height:720});
  resize(); const resized=paint(420);
  assert.equal(resized.assemblyProgress,.4371);
  assert.ok(Math.abs(resized.zoom-camera.zoom)<1e-8);
  document.hidden=true; document.dispatchEvent(new Event('visibilitychange'));
  document.hidden=false; document.dispatchEvent(new Event('visibilitychange'));
  assert.equal(paint(440).assemblyProgress,.4371);
  renderer.playAssemblyTo(0);
  const first=paint(460);
  const moving=paint(850);
  assert.ok(moving.assemblyProgress<first.assemblyProgress && moving.assemblyProgress>0);
  renderer.pauseAssembly();
  const paused=paint(1050);
  assert.equal(paused.assemblyProgress,moving.assemblyProgress);
  assert.equal(paused.assemblyGoal,0);
  assert.equal(queued.size,0);
  renderer.playAssemblyTo(0);
  paint(2300); const exploded=paint(4300);
  assert.equal(exploded.assemblyProgress,0);
  assert.equal(exploded.assemblyPlaying,false);
  assert.equal(exploded.assemblyGoal,1);
  assert.equal(queued.size,0);
  renderer.playAssemblyTo(1);
  paint(4400);
  motion.matches=true;motion.dispatchEvent(new Event('change'));
  assert.equal(paint(4450).assemblyProgress,1);
  renderer.scrubAssembly(.36,open,closed);
  assert.equal(paint(4480).assemblyProgress,.36,'explicit scrubbing works under reduced motion');
  renderer.finishSceneTransition();
  assert.equal(paint(4500).assemblyProgress,1,'leaving discards a held off-route surface');
});


test('a tour arrow uses the active viewport camera, follows orbit and a redraw, and retires on route change', t=>{
  const {renderer,paint,rect,resize,queued}=viewer(t);
  const point=[.7,.5,.6];
  const mesh={positions:[-1,-1,-1,1,1,1],indices:[],colors:[],paths:[],anchors:[point],tourTargets:{test:point}};
  renderer.setGeometry(mesh,{sceneKey:'first'});
  renderer.setTourTarget('test','first');
  const first=paint(8);
  assert.equal(first.sceneKey,'first');
  assert.deepEqual(first.tourPoint,first.anchors[0]);
  assert.ok(first.tourPoint[2]);
  renderer.orbit(.2,-.35);
  Object.assign(rect,{width:390,height:340});
  resize();
  const moved=paint(16);
  assert.deepEqual(moved.tourPoint,moved.anchors[0]);
  assert.notDeepEqual(moved.tourPoint,first.tourPoint);
  renderer.setTourTarget('test','second');
  assert.equal(paint(24).tourPoint,null,'old mesh cannot provide its point for an incoming route');
  renderer.setGeometry(mesh,{sceneKey:'second'});
  const next=paint(32);
  assert.deepEqual(next.tourPoint,next.anchors[0]);
  renderer.setTourTarget('absent');
  assert.equal(paint(40).tourPoint,null);
  renderer.setTourTarget(null);
  assert.equal(paint(48).tourTarget,null);
  renderer.setTourTarget(null);
  assert.equal(queued.size,0,'repeating the same selection does not animate an idle model');
});

test('Trace projects the visible material through held frames, orbit and reversed endpoint routes', t=>{
  const {renderer,paint}=viewer(t);
  const exploded=buildUnifiedGeometry(), closed=buildBareGeometry();
  // Coincident A and B on this source fixture make it observable if the
  // renderer keeps projecting the route endpoint instead of the painted mesh.
  const open={...exploded,portraitTargets:{...exploded.portraitTargets,B:exploded.portraitTargets.A}};
  renderer.setGeometry(open,{sceneKey:'unified'});
  const first=paint(10);
  assert.deepEqual(first.portraitPoints.A,first.portraitPoints.B);
  renderer.scrubAssembly(.5,open,closed);
  const half=paint(30);
  assert.deepEqual(Object.keys(half.portraitPoints).sort(),['A','B','C','weave']);
  assert.ok(half.portraitPoints.A.slice(0,2).every(Number.isFinite));
  assert.notDeepEqual(half.portraitPoints.A,half.portraitPoints.B);
  renderer.orbit(.35,.11);
  const turned=paint(60);
  assert.equal(turned.assemblyProgress,.5);
  assert.notDeepEqual(turned.portraitPoints.A,half.portraitPoints.A);
  renderer.scrubAssembly(1);
  const end=paint(90);
  assert.equal(end.sceneKey,'unified');
  assert.notDeepEqual(end.portraitPoints.A,end.portraitPoints.B);
  renderer.scrubAssembly(0);
  const returned=paint(120);
  assert.deepEqual(returned.portraitPoints.A,returned.portraitPoints.B);
  renderer.setGeometry({positions:[],colors:[],indices:[],paths:[]},{sceneKey:'other',motion:false});
  assert.equal(paint(140).portraitPoints,null);
});

test('a cached endpoint without portrait markings remains viewable as a static mesh', t=>{
  const {renderer,paint}=viewer(t);
  const old={...buildUnifiedGeometry(),portraitSites:undefined};
  const closed=buildBareGeometry();
  renderer.setGeometry(old,{sceneKey:'unified'});
  paint(10);
  assert.equal(renderer.scrubAssembly(.5,old,closed),false);
  renderer.setGeometry(closed,{sceneKey:'unified/bare'});
  assert.equal(renderer.assembling,false);
  assert.equal(paint(35).assemblyProgress,1);
});


test('orbiting a held fold fits the bare silhouette at the actual angle and preserves deliberate pan and zoom',t=>{
  const {renderer,paint,canvas}=viewer(t), open=buildUnifiedGeometry(), bare=buildBareGeometry();
  const corners={};
  for(let i=0;i<bare.positions.length;i+=3*97)corners['mesh'+i]=bare.positions.subarray(i,i+3);
  const closed={...bare,portraitTargets:{...bare.portraitTargets,...corners}};
  renderer.setGeometry(open,{sceneKey:'unified'}); paint(10);
  renderer.scrubAssembly(.5,open,closed);
  const half=paint(30);
  // At this wide-canvas angle the old cached front-view fit clipped the tips.
  renderer.orbit(-1.28-half.yaw,.75-half.pitch);
  paint(45);
  renderer.scrubAssembly(1);
  const end=paint(60);
  assert.ok(Object.values(end.portraitPoints).every(p=>p[2]),'entire rotated silhouette fits at natural zoom');
  assert.ok(Math.abs(end.zoom-1)<1e-8);

  const pointer=(type,values)=>canvas.dispatchEvent(Object.assign(new Event(type),{
    pointerId:1,button:2,clientX:80,clientY:100,...values
  }));
  pointer('pointerdown'); pointer('pointermove',{clientX:112,clientY:94}); pointer('pointerup');
  renderer.zoomBy(1.2);
  const panned=paint(80);
  assert.notDeepEqual(end.portraitPoints.B,panned.portraitPoints.B);
  renderer.scrubAssembly(.37); paint(100);
  renderer.scrubAssembly(1); const again=paint(120);
  assert.ok(Math.abs(again.zoom-1.2)<1e-8);
  assert.ok(Math.abs(again.portraitPoints.B[0]-panned.portraitPoints.B[0])<1e-6);
  assert.ok(Math.abs(again.portraitPoints.B[1]-panned.portraitPoints.B[1])<1e-6);
});

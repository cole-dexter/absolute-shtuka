import test from 'node:test';
import assert from 'node:assert/strict';
import {createSceneDissolve} from '../docs/scene-dissolve.js';

function scene(animated=true,onFinish) {
  const images=[], log=[];
  const canvas={
    width:2400, height:1200, offsetWidth:800, offsetHeight:400, offsetTop:40, offsetLeft:0,
    insertAdjacentElement(_, image) { images.push(image); },
    ownerDocument:{defaultView:{performance:{now:()=>0}},createElement() {
      const ctx={globalAlpha:1, drawImage(source) { log.push([source,this.globalAlpha]); }};
      const image={style:{}, getContext:()=>ctx, setAttribute(){}, remove(){ this.removed=true; }};
      if(animated)image.animate=()=>{
        image.animation={cancel(){ this.cancelled=true; }};
        return image.animation;
      };
      return image;
    }}
  };
  return {canvas,images,log,dissolve:createSceneDissolve(canvas,onFinish)};
}

test('scene handoffs capture a freshly drawn buffer and retain the visible blend on a second cut', () => {
  let ended=0;
  const {canvas,images,log,dissolve}=scene(true,()=>ended++);
  canvas.ownerDocument.defaultView.getComputedStyle=()=>({opacity:'.4'});
  const paint=()=>log.push('paint');
  dissolve.capture(canvas,paint);
  const first=images[0];
  assert.equal(dissolve.active,true);
  assert.deepEqual(log,['paint',[canvas,1]]);
  assert.equal(first.width,1280);
  assert.equal(first.style.top,'40px');
  assert.equal(first.animation,undefined,'do not start fading before the destination renders');
  dissolve.reveal();
  const staleFinish=first.animation.onfinish;
  dissolve.capture(canvas,paint);
  const second=images[1];
  assert.deepEqual(log.slice(-3),['paint',[canvas,1],[first,.4]]);
  assert.ok(first.removed && first.animation.cancelled);
  staleFinish();
  assert.ok(!second.removed);
  assert.equal(ended,1,'replacing the captured layer ends its handoff once');
  canvas.offsetHeight=600;
  dissolve.align();
  assert.equal(second.style.height,'600px');
  dissolve.reveal();
  second.animation.onfinish();
  assert.ok(second.removed);
  assert.equal(second.width,1);
  assert.equal(ended,2);
  assert.equal(dissolve.active,false);
});

test('the frame-driven dissolve can be interrupted without native element animations', () => {
  let callback, cancelled=0;
  const {canvas,images,dissolve}=scene(false);
  const host=canvas.ownerDocument.defaultView;
  host.requestAnimationFrame=fn=>{callback=fn;return 12;};
  host.cancelAnimationFrame=()=>{cancelled++;};
  dissolve.capture(canvas,()=>{});
  dissolve.reveal();
  assert.equal(typeof callback,'function');
  callback(100);
  assert.ok(Number(images[0].style.opacity)<1);
  dissolve.finish();
  assert.ok(images[0].removed);
  assert.equal(cancelled,1);
  callback(500);
  assert.equal(cancelled,1);
});

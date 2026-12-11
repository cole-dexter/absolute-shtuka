import test from 'node:test';
import assert from 'node:assert/strict';
import {createRenderer} from '../docs/renderer.js';

test('a station frames its full extent on desktop, on resize and on re-entry from an orbit', t => {
  const rect = {width: 860, height: 480};
  let resize, paint, view;
  const context = {setTransform() {}, fillRect() {}, createRadialGradient: () => ({addColorStop() {}})};
  const canvas = Object.assign(new EventTarget(), {
    style: {}, dataset: {}, getBoundingClientRect: () => rect,
    getContext: type => type === '2d' ? context : null
  });
  const mocks = {
    window: {matchMedia: () => ({matches: true})},
    document: new EventTarget(),
    requestAnimationFrame: callback => { paint=callback; return 1; },
    cancelAnimationFrame() {},
    ResizeObserver: class { constructor(callback) { resize=callback; } observe() {} disconnect() {} }
  };
  for (const [name, value] of Object.entries(mocks)) {
    const saved = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, {value, configurable:true});
    t.after(() => {
      if (saved) Object.defineProperty(globalThis, name, saved);
      else delete globalThis[name];
    });
  }
  const renderer = createRenderer(canvas, {onView: state => { view=state; }});
  // Pin 0 lies on the rim. Pin 1 marks the actual center of this test component.
  const component = {center:[4,0,0], radius:1};
  const points = [[3,0,0], component.center, [5,0,0], [4,1,0], [4,-1,0]];
  renderer.setGeometry({
    positions:new Float32Array([...points.flat(),-6,1,0]), indices:[], paths:[],
    anchors:points, stationBounds:[component]
  });
  const checkFraming = () => {
    assert.equal(view.focused, 0);
    assert.equal(view.yaw, .16);
    assert.equal(view.pitch, .16);
    assert.ok(view.anchors.every(([, , visible]) => visible));
    const [cx,cy] = view.anchors[1];
    assert.ok(Math.abs(cx - rect.width/2) < 1e-6 && Math.abs(cy - rect.height/2) < 1e-6);
    const width = view.anchors[2][0] - view.anchors[0][0];
    assert.ok(width > .6 * Math.min(rect.width,rect.height));
    assert.ok(width < .75 * Math.min(rect.width,rect.height));
  };
  renderer.guideTo({site:0});
  paint(16);
  checkFraming();
  Object.assign(rect,{width:275,height:380});
  resize();
  paint(32);
  checkFraming();
  renderer.orbit(1,.3);
  paint(48);
  assert.notEqual(view.yaw,.16);
  renderer.focus(0);
  paint(64);
  checkFraming();
  renderer.reset();
  paint(80);
  assert.equal(view.focused,-1);
  assert.ok(Math.abs(view.zoom-1)<1e-6);
  const bare={positions:new Float32Array([-2,0,0,2,0,0]), indices:[], paths:[], anchors:[],
    defaultView:{yaw:-.08,pitch:.05}};
  renderer.setGeometry(bare);
  renderer.reset();
  paint(96);
  assert.equal(view.yaw,-.08);
  assert.equal(view.pitch,.05);
  renderer.setView('front');
  paint(112);
  assert.equal(view.yaw,0);
  renderer.setView('perspective');
  paint(128);
  assert.equal(view.yaw,-.08);
  assert.equal(view.pitch,.05);
  renderer.setGeometry(bare,{sceneKey:'bare'});
  renderer.orbit(.5,.15);
  paint(144);
  const previousYaw=view.yaw;
  renderer.setGeometry(bare,{sceneKey:'bare'});
  paint(160);
  assert.equal(view.yaw,previousYaw,'updates in one scene retain the camera');
  renderer.setGeometry(bare,{sceneKey:'same-world',keepCamera:true});
  paint(176);
  assert.equal(view.yaw,previousYaw,'related readings can explicitly share a frame');
  renderer.setGeometry(bare,{sceneKey:'different-world'});
  paint(192);
  assert.equal(view.yaw,-.08,'a distinct scene starts at its own home pose');
  assert.equal(view.pitch,.05);
  assert.ok(Math.abs(view.zoom-1)<1e-6);
  renderer.dispose();
});

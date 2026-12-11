import assert from 'node:assert/strict';
import test from 'node:test';
import {createAssemblyControls,createAssemblyTrace} from '../docs/assembly-controls.js';

class Control extends EventTarget {
  constructor(document) {
    super();
    this.ownerDocument = document;
    this.value = '0';
    this.dataset = {};
    this.attributes = new Map();
  }
  setAttribute(key, value) { this.attributes.set(key, value); }
  getAttribute(key) { return this.attributes.get(key) ?? null; }
}

function harness(t) {
  const document = new EventTarget();
  const position = new Control(document), readout = new Control(document), play = new Control(document);
  const elements = {'assembly-position':position, 'assembly-percent':readout, 'assembly-play':play};
  document.getElementById = id => elements[id];
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', {configurable:true, value:document});
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'document', previous);
    else delete globalThis.document;
  });
  let pending = false;
  const calls = [];
  const commits = [];
  const control = createAssemblyControls({
    onSeek:position => calls.push(['seek', position]),
    onPause:() => calls.push(['pause']),
    onPlay:goal => calls.push(['play', goal]),
    onCommit:() => commits.push(control.percent),
    isPending:() => pending
  });
  function input(value, type = 'input') {
    position.value = String(value);
    position.dispatchEvent(new Event(type));
  }
  const pointer = (type, id) => Object.assign(new Event(type), {pointerId:id, button:0});
  return {calls, commits, position, readout, play, document, pointer, input,
    update:control.update, setPending:value => { pending = value; }};
}

test('shareable positions commit on release, pause and arrival without tracking every frame', t => {
  const {commits, position, play, document, pointer, input, update} = harness(t);
  update({assemblyProgress:0.5, assemblyPlaying:false});
  position.dispatchEvent(pointer('pointerdown', 2));
  input(45);
  input(35.4);
  input(30);
  document.dispatchEvent(pointer('pointerup', 1));
  assert.deepEqual(commits, []);
  document.dispatchEvent(pointer('pointerup', 2));
  input(30, 'change');
  assert.deepEqual(commits, [30]);
  play.dispatchEvent(new Event('click'));
  update({assemblyProgress:0.24, assemblyGoal:0, assemblyPlaying:true});
  update({assemblyProgress:0.17631, assemblyGoal:0, assemblyPlaying:true});
  assert.deepEqual(commits, [30]);
  play.dispatchEvent(new Event('click'));
  update({assemblyProgress:0.17631, assemblyGoal:0, assemblyPlaying:false});
  assert.deepEqual(commits, [30, 17.6]);
  play.dispatchEvent(new Event('click'));
  update({assemblyProgress:0, assemblyGoal:1, assemblyPlaying:false});
  update({assemblyProgress:0, assemblyGoal:1, assemblyPlaying:false});
  input(65.1, 'change');
  assert.deepEqual(commits, [30, 17.6, 0, 65.1]);
});

test('automatic assembly updates the range and supports pausing and resuming the current direction', t => {
  const {update, play, position, readout, calls} = harness(t);
  update({assemblyProgress:0.573, assemblyGoal:0, assemblyPlaying:true});
  assert.equal(readout.value, '57.3%');
  assert.equal(position.getAttribute('aria-valuetext'), '57.3% assembled');
  assert.equal(play.getAttribute('aria-label'), 'Pause assembly');
  play.dispatchEvent(new Event('click'));
  assert.deepEqual(calls, [['pause']]);
  assert.equal(play.getAttribute('aria-label'), 'Play toward exploded view');
  play.dispatchEvent(new Event('click'));
  assert.deepEqual(calls.at(-1), ['play', 0]);
});

test('a pressed thumb holds the real frame and late paints never overwrite the visitor’s scrub', t => {
  const {document, update, position, readout, play, pointer, input, setPending, calls} = harness(t);
  update({assemblyProgress:0.42, assemblyGoal:1, assemblyPlaying:true});
  position.dispatchEvent(pointer('pointerdown', 3));
  assert.deepEqual(calls, [['pause']]);
  document.dispatchEvent(pointer('pointerup', 12));
  input(50.7);
  update({assemblyProgress:0.422, assemblyGoal:1, assemblyPlaying:true});
  assert.equal(readout.value, '50.7%');
  document.dispatchEvent(pointer('pointerup', 3));
  setPending(true);
  update({assemblyProgress:0.42, assemblyGoal:1, assemblyPlaying:true});
  assert.equal(position.value, '50.7');
  input(50.7, 'change');
  assert.deepEqual(calls, [['pause'], ['seek', 0.507]]);
  setPending(false);
  update({assemblyProgress:0.507, assemblyGoal:1, assemblyPlaying:false});
  assert.equal(play.textContent, 'Play');
  assert.equal(position.value, '50.7');
});

test('keyboard and assistive changes scrub without a pointer and expose exact endpoint names', t => {
  const {update, position, play, input, calls} = harness(t);
  input(100, 'change');
  assert.equal(position.getAttribute('aria-valuetext'), '100%, bare form');
  play.dispatchEvent(new Event('click'));
  assert.deepEqual(calls.at(-1), ['play', 0]);
  position.dispatchEvent(Object.assign(new Event('keydown'), {key:'End'}));
  assert.deepEqual(calls.at(-1), ['pause']);
  update({assemblyProgress:0.77342, assemblyGoal:0, assemblyPlaying:true});
  assert.equal(position.value, '77.3');
  input(0);
  assert.deepEqual(calls.at(-1), ['seek', 0]);
  assert.equal(position.getAttribute('aria-valuetext'), '0%, exploded view');
  play.dispatchEvent(new Event('click'));
  assert.deepEqual(calls.at(-1), ['play', 1]);
});

test('Trace follows the selected material address across held frames and hides offscreen', () => {
  const select = Object.assign(new EventTarget(), {value:'',selectedOptions:[]});
  const reading = {textContent:'The examples withdraw.'};
  const pin = {hidden:true,style:{},firstElementChild:{},classList:{toggle(){}}};
  const trace = createAssemblyTrace(select,reading,pin,{offsetLeft:3,offsetTop:40});
  const frame = (x,y,visible) => ({width:400,portraitPoints:{B:[x,y,visible]}});
  trace.update(frame(70,90,true));
  assert.equal(pin.hidden,true);
  select.value='B';
  select.selectedOptions=[{textContent:'Place B'}];
  select.dispatchEvent(new Event('change'));
  assert.equal(pin.hidden,false);
  assert.equal(pin.firstElementChild.textContent,'Place B');
  assert.equal(pin.style.transform,'translate(73px,130px)');
  assert.match(reading.textContent,/opening B/);
  trace.update(frame(122,86,true));
  assert.equal(pin.style.transform,'translate(125px,126px)');
  trace.update(frame(525,93,false));
  assert.equal(pin.hidden,true);
  trace.update(frame(70,90,true));
  assert.equal(pin.hidden,false);
  trace.clear();
  assert.equal(pin.hidden,true);
  assert.equal(select.value,'');
  assert.equal(reading.textContent,'The examples withdraw.');
});

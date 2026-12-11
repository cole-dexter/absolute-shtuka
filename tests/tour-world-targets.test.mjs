import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildBaseGeometry} from '../docs/base-geometry.js';
import {buildGeometry,buildWovenPortrait} from '../docs/geometry.js';
import {buildPendulumGeometry} from '../docs/pendulum.js';
import {buildPrimeGeometry} from '../docs/prime-geometry.js';
import {arithmeticModel, modes, triples} from '../docs/models.js';
import {withPrimeLabels} from '../docs/prime-view.js';
import {annotationFor} from '../docs/tour-callouts.js';

const midpoint = (a,b) => a.map((v,i)=>(v+b[i])/2);
const near = (a,b) => a.every((v,i)=>Math.abs(v-b[i])<1e-10);
const hits = (paths,target) => paths.some(path=>path.points.some(p=>near(p,target)));

test('shell tour follows the selected copper wire from an actual strand to its own marked address',()=>{
  for(const contact of [0,2]) {
    const {paths,anchors,tourTargets:t}=buildBaseGeometry({scene:'analogy',shellPart:'contact',contact});
    const wire=paths.filter(p=>p.radius===.022 && p.points.length===2)[contact];
    assert.deepEqual(t.shellWeave,wire.points[0]);
    assert.ok(hits(paths.filter(p=>p.role==='weave'),t.shellWeave));
    assert.ok(near(t.shellThread,midpoint(...wire.points)));
    assert.deepEqual(t.shellRing,wire.points[1]);
    assert.deepEqual(t.shellRing,anchors[contact]);
    assert.ok(hits(paths.filter(p=>p.radius===.026),t.shellGrid));
  }
});

test('prime targets follow the drawn collar, middle depth hoop and character sign regardless of array order',()=>{
  const places=[{p:7,depth:0,chi:-1},{p:5,depth:3,chi:1}];
  const scene=buildPrimeGeometry({places,lens:'vojta'});
  assert.ok(hits(scene.paths.filter(p=>p.radius===.028),scene.tourTargets.prime5Collar));
  assert.ok(hits([scene.paths.filter(p=>p.radius===.013)[1]],scene.tourTargets.prime5Depth));
  assert.equal(scene.tourTargets.prime7Collar,undefined);
  const sign=buildPrimeGeometry({places,lens:'grh'});
  const segment=sign.paths.find(p=>p.radius===.021);
  assert.deepEqual(sign.tourTargets.prime7Sign,midpoint(...segment.points));
  assert.equal(sign.tourTargets.prime5Depth,undefined);
});

test('changing chart, swing phase or visual twist updates labels on their own geometry',()=>{
  const family=chart=>buildBaseGeometry({scene:'family',chart,lambda:.125});
  const sphere=family('sphere'), plane=family('plane');
  assert.notDeepEqual(sphere.tourTargets.parameter,plane.tourTargets.parameter);
  assert.deepEqual(plane.tourTargets.chartInfinity,plane.anchors[2]);
  assert.deepEqual(sphere.tourTargets.fiber,sphere.anchors[3]);
  const pole=buildBaseGeometry({scene:'legs'});
  assert.ok(hits(pole.paths.filter(p=>p.radius===.019),pole.tourTargets.legInfinity));
  const swings=[0,45].map(phase=>buildPendulumGeometry({lambda:.5,phase}));
  for(const g of swings) assert.deepEqual([g.tourTargets.bob,g.tourTargets.ovalPoint],g.anchors);
  assert.notDeepEqual(swings[0].tourTargets.ovalPoint,swings[1].tourTargets.ovalPoint);
  const a=buildWovenPortrait({twist:0}), b=buildWovenPortrait({twist:1});
  assert.ok(hits(a.paths.filter(p=>p.role==='proposed-comparison'),a.tourTargets.comparisonTrace));
  assert.ok(hits(b.paths.filter(p=>p.role==='weave'),b.tourTargets.weave));
  assert.notDeepEqual(a.tourTargets.weave,b.tourTargets.weave);
});

test('arithmetic anchors and arrows follow the overlay primes as contacts move or disappear',()=>{
  const overlay = withPrimeLabels(modes.absolute);
  for (const i of triples.keys()) {
    const {contacts, orders, jOrders} = arithmeticModel(i);
    for (const values of [orders, jOrders.map(v=>Math.max(0,-v))]) {
      const scene = buildGeometry({contacts, orders:values});
      const inOverlayOrder = overlay.labels.map(label=>{
        const index = contacts.findIndex(place=>place.p===Number(label));
        return values[index] ?? 0;
      });
      const reference = buildGeometry({orders:inOverlayOrder});
      assert.equal(scene.anchors.length, contacts.length);
      for (const [index, {p}] of contacts.entries()) {
        const slot = overlay.labels.indexOf(String(p));
        assert.deepEqual(scene.anchors[index], reference.anchors[slot]);
        const tip = scene.tourTargets['prime'+p];
        assert.deepEqual(tip, reference.tourTargets['site'+slot]);
        if (values[index]) assert.ok(hits(scene.paths,tip));
        else assert.equal(tip, undefined);
      }
      if (i===0) {
        const phase = values===orders ? 'start' : 'pole';
        const target = annotationFor('contacts',phase).target;
        assert.deepEqual(scene.tourTargets[target], reference.tourTargets.site2);
      }
    }
  }
});

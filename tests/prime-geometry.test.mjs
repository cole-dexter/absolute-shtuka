import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildPrimeGeometry} from '../docs/prime-geometry.js';

const example = [
  {p:2,depth:7,chi:0},{p:3,depth:1,chi:-1},{p:5,depth:3,chi:1},{p:7,depth:0,chi:-1}
];
const marks = (scene, radius) => scene.paths.filter(p=>p.radius===radius);

test('prime reading scenes are finite meshes with the same ordered, independently pickable docks',()=>{
  const scenes=['abc','vojta','grh'].map(lens=>buildPrimeGeometry({places:example,lens}));
  for(const g of scenes){
    assert.ok(g.positions.length>1000);
    assert.equal(g.normals.length,g.positions.length);
    assert.equal(g.colors.length,g.positions.length);
    assert.ok(g.colors.every(v=>Number.isFinite(v)&&v>=0&&v<=1));
    assert.ok(g.positions.every(Number.isFinite));
    assert.ok(g.normals.every(Number.isFinite));
    assert.ok(g.indices.every(i=>i<g.positions.length/3));
    assert.deepEqual(g.anchors,scenes[0].anchors);
    assert.equal(new Set(g.anchors.map(v=>v.join(','))).size,4);
    assert.ok(g.paths.every(p=>p.points.length>=2 && p.radius>0));
  }
  const withoutAux=buildPrimeGeometry({places:example.slice(0,-1)});
  assert.deepEqual(withoutAux.anchors,scenes[0].anchors.slice(0,-1));
  // The 1+8=9 preset drops the contact at 5; 7 keeps its own dock.
  const fewerContacts=buildPrimeGeometry({places:example.filter(place=>place.p!==5)});
  assert.deepEqual(fewerContacts.anchors,[scenes[0].anchors[0],scenes[0].anchors[1],scenes[0].anchors[3]]);
});

test('support and truncated counting mark each contact once; only the depth rings track multiplicity',()=>{
  const abc=buildPrimeGeometry({places:example,lens:'abc'});
  const vojta=buildPrimeGeometry({places:example,lens:'vojta'});
  assert.equal(marks(abc,.028).length,3);
  assert.equal(marks(vojta,.028).length,3);
  assert.equal(marks(abc,.013).length,0);
  assert.equal(marks(vojta,.013).length,11);
  const changed=example.map(place=>({...place,depth:place.depth?2:0}));
  assert.deepEqual(buildPrimeGeometry({places:changed,lens:'abc'}).positions,abc.positions);
  assert.equal(marks(buildPrimeGeometry({places:changed,lens:'vojta'}),.013).length,6);
});

test('Euler branches carry character signs at good places, even away from boundary, and omit conductor prime 2',()=>{
  for(const place of example){
    const g=buildPrimeGeometry({places:[place],lens:'grh'});
    assert.equal(marks(g,.016).length,Math.abs(place.chi));
    assert.equal(marks(g,.021).length,place.chi>0?2:Math.abs(place.chi));
    assert.equal(marks(g,.028).length,0);
    assert.deepEqual(g.positions,buildPrimeGeometry({places:[{...place,depth:99}],lens:'grh'}).positions);
  }
  assert.throws(()=>buildPrimeGeometry({places:example,lens:'unrecognized'}),RangeError);
});

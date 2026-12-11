import {withPrimeLabels} from '../docs/prime-view.js';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {principleModel} from '../docs/principles.js';
import {modes, triples} from '../docs/models.js';

const close = (a,b)=>assert.ok(Math.abs(a-b)<1e-12, a+' ≠ '+b);

test('the default triple resolves the three boundary contacts with their true signed valuations',()=>{
  const sample = principleModel();
  assert.deepEqual(sample.places.map(({p,boundary,depth,local,vx,vOneMinusX})=>
    [p,boundary,depth,local,vx,vOneMinusX]), [
    [2,'∞',7,'1/x',-7,-7], [3,'0',1,'x',1,0], [5,'1',3,'1 − x',0,3]
  ]);
  assert.equal(sample.height,128);
  assert.equal(sample.radical,30);
  assert.deepEqual(sample.places.map(({chi,eulerFactor})=>[chi,eulerFactor]),[
    [0,'1'],[-1,'9/10'],[1,'25/24']
  ]);
  assert.equal(sample.supportEulerProduct,'15/16');
  assert.equal(sample.eulerProduct,'15/16');
});

test('truncated and untruncated counts have the correct independent global values',()=>{
  for (const [i,[a,b,c]] of triples.entries()) {
    const sample = principleModel(i);
    assert.equal(sample.radical,[30,6,30][i]);
    close(sample.truncatedCount, Math.log(sample.radical));
    close(sample.fullCount,Math.log(a*b*c));
    close(sample.logHeight,Math.log(c));
    assert.equal(sample.realHeightTerm,0);
    const finiteHeight = sample.places.reduce((sum,place)=>
      sum + Math.max(0,-place.vx)*Math.log(place.p),0);
    close(finiteHeight + sample.realHeightTerm, sample.logHeight);
    for (const place of sample.places) {
      assert.ok(place.depth > 0);
      close(place.count,Math.log(place.p));
      close(place.fullCount,place.depth*Math.log(place.p));
      assert.equal(place.radicalFactor,place.p);
    }
  }
});

test('a prime outside all three boundaries still has a Dirichlet Euler factor',()=>{
  for (const i of triples.keys()) {
    const basic = principleModel(i), extended = principleModel(i,true);
    assert.deepEqual(extended.places.filter(({p})=>p!==7),basic.places);
    assert.deepEqual(extended.places.find(({p})=>p===7),{
      p:7, boundary:null, depth:0, local:null, vx:0, vOneMinusX:0, chi:-1,
      radicalFactor:1, count:0, fullCount:0, eulerFactor:'49/50'
    });
    assert.equal(extended.supportEulerProduct,basic.eulerProduct);
    assert.equal(extended.eulerProduct,['147/160','441/500','147/160'][i]);
    for (const key of ['radical','logHeight','truncatedCount','fullCount']) {
      assert.equal(extended[key],basic[key]);
    }
  }
});

test('unsupported preset indexes are rejected',()=>{
  for (const i of [-1,3,0.5,'0',NaN]) assert.throws(()=>principleModel(i),RangeError);
});


test('switching on the example labels keeps the drawing and assigns 0, 1, infinity in order', () => {
  const model = withPrimeLabels(modes.absolute);
  assert.deepEqual(model.labels, ['3','5','2']);
  assert.deepEqual(model.names, ['Boundary 0 · depth 1','Boundary 1 · depth 3','Boundary ∞ · depth 7']);
  assert.deepEqual(model.orders, modes.absolute.orders);
  assert.deepEqual(modes.absolute.labels, ['A','B','C']);
  for (const detail of model.details) {
    assert.match(detail,/arithmetic overlay/);
    assert.ok(modes.absolute.details.every(concept=>!detail.includes(concept)));
  }
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {atlasPrimes} from '../docs/atlas-data.js';
import {slotOrder} from '../docs/contact-atlas.js';
import {transferRoute,transferHash,transferReading,transferModel} from '../docs/transfer.js';
import {buildTransferGeometry} from '../docs/transfer-geometry.js';

test('an atlas link keeps the exact prime even beyond the safe integer range',()=>{
  for(const {p} of atlasPrimes) for(let slot=0;slot<5;slot++){
    const state=transferRoute('atlas','prime='+p+'&slot='+slot);
    assert.equal(state.prime,p);
    assert.equal(state.slot,slot);
    assert.deepEqual(transferRoute('atlas',transferHash(state).split('?')[1]),state);
  }
  for(const invalid of ['slot=5&prime=2','prime=181.0&slot=-1','prime=-251&slot=2x']){
    assert.equal(transferHash(transferRoute('atlas',invalid)),'#transfer/atlas');
  }
});

test('each verified contact has one bead and exactly its weighted number of incoming strands',()=>{
  const totals=[144,97,49,49,48];
  for(let j=0;j<totals.length;j++){
    const state=transferRoute('atlas','slot='+j+'&prime='+atlasPrimes[j].p);
    const reading=transferReading(state);
    assert.deepEqual(reading.groups.map(g=>g.length),[14,20,14]);
    assert.equal(reading.total,totals[j]);
    assert.deepEqual(transferModel(state).labels,['0','1','∞']);
    const mesh=buildTransferGeometry(reading);
    assert.equal(mesh.beads.length,48);
    assert.equal(mesh.strands.length,totals[j]);
    assert.equal(mesh.anchors.length,3);
    assert.equal(mesh.stationBounds.length,3);
    for(const v of [mesh.positions,mesh.normals,mesh.colors]) assert.ok(v.every(Number.isFinite));
    assert.ok(mesh.indices.every(i=>i<mesh.positions.length/3));
    for(const {p,label} of atlasPrimes){
      const expected=p==='181'?[3,3,2,2,1]:[3,2,1,1,1];
      const {tip}=mesh.beads.find(b=>b.p===p);
      const strands=mesh.strands.filter(s=>s.p===p);
      assert.equal(strands.length,expected[j]);
      const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
      assert.ok(strands.every(s=>distance(s.tip,tip)<1e-8));
      const {center,radius}=mesh.stationBounds['01∞'.indexOf(label)];
      assert.ok(distance(center,tip)<radius);
    }
  }
});

test('the Euler reading can vanish with five cubic slots remaining',()=>{
  const depth=5;
  assert.equal((3*depth)%5,0);
  assert.deepEqual(Array.from({length:11},(_,j)=>slotOrder(depth,j)),[3,3,3,3,3,2,2,2,2,2,1]);
});

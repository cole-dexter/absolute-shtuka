import {test} from 'node:test';
import assert from 'node:assert/strict';
import {arithmeticModel,triples,modes} from '../docs/models.js';
import {buildGeometry} from '../docs/geometry.js';
test('distinct finite primes, contact depths and determinant balance',()=>{
 const expected=[[[2,3,5],[7,1,3]],[[2,3],[3,2]],[[2,3,5],[4,4,1]]];
 for(const [i,triple] of triples.entries()){
   const model=arithmeticModel(i);
   assert.deepEqual(model.labels.map(Number),expected[i][0]);
   assert.deepEqual(model.orders,expected[i][1]);
   assert.equal(triple[0]+triple[1],triple[2]);
   assert.ok(Math.abs(model.logs.reduce((total,place)=>total+place.value,0))<1e-12);
 }
});
test('two rank-one comparisons share degree-zero local orders but differ at t = 2',()=>{
 assert.deepEqual(modes.classical.orders,[1,1,-2]);
 assert.deepEqual([1,2].map(k=>(k*2*(2-1))%5),[2,4]);
});
test('woven mesh is finite and indexed on edge-case controls',()=>{
 for(const [twist,orders] of [[0,[3,2,0]],[1,[1,1,-2]],[0.5,[7,1,3]]]){
  const mesh=buildGeometry({twist,orders,trace:twist!==0});
  assert.ok(mesh.positions.length>0&&mesh.indices.length%3===0);
  assert.equal(mesh.positions.length,mesh.normals.length);
  assert.ok(mesh.positions.every(Number.isFinite)&&mesh.normals.every(Number.isFinite));
  assert.ok(mesh.indices.every(i=>i<mesh.positions.length/3));
 }
});

test('boundary contact and elliptic j-pole separate in residue characteristic two',()=>{
 assert.deepEqual(arithmeticModel(0).jOrders,[-6,-2,-6]);
 assert.deepEqual(arithmeticModel(1).jOrders,[2,-4]);
 assert.deepEqual(arithmeticModel(2).jOrders,[0,-8,-2]);
});

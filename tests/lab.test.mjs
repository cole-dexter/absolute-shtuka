import test from 'node:test';
import assert from 'node:assert/strict';
import {contacts,ranks,points,ratios,slice,coefficients,orders,reading} from '../docs/lab-data.js';

test('the atlas agrees with the orbit certificates',()=>{
  assert.deepEqual(ranks.map(a=>a[0]).reduce((a,b)=>a+b),359);
  assert.equal(ranks.reduce((a,b)=>a+b[1],0),7);
  assert.equal(contacts.length,ranks[20][0]);
  assert.deepEqual(contacts.filter(c=>c.depth>1).map(c=>c.p),['181']);
  assert.match(reading(4,21)[0],/At least 84.0%/);
});

test('tensor diagonals give points on the cubic and shift connects consecutive entries',()=>{
  points.forEach(([x,y,z],i)=>{
    assert.equal(y*y*z,x**3n+576n*z**3n);
    assert.deepEqual([0,1,2].map(k=>slice(k)[i][i]),[x,y,z]);
    assert.equal(slice(3)[i].indexOf(1n),i===4?-1:i+1);
  });
});

test('both ordered invariants survive changes of chart and individual lifts',()=>{
  const changed=points.map(([x,y,z],i)=>[y,z+x,x].map(a=>a*BigInt(2*i-5)));
  assert.deepEqual(ratios(changed),ratios(points));
  assert.notDeepEqual(ratios([...points.slice(0,3),points[4],points[3]]),ratios(points));
});

test('first visible degree is the 5-part of the depth',()=>{
  for(let m=1;m<=25;m++){
    const a=coefficients(5,m);
    assert.equal(a.findIndex((x,j)=>j&&x),m===25?25:m%5?1:5);
  }
  assert.deepEqual(coefficients(5,15).filter(Boolean),[1,3,3,1]);
});

test('integral and residue precision in the fifth-root example',()=>{
  assert.deepEqual(orders(5,2),[6,10]);
  assert.deepEqual(orders(5,5),[21,25]);
});

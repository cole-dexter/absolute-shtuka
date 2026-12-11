import test from 'node:test';
import assert from 'node:assert/strict';
import {buildBareGeometry} from '../docs/bare-geometry.js';

test('the bare form is one oriented skin with exactly three open circular rims', () => {
  const {positions,indices,paths,tourTargets}=buildBareGeometry();
  const lips=paths.filter(path=>path.radius===.011);
  assert.equal(lips.length,3);
  assert.ok(lips.some(path=>path.points.some(p=>p.every((v,i)=>v===tourTargets.rim[i]))));
  const count=positions.length/3;
  const parent=Array.from({length:count},(_,i)=>i);
  function find(i) {
    while(i!==parent[i]){parent[i]=parent[parent[i]];i=parent[i];}
    return i;
  }
  const edges=new Map(), boundary=new Map();
  function edge(a,b) {
    assert.notEqual(a,b);
    const lo=Math.min(a,b), hi=Math.max(a,b), key=lo*count+hi;
    const record=edges.get(key);
    if(!record){edges.set(key,{lo,hi,first:a,faces:1});return;}
    assert.equal(record.faces,1,'an edge has at most two adjacent triangles');
    assert.notEqual(record.first,a,'neighboring faces wind in opposite directions along a shared edge');
    record.faces++;
  }
  for(let i=0;i<indices.length;i+=3){
    const a=indices[i], b=indices[i+1], c=indices[i+2];
    assert.ok(a<count && b<count && c<count);
    parent[find(a)]=find(b);
    parent[find(b)]=find(c);
    edge(a,b);edge(b,c);edge(c,a);
  }
  for(let i=1;i<count;i++)assert.equal(find(i),find(0),'all vertices belong to the same surface');
  for(const {lo,hi,faces} of edges.values()){
    if(faces===2)continue;
    for(const [from,to] of [[lo,hi],[hi,lo]]){
      if(!boundary.has(from))boundary.set(from,[]);
      boundary.get(from).push(to);
    }
  }
  for(const adjacent of boundary.values())assert.equal(adjacent.length,2,'a rim is a closed loop');
  let rims=0;
  const visited=new Set();
  for(const start of boundary.keys()){
    if(visited.has(start))continue;
    rims++;
    let at=start;
    do{
      visited.add(at);
      at=boundary.get(at).find(next=>!visited.has(next));
    }while(at!==undefined);
  }
  assert.equal(rims,3);
  assert.equal(count-edges.size+indices.length/3,-3,'a genus-one surface minus three disks');
});

test('the exact skin supplies finite shading, attached fallback lines, and no station markers', () => {
  const g=buildBareGeometry();
  assert.equal(g,buildBareGeometry());
  assert.deepEqual(g.anchors,[]);
  assert.equal(g.normals.length,g.positions.length);
  assert.equal(g.colors.length,g.positions.length);
  assert.ok(g.positions.every(Number.isFinite));
  assert.ok(g.colors.every(x=>Number.isFinite(x) && x>=0 && x<=1));
  const points=new Set();
  for(let i=0;i<g.positions.length;i+=3){
    assert.ok(Math.abs(Math.hypot(...g.normals.subarray(i,i+3))-1)<1e-5);
    points.add(g.positions.subarray(i,i+3).join(','));
  }
  assert.ok(g.paths.length>0);
  for(const path of g.paths){
    assert.ok(path.radius>0 && path.points.length>1);
    for(const point of path.points)assert.ok(points.has(point.map(Math.fround).join(',')));
  }
});

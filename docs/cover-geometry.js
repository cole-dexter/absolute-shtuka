import {SceneMesh} from './base-geometry.js?v=cover-1';
import {createUnifiedFiber, drawUnifiedFiber} from './unified-projection.js?v=cover-1';

const gold = [1,.75,.25];
const ivory = [1,.96,.78];
const thread = [.92,.64,.22];
const pathU = .14;

// In the marked unit squares the quotient is (u,v) ↦ (u,3v) mod 1.
// Offset the start so the first gold bead faces the initial camera.
export function coverPoints(turns) {
  const start = -.09;
  const source = [0,1,2].map(i => [pathU,start+(i+turns)/3]);
  return {source,target:[pathU,3*start+turns]};
}

function pathPoint(fiber, u, v) {
  const {point,normal} = fiber.sample(u,v);
  return point.map((value,i)=>value+.023*normal[i]);
}

export function createCoverGeometry(pair) {
  const source = createUnifiedFiber({center:[-1.39,.22,0],scale:1.09,tau:pair.source.ratio});
  const target = createUnifiedFiber({center:[1.39,-.22,0],scale:1.09,tau:pair.target.ratio});
  const mesh = new SceneMesh();
  for (const fiber of [source,target]) {
    drawUnifiedFiber(mesh, fiber, {detailed:true});
    const orbit = Array.from({length:120}, (_,i)=>pathPoint(fiber,pathU,i/120));
    mesh.wire(orbit,thread,.015,true);
  }
  mesh.wire([[-.2,.035,0],[.2,-.035,0]],ivory,.014);
  mesh.wire([[.06,.083,0],[.2,-.035,0],[.028,-.096,0]],ivory,.018);

  // Store the four sphere offsets once. Moving a marked point translates
  // its vertices and fallback rings without re-tessellating either torus.
  const markers = [gold,ivory,ivory,gold].map((color,i)=>{
    const start = mesh.positions.length;
    const firstPath = mesh.paths.length;
    mesh.ball([0,0,0], i===1 || i===2 ? .058 : .083,color);
    return {
      start, offsets:mesh.positions.slice(start),
      rings:mesh.paths.slice(firstPath).map(path=>({path,points:path.points}))
    };
  });
  const scene = mesh.finish();
  scene.movingPositionStart = markers[0].start;
  scene.defaultView = {yaw:0,pitch:.26};
  function place(marker, point) {
    const {start,offsets,rings} = marker;
    for (let i=0;i<offsets.length;i++) scene.positions[start+i]=point[i%3]+offsets[i];
    for (const {path,points} of rings) {
      path.points = points.map(p=>p.map((value,i)=>value+point[i]));
    }
  }
  return turns => {
    const positions = coverPoints(turns);
    const from = positions.source.map(([u,v])=>pathPoint(source,u,v));
    const to = pathPoint(target,...positions.target);
    from.forEach((point,i)=>place(markers[i],point));
    place(markers[3],to);
    scene.tourTargets = {preimage:from[0],image:to};
    return scene;
  };
}

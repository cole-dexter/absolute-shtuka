// The Canvas renderer draws the same material fold using the two endpoint
// models' authored threads. Sampled points are shared by consecutive strokes.
const stationNames=['weave','shell','classical','primes','fiber','quotient','frobenius','pendulum','leads'];
const seamColor=[.22,.48,.43];

function bareVertexLookup(positions) {
  const buckets=new Map(), next=new Int32Array(positions.length/3);
  const hash=(x,y,z)=>Math.imul(Math.round(x*10000),73856093)^
    Math.imul(Math.round(y*10000),19349663)^Math.imul(Math.round(z*10000),83492791);
  for (let v=0;v<next.length;v++) {
    const key=hash(positions[3*v],positions[3*v+1],positions[3*v+2]);
    next[v]=buckets.get(key) ?? -1;
    buckets.set(key,v);
  }
  return point=>{
    // Worker paths arrive as Float32, whereas the direct builder retains
    // doubles. Both correspond to the same authored indexed vertex.
    const x=Math.fround(point[0]), y=Math.fround(point[1]), z=Math.fround(point[2]);
    for (let v=buckets.get(hash(x,y,z)) ?? -1;v>=0;v=next[v]) {
      if (positions[3*v]===x && positions[3*v+1]===y && positions[3*v+2]===z) return v;
    }
    return -1;
  };
}

export function prepareAssemblyWire(exploded,bare,cut,leads,poses,rim,mesh) {
  const runs=[], points=[], coordinates=[], ringNumbers=[];
  const leadByPath=new Map(leads.map(lead=>[lead.path,lead]));
  const vertex=bareVertexLookup(bare.positions);
  const probeStation=stationNames.indexOf('frobenius');
  const firstPanel=exploded.positions.length/3;
  let edgeCount=0;
  function addRun(path,owner,lo,hi,lead,pathIndex) {
    if (hi<=lo) return;
    const pose=poses[owner], first=coordinates.length;
    const stride=Math.max(1,Math.ceil(path.points.length/160));
    const probePath=rim && owner===probeStation ? path : null;
    const collarVertices=rim && owner===stationNames.length+probeStation ? [] : null;
    function addPoint(index) {
      const [x,y,z]=path.points[index];
      points.push(x,y,z);
      coordinates.push(lead ? 0 : pose.locate(x,y,z));
      ringNumbers.push(index);
      if (collarVertices) collarVertices.push(vertex(path.points[index]));
    }
    for (let i=lo;i<hi;i+=stride) addPoint(i);
    addPoint(hi);
    const end=coordinates.length, edge=edgeCount;
    edgeCount+=end-first-1;
    runs.push({first,end,edge,pose,lead,color:path.color,radius:path.radius,probePath,pathIndex,collarVertices});
  }

  let range=0;
  for (const [i,path] of exploded.paths.entries()) {
    while (range+1<exploded.assemblyParts.length && i>=exploded.assemblyParts[range].pathEnd) range++;
    addRun(path,stationNames.indexOf(exploded.assemblyParts[range].id),0,path.points.length-1,leadByPath.get(i),i);
  }

  // When a thread crosses a cut, each piece carries a copy of the shared
  // boundary vertex. The two copies reunite at the same finished position.
  for (const path of bare.paths) {
    let first=0, owner=-1, before=vertex(path.points[0]);
    for (let i=1;i<path.points.length;i++) {
      const after=vertex(path.points[i]);
      const contains=map=>map[before]>=0 && map[after]>=0;
      if (owner<0 || !contains(cut.maps[owner])) {
        if (owner>=0) addRun(path,stationNames.length+owner,first,i-1);
        first=i-1;
        owner=cut.maps.findIndex(contains);
      }
      before=after;
    }
    if (owner>=0) addRun(path,stationNames.length+owner,first,path.points.length-1);
  }

  const rest=Float32Array.from(points), axial=Float32Array.from(coordinates);
  const rings=Uint16Array.from(ringNumbers);
  const positions=new Float32Array(6*edgeCount), colors=new Float32Array(3*edgeCount);
  const coverage=new Float32Array(edgeCount), radii=new Float32Array(edgeCount);
  const moved=new Float32Array(rest.length), support=new Float32Array(axial.length);
  function update(t) {
    for (const {first,end,edge,pose,lead,color,radius,probePath,pathIndex,collarVertices} of runs) {
      for (let i=first;i<end;i++) {
        const k=3*i;
        if (probePath) {
          const width=rim.sampleWire(pathIndex,probePath.points[rings[i]],t,moved,k);
          if (width!=null) { support[i]=width; continue; }
        }
        if (collarVertices) {
          const v=collarVertices[i-first], width=rim.targetWire(v);
          if (width!=null) {
            const j=3*(firstPanel+cut.maps[probeStation][v]);
            for (let a=0;a<3;a++) moved[k+a]=mesh.positions[j+a];
            support[i]=width;
            continue;
          }
        }
        if (lead) {
          const ring=rings[i], j=3*ring;
          const scale=support[i]=lead.scales[ring];
          for (let a=0;a<3;a++) moved[k+a]=lead.moved[j+a]+scale*(rest[k+a]-lead.centers[j+a]);
        } else {
          support[i]=pose.write(rest[k],rest[k+1],rest[k+2],axial[i],moved,k);
        }
      }
      const red=color[0]+pose.dye*(seamColor[0]-color[0]);
      const green=color[1]+pose.dye*(seamColor[1]-color[1]);
      const blue=color[2]+pose.dye*(seamColor[2]-color[2]);
      for (let i=first,e=edge;i+1<end;i++,e++) {
        const visible=(support[i]+support[i+1])*.5;
        coverage[e]=visible;
        radii[e]=visible*radius;
        const k=6*e,j=3*i;
        for (let a=0;a<6;a++) positions[k+a]=moved[j+a];
        colors[3*e]=red; colors[3*e+1]=green; colors[3*e+2]=blue;
      }
    }
  }
  return {positions,colors,coverage,radii,update};
}

// Paths use material vertices from the same live mesh as the shaded view.
export function prepareAssemblyWire(open,bare,mesh,sourcePaths,targetVertex,sourceCount) {
  const runs=[];
  let edges=0;
  function run(path,source,firstVertex,which) {
    const stride=Math.max(1,Math.ceil(path.points.length/160)), samples=[];
    for(let i=0;i<path.points.length-1;i+=stride)samples.push(i);
    samples.push(path.points.length-1);
    runs.push({path,source,which,samples,firstVertex,edge:edges});
    edges+=samples.length-1;
  }
  open.paths.forEach((path,i)=>run(path,true,sourcePaths[i],null));

  // Bare fallback paths are sampled from the authored indexed vertices.
  // Label the root path by its owning side while a sleeve is still open.
  const position=bare.positions, ids=new Map();
  const key=(x,y,z)=>Math.fround(x)+','+Math.fround(y)+','+Math.fround(z);
  for(let k=0;k<position.length;k+=3)ids.set(key(position[k],position[k+1],position[k+2]),k/3);
  for(const [i,p] of bare.paths.entries()){
    const site=bare.portraitSites.find(s=>i>=s.path && i<s.pathEnd);
    run(p,false,p.points.map(point=>sourceCount+targetVertex(ids.get(key(...point)),site?.id)),site?.id);
  }
  const positions=new Float32Array(edges*6),colors=new Float32Array(edges*3);
  const coverage=new Float32Array(edges),radii=new Float32Array(edges);
  function update(phase) {
    for(const {path,source,samples,firstVertex,edge,which} of runs){
      const info=source?firstVertex:null;
      const width=source ? (info.kind==='context'?phase.context:info.kind==='site'?1-phase.threads:1-phase.detail)
        : (which?phase.threads:phase.detail);
      for(let j=0;j<samples.length-1;j++){
        const e=edge+j,k=e*6;
        coverage[e]=width;radii[e]=path.radius*width;
        for(let d=0;d<3;d++){
          colors[3*e+d]=path.color[d];
          for(let h=0;h<2;h++){
            const sample=samples[j+h];
            if(!source){
              positions[k+3*h+d]=mesh.positions[3*firstVertex[sample]+d];
            }else{
              const src=path.points[sample][d];
              positions[k+3*h+d]=info.kind==='context' ? info.center[d]+phase.context*(src-info.center[d])
                : src+phase.form*(info.to[3*sample+d]-src)-phase.inlay*(info.sink?.[3*sample+d]??0);
            }
          }
        }
      }
    }
  }
  return {positions,colors,radii,coverage,update};
}

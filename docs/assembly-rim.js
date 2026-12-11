// Slit a portrait hoop along one seam in its tube. Its angular coordinate
// stays periodic around the corresponding sleeve. The other coordinate opens
// out along the sleeve, continues over the lip, and returns down the inside.
const wrap=(x,n)=>(x%n+n)%n;

function read3(array,id) {
  const i=3*id;
  return [array[i],array[i+1],array[i+2]];
}

// Include every original corner in the finer grid, even when one subdivision
// count does not divide the other. Coordinates interpolate inside each face.
function subdivide(count,intervals) {
  const knots=Array.from({length:count+1},(_,j)=>Math.round(j*intervals/count));
  const coordinates=new Float64Array(intervals+1);
  for(let j=0;j<count;j++)
    for(let i=knots[j];i<knots[j+1];i++)
      coordinates[i]=j+(i-knots[j])/(knots[j+1]-knots[j]);
  coordinates[intervals]=count;
  return {knots,coordinates};
}

function sourceWinding(open,first,sides) {
  const p=open.positions,a=first*3,b=(first+sides)*3,c=(first+1)*3;
  const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
  const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];
  const n=open.normals;
  return (y*w-z*v)*n[a]+(z*u-x*w)*n[a+1]+(x*v-y*u)*n[a+2]>=0?1:-1;
}

export function seedSleeve(open,sourceSite,bare,targetSite,put) {
  if(sourceSite.id!==targetSite.id)throw new RangeError('A sleeve must use its own marked site.');
  const {start,rows,columns,lip}=targetSite;
  const path=open.paths[sourceSite.path], segments=path.points.length-1;
  const sides=(sourceSite.end-sourceSite.first)/segments;
  const angular=subdivide(segments,columns), longitudinal=subdivide(sides,rows);
  const idAt=(r,j)=>r===0 ? bare.indices[start+6*j] : bare.indices[start+6*((r-1)*columns+j)+5];
  const rootVertices=Array.from({length:columns},(_,j)=>idAt(0,j));
  const lipVertices=Array.from({length:columns},(_,j)=>idAt(lip,j));

  // Find the registration whose points travel least. Both angular directions
  // describe the same rim. The tube's minor direction keeps the skin outward.
  let shift=0,direction=1,best=Infinity;
  for(const dir of [-1,1])for(let phase=0;phase<segments;phase++){
    let sum=0;
    for(let j=0;j<segments;j++){
      const source=path.points[wrap(phase+dir*j,segments)];
      const dest=3*lipVertices[angular.knots[j]];
      for(let d=0;d<3;d++)sum+=(source[d]-bare.positions[dest+d])**2;
    }
    if(sum<best){best=sum;shift=phase;direction=dir;}
  }
  const minorDirection=direction*sourceWinding(open,sourceSite.first,sides);
  const origin=sourceSite.first;
  // Orient the slit so the source normals around the visible lip agree as
  // closely as possible with the target's authored outer lip normals.
  let minorPhase=0, alignment=-Infinity;
  for(let phase=0;phase<sides;phase++){
    let score=0;
    const minor=wrap(phase+minorDirection*longitudinal.coordinates[lip],sides);
    const a=Math.floor(minor), f=minor-a;
    for(let j=0;j<segments;j++){
      const major=wrap(shift+direction*j,segments);
      const src=3*(origin+major*sides+a),next=3*(origin+major*sides+(a+1)%sides);
      const dst=3*lipVertices[angular.knots[j]];
      for(let d=0;d<3;d++)score+=((1-f)*open.normals[src+d]+f*open.normals[next+d])*bare.normals[dst+d];
    }
    if(score>alignment){alignment=score;minorPhase=phase;}
  }

  for(let r=0;r<=rows;r++)for(let j=0;j<columns;j++){
    const s=wrap(shift+direction*angular.coordinates[j],segments);
    const v=wrap(minorPhase+minorDirection*longitudinal.coordinates[r],sides);
    const a=Math.floor(s),b=Math.floor(v),u=s-a,w=v-b;
    const nextA=(a+1)%segments,nextB=(b+1)%sides;
    // Interpolate on the authored mesh triangles, including the diagonal of
    // each six-sided tube facet. Color follows the same material as position.
    const aa=3*(origin+a*sides+b);
    const bb=3*(origin+(u>=w?nextA*sides+b:a*sides+nextB));
    const cc=3*(origin+nextA*sides+nextB);
    const wa=1-Math.max(u,w),wb=Math.abs(u-w),wc=Math.min(u,w);
    const sample=array=>[0,1,2].map(d=>wa*array[aa+d]+wb*array[bb+d]+wc*array[cc+d]);
    put(r,j,idAt(r,j),sample(open.positions),sample(open.normals),sample(open.colors));
  }
  return {rootVertices,lipVertices,
    rimPoint(index){
      const sitePhase=wrap(direction*(index-shift),segments);
      const i=Math.floor(sitePhase), fraction=sitePhase-i;
      const j=angular.knots[i]+(angular.knots[i+1]-angular.knots[i])*fraction;
      const column=Math.floor(j), f=j-column;
      const a=read3(bare.positions,lipVertices[column%columns]);
      if(f===0)return a;
      const b=read3(bare.positions,lipVertices[(column+1)%columns]);
      return a.map((x,k)=>x+(b[k]-x)*f);
    }
  };
}

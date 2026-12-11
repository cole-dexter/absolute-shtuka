import {createSceneDissolve} from './scene-dissolve.js?v=callouts-1';
import {assemblyPhases,createAssemblyGeometry} from './assembly-geometry.js?v=cover-1';

// A perspective camera shared by the lit mesh, the canvas fallback and annotation hit tests.
const DOT = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const SUB = (a, b) => a.map((v, i) => v - b[i]);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const mix = (from, to, t) => from + (to - from) * t;
const fov = Math.tan(33 * Math.PI / 360);
const standardView = { yaw: 0.16, pitch: 0.16 };

function axes(yaw, pitch) {
  const sy = Math.sin(yaw), cy = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
  return { right: [cy, 0, -sy], up: [-sy * sp, cp, -cy * sp], back: [sy * cp, sp, cy * cp] };
}

function measure(positions) {
  const low = [Infinity, Infinity, Infinity], high = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < positions.length; i += 3) {
    for (let j = 0; j < 3; j++) {
      low[j] = Math.min(low[j], positions[i + j]);
      high[j] = Math.max(high[j], positions[i + j]);
    }
  }
  if (!positions.length) return { center: [0, 0, 0], radius: 2 };
  return { center: low.map((v, i) => (v + high[i]) / 2), radius: Math.max(0.3, Math.hypot(...SUB(high, low)) / 2) };
}

function project(point, camera) {
  const delta = SUB(point, camera.target);
  const depth = camera.distance - DOT(delta, camera.back);
  const scale = camera.height / (2 * fov * Math.max(0.0001, depth));
  return [camera.width / 2 + scale * DOT(delta, camera.right), camera.height / 2 - scale * DOT(delta, camera.up), depth, scale];
}

// Leave room around a station for its incoming threads. The tangent to a
// bounding sphere gives the true perspective fit, even on a narrow canvas.
function stationDistance(radius, aspect) {
  const aperture = fov * Math.min(1, aspect) * .68;
  return radius * Math.hypot(1, 1 / aperture);
}

function createGlPainter(canvas) {
  const options = { antialias: true, alpha: false, powerPreference: 'low-power', preserveDrawingBuffer: false };
  let gl = canvas.getContext('webgl2', options);
  const modern = !!gl;
  if (!gl) gl = canvas.getContext('webgl', options);
  if (!gl || (!modern && !gl.getExtension('OES_element_index_uint'))) return null;
  const header = modern ? '#version 300 es\n' : '';
  const vertexIn = modern ? 'in' : 'attribute';
  const vertexOut = modern ? 'out' : 'varying';
  const fragmentIn = modern ? 'in' : 'varying';
  const fragHeader = header + 'precision highp float;\n' + (modern ? 'out vec4 finalColor;\n' : '');
  const output = modern ? 'finalColor' : 'gl_FragColor';
  const buffers = [];
  const programs = [];

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const reason = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(reason || 'Shader compilation failed');
    }
    return shader;
  }
  function program(vertex, fragment) {
    const vs = compile(gl.VERTEX_SHADER, vertex);
    const fs = compile(gl.FRAGMENT_SHADER, fragment);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || 'Program link failed');
    programs.push(prog);
    return prog;
  }
  function buffer() {
    const out = gl.createBuffer();
    buffers.push(out);
    return out;
  }

  const backdrop = program(
    header + vertexIn + ' vec2 aClip;' + vertexOut + ' vec2 vUV; void main(){vUV=aClip;gl_Position=vec4(aClip,0.,1.);}',
    fragHeader + fragmentIn + ' vec2 vUV; void main(){' +
      'float light=exp(-1.55*dot(vUV-vec2(-.10,.20),vUV-vec2(-.10,.20)));' +
      'float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;' +
      output + '=vec4(mix(vec3(.035,.049,.064),vec3(.091,.133,.153),light)+grain*.006,1.);}'
  );
  const meshProgram = program(header + `
    precision highp float;
    ${vertexIn} vec3 aPosition;
    ${vertexIn} vec3 aNormal;
    ${vertexIn} vec3 aColor;
    uniform mat4 uClip;
    ${vertexOut} vec3 vPosition;
    ${vertexOut} vec3 vNormal;
    ${vertexOut} vec3 vColor;
    void main(){
      vPosition=aPosition; vNormal=aNormal; vColor=aColor;
      gl_Position=uClip*vec4(aPosition,1.);
    }
  `, fragHeader + `
    ${fragmentIn} vec3 vPosition;
    ${fragmentIn} vec3 vNormal;
    ${fragmentIn} vec3 vColor;
    uniform vec3 uEye;
    void main(){
      vec3 n=normalize(vNormal);
      vec3 view=normalize(uEye-vPosition);
      if (dot(n,view)<0.) n=-n;
      vec3 light=normalize(vec3(-.48,.87,.85));
      vec3 fill=normalize(vec3(.64,.12,-.76));
      vec3 ref=reflect(-view,n);
      float env=.29+.22*(n.y*.5+.5)+.54*max(0.,dot(n,light))+.22*max(0.,dot(n,fill));
      float sheen=pow(max(0.,dot(n,normalize(light+view))),52.);
      float softbox=smoothstep(.38,.96,ref.y)*(.32+.68*smoothstep(-.62,.16,-ref.x));
      float strip=pow(max(0.,1.-abs(dot(ref,normalize(vec3(.74,.22,.61)))-.08)),22.);
      float rim=pow(1.-max(0.,dot(n,view)),3.);
      vec3 pigment=vColor*env;
      vec3 steel=mix(vec3(.68,.83,.90),vColor,.42);
      vec3 lit=pigment+steel*(.38*softbox+.21*strip+.50*sheen+.15*rim);
      ${output}=vec4(min(lit,vec3(.99)),1.);
    }
  `);
  const tri = buffer(), pos = buffer(), normal = buffer(), color = buffer(), indices = buffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, tri);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  const clipPoint = gl.getAttribLocation(backdrop, 'aClip');
  const attribs = ['aPosition','aNormal','aColor'].map(n => gl.getAttribLocation(meshProgram,n));
  const clipUniform = gl.getUniformLocation(meshProgram,'uClip');
  const eyeUniform = gl.getUniformLocation(meshProgram,'uEye');
  let count = 0, streamedIndices = null;

  return {
    load(g, streaming = false) {
      // A translated marker only changes the tail of the position buffer.
      // The surface, normals, colors and topology stay on the GPU.
      if (g.movingPositionStart !== undefined) {
        streaming = true;
        if (streamedIndices === g.indices) {
          const first = g.movingPositionStart;
          gl.bindBuffer(gl.ARRAY_BUFFER,pos);
          gl.bufferSubData(gl.ARRAY_BUFFER, first * g.positions.BYTES_PER_ELEMENT, g.positions.subarray(first));
          return;
        }
      }
      const reuse = streaming && streamedIndices === g.indices;
      for (const [b, array] of [[pos, g.positions], [normal, g.normals], [color, g.colors]]) {
        gl.bindBuffer(gl.ARRAY_BUFFER,b);
        if (reuse) gl.bufferSubData(gl.ARRAY_BUFFER,0,array);
        else gl.bufferData(gl.ARRAY_BUFFER,array,streaming ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
      }
      if (!reuse) {
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, g.indices, gl.STATIC_DRAW);
      }
      streamedIndices = streaming ? g.indices : null;
      count = g.indices.length;
    },
    draw(c, oled) {
      gl.viewport(0,0,canvas.width,canvas.height);
      if (oled) {
        gl.clearColor(0,0,0,1);
        gl.clear(gl.COLOR_BUFFER_BIT);
      } else {
        gl.disable(gl.DEPTH_TEST);
        gl.useProgram(backdrop);
        // The fullscreen triangle and the sculpture share the default vertex array.
        for (const a of attribs) gl.disableVertexAttribArray(a);
        gl.enableVertexAttribArray(clipPoint);
        gl.bindBuffer(gl.ARRAY_BUFFER,tri);
        gl.vertexAttribPointer(clipPoint,2,gl.FLOAT,false,0,0);
        gl.drawArrays(gl.TRIANGLES,0,3);
        gl.disableVertexAttribArray(clipPoint);
      }
      if (!count) return;
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.useProgram(meshProgram);
      const eye = c.target.map((v,i) => v + c.back[i] * c.distance);
      const near = Math.max(.001,c.radius*.003);
      const far = c.distance + c.radius * 20;
      const zScale = -(far + near)/(far - near);
      const zOffset = -2 * far * near/(far-near);
      const sx = c.height/(fov*c.width), sy = 1/fov;
      const rows = [
        [...c.right.map(v=>v*sx),-DOT(c.right,eye)*sx],
        [...c.up.map(v=>v*sy),-DOT(c.up,eye)*sy],
        [...c.back.map(v=>v*zScale),-DOT(c.back,eye)*zScale + zOffset],
        [...c.back.map(v=>-v),DOT(c.back,eye)]
      ];
      const clip = new Float32Array(16);
      for(let i=0;i<4;i++) for(let j=0;j<4;j++) clip[j*4+i]=rows[i][j];
      gl.uniformMatrix4fv(clipUniform,false,clip);
      gl.uniform3fv(eyeUniform,eye);
      [pos,normal,color].forEach((b,i) => {
        gl.bindBuffer(gl.ARRAY_BUFFER,b);
        gl.enableVertexAttribArray(attribs[i]);
        gl.vertexAttribPointer(attribs[i],3,gl.FLOAT,false,0,0);
      });
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);
      gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,0);
    },
    dispose() { buffers.forEach(b=>gl.deleteBuffer(b)); programs.forEach(p=>gl.deleteProgram(p)); }
  };
}

// Depth-sort strand segments in the fallback, so intersections still turn correctly as the user orbits.
function createCanvasPainter(surface) {
  const ctx = surface.getContext('2d',{alpha:false});
  if (!ctx) throw new Error('A canvas drawing context is required.');
  let segments = [], edges = null;
  function strokeColor(r,g,b,light) {
    return 'rgb('+Math.round(255*Math.min(1,r*light+.05))+','+
      Math.round(255*Math.min(1,g*light+.05))+','+Math.round(255*Math.min(1,b*light+.05))+')';
  }
  function strokeLight(a,b,i=0,j=0) {
    const x=b[j]-a[i], y=b[j+1]-a[i+1], z=b[j+2]-a[i+2];
    return .77+.25*(1-Math.abs((y*.85-x*.35+z*.4)/(Math.hypot(x,y,z)||1)));
  }
  // Reuse projection storage while sorting thousands of overlapping strokes.
  const ordered=[], screenA=[0,0,0,0], screenB=[0,0,0,0];
  function projectEnd(p,c,out,i=0) {
    const x=p[i]-c.target[0], y=p[i+1]-c.target[1], z=p[i+2]-c.target[2];
    const depth=c.distance-(x*c.back[0]+y*c.back[1]+z*c.back[2]);
    if(depth<=.01) return false;
    const scale=c.height/(2*fov*depth);
    out[0]=c.width*.5+scale*(x*c.right[0]+y*c.right[1]+z*c.right[2]);
    out[1]=c.height*.5-scale*(x*c.up[0]+y*c.up[1]+z*c.up[2]);
    out[2]=depth; out[3]=scale;
    return true;
  }
  return {
    load(g, streaming = false) {
      const wire=streaming && g.assemblyWire;
      if (wire) {
        if (edges !== wire) {
          // Each stroke reads its two ends directly from the moving material.
          // Only the painter's projected coordinates and depth order are private.
          segments = Array.from({length:wire.radii.length}, (_,i) => ({
            a:wire.positions,b:wire.positions,first:6*i,last:6*i+3,radius:0,color:''
          }));
          edges=wire;
        }
        for (let i=0; i<segments.length; i++) {
          const segment=segments[i];
          segment.coverage=wire.coverage[i];
          if(segment.coverage<=0) continue;
          segment.radius=wire.radii[i];
          const rgb=wire.colors, c=3*i;
          const light=strokeLight(segment.a,segment.b,segment.first,segment.last);
          segment.color=strokeColor(rgb[c],rgb[c+1],rgb[c+2],light);
        }
        return;
      }
      edges = null;
      segments = [];
      const paths = g.paths || [];
      for (const path of paths) {
        const {points,color,radius} = path;
        const stride = Math.max(1,Math.ceil(points.length/160));
        for(let i=0;i<points.length-1;i+=stride) {
          const a = points[i], b = points[Math.min(i+stride,points.length-1)];
          const tint=strokeColor(color[0],color[1],color[2],strokeLight(a,b));
          segments.push({a,b,radius,color:tint});
        }
      }
      // Imported indexed geometry can still render even without the optional strand centrelines.
      if (!paths.length) {
        const stride = 3*Math.max(1,Math.ceil(g.indices.length/18000));
        for(let i=0;i<g.indices.length-2;i+=stride) {
          const p=g.indices[i]*3, q=g.indices[i+1]*3;
          const a=g.positions.slice(p,p+3), b=g.positions.slice(q,q+3);
          const rgb=Array.from(g.colors.slice(p,p+3),v=>Math.round(255*v));
          segments.push({a,b,radius:.005,color:`rgb(${rgb.join(',')})`});
        }
      }
    },
    draw(c, oled) {
      const sx=surface.width/c.width, sy=surface.height/c.height;
      ctx.setTransform(sx,0,0,sy,0,0);
      if (oled) ctx.fillStyle='#000';
      else {
        const gradient=ctx.createRadialGradient(c.width*.46,c.height*.38,0,c.width*.46,c.height*.38,Math.max(c.width,c.height)*.76);
        gradient.addColorStop(0,'#18232a'); gradient.addColorStop(1,'#0a1015');
        ctx.fillStyle=gradient;
      }
      ctx.fillRect(0,0,c.width,c.height);
      ordered.length=0;
      for(const s of segments) {
        if(s.coverage<=0 || !projectEnd(s.a,c,screenA,s.first) || !projectEnd(s.b,c,screenB,s.last)) continue;
        s.ax=screenA[0]; s.ay=screenA[1]; s.bx=screenB[0]; s.by=screenB[1];
        s.z=screenA[2]+screenB[2];
        s.stroke=Math.max(.55*(s.coverage ?? 1),s.radius*(screenA[3]+screenB[3]));
        ordered.push(s);
      }
      ordered.sort((a,b)=>b.z-a.z);
      ctx.lineCap='round';
      for(const s of ordered) {
        ctx.strokeStyle=s.color; ctx.lineWidth=s.stroke;
        ctx.beginPath();ctx.moveTo(s.ax,s.ay);ctx.lineTo(s.bx,s.by);ctx.stroke();
      }
    },
    dispose() {}
  };
}

const isAssemblyPair = (from, to) =>
  (from === 'unified' && to === 'unified/bare') || (from === 'unified/bare' && to === 'unified');
// Workers cached before the portrait carried named material correspondences
// can still supply a static scene. Only assemble a pair that shares the map.
function hasPortraitMap(open,closed) {
  return Boolean(open?.portraitWeave && open.portraitSites && closed?.portraitGrid && closed.portraitSites);
}
const assemblySeconds = 2.4;
const endpointValue = key => key==='unified' ? 0 : key==='unified/bare' ? 1 : null;

export function createRenderer(canvas, {onPick, onView} = {}) {
  let surface=canvas, painter, geometry=null, mode='webgl';
  let tourTarget=null, tourScene;
  const dissolve=createSceneDissolve(canvas,()=>{if(tourTarget || geometry?.portraitTargets) request();});
  let activeScene, lastPaintedScene, painted=false, assembly=null, savedPlan=null;
  const oled=()=>document.documentElement?.dataset?.theme==='dark';
  let frame=0, lastTime=0, disposed=false, auto=false, focused=-1;
  let defaultView=standardView;
  let fit=1, distance=1, yaw=defaultView.yaw, pitch=defaultView.pitch, target=[0,0,0];
  let bounds={center:[0,0,0],radius:2}, width=1, height=1, shown=true;
  let transition=null, projected=[];
  const pointers=new Map();
  let gesture=null;
  const listeners = new AbortController();
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const opts={signal:listeners.signal};

  function fallback() {
    mode='canvas';
    // Web browsers lock a canvas to its first context type. A sibling surface takes
    // over if an existing GL context actually fails; gestures remain on the original.
    try { if(surface===canvas && canvas.getContext('2d')) return createCanvasPainter(canvas); } catch {}
    if(surface===canvas) {
      surface=document.createElement('canvas');
      surface.setAttribute('aria-hidden','true');
      surface.style.cssText='position:absolute;pointer-events:none;display:block;max-width:none;z-index:0';
      canvas.insertAdjacentElement('afterend',surface);
    }
    return createCanvasPainter(surface);
  }
  try { painter=createGlPainter(canvas); } catch { painter=null; }
  if (!painter) painter=fallback();
  canvas.style.touchAction='none';
  canvas.dataset.renderer=mode;
  function camera() { return {...axes(yaw,pitch),distance,target,width,height,radius:bounds.radius}; }
  function request() {
    if(!frame && !disposed && shown && !document.hidden) frame=requestAnimationFrame(draw);
  }
  function fitDistance(angleY,angleP,mesh=geometry,extent=bounds) {
    if(!mesh || !mesh.positions.length) return extent.radius*3;
    const {right,up,back}=axes(angleY,angleP);
    const aspect=width/height, p=mesh.positions, center=extent.center;
    const margin=mesh.stationBounds ? 1.17 : 1.27;
    const stride=3*Math.max(1,Math.floor(p.length/3/12000));
    let needed=extent.radius*.25;
    for(let i=0;i<p.length;i+=stride) {
      const x=p[i]-center[0],y=p[i+1]-center[1],z=p[i+2]-center[2];
      const dx=Math.abs(x*right[0]+y*right[1]+z*right[2])/(fov*aspect);
      const dy=Math.abs(x*up[0]+y*up[1]+z*up[2])/fov;
      const dz=x*back[0]+y*back[1]+z*back[2];
      needed=Math.max(needed,Math.max(dx,dy)*margin+dz);
    }
    return needed;
  }
  function endpoint(mesh) {
    const bounds=measure(mesh.positions), cloth=mesh.portraitWeave;
    // At the start the whole workbench is visible. Once its examples have
    // withdrawn, the cloth patch supplies the natural center of attention.
    const clothCenter=cloth && measure(mesh.positions.subarray(
      cloth.first*3,(cloth.first+(cloth.rows+1)*(cloth.columns+1))*3
    )).center;
    return {mesh, bounds, clothCenter, fit:0};
  }
  function assemblyFrame(t) {
    const a=assembly, {open,closed}=a, aspect=width/height;
    if(a.frameYaw!==yaw || a.framePitch!==pitch || a.frameAspect!==aspect) {
      // The front and edge-on silhouettes can have very different heights.
      // Reuse both fits while scrubbing or playing at a fixed viewing angle.
      for(const end of [open,closed])end.fit=fitDistance(yaw,pitch,end.mesh,end.bounds);
      a.frameYaw=yaw; a.framePitch=pitch; a.frameAspect=aspect;
    }
    const {form}=assemblyPhases(t);
    const lead=clamp((t-.20)/.26,0,1);
    const towardCloth=.75*lead*lead*(3-2*lead);
    const u=t*t*(3-2*t);
    return {
      center:open.bounds.center.map((v,i)=>mix(mix(v,open.clothCenter[i],towardCloth),closed.bounds.center[i],form)),
      radius:mix(open.bounds.radius,closed.bounds.radius,u),
      fit:mix(open.fit,closed.fit,u)
    };
  }
  function applyAssemblyFrame(t) {
    const next=assemblyFrame(t), delta=SUB(next.center,bounds.center), ratio=next.fit/fit;
    // Transport the current camera as well as any live guide target. Orbit, pan,
    // pinch and wheel all continue to operate in this moving coordinate frame.
    target=target.map((v,i)=>v+delta[i]);
    distance*=ratio;
    for(const pose of [transition,transition?.start]) {
      if(!pose) continue;
      pose.target=pose.target.map((v,i)=>v+delta[i]);
      pose.distance*=ratio;
    }
    bounds=next; fit=next.fit;
  }
  function resize() {
    const rect=canvas.getBoundingClientRect();
    if (rect.width<1 || rect.height<1) return;
    const old=fit, oldAspect=width/height;
    width=rect.width; height=rect.height;
    const ratio=Math.min(mode==='canvas'?1.6:2,window.devicePixelRatio||1,2800/Math.max(width,height));
    const w=Math.max(1,Math.round(width*ratio)), h=Math.max(1,Math.round(height*ratio));
    if(surface.width!==w || surface.height!==h) {surface.width=w;surface.height=h;}
    if(surface!==canvas) {
      surface.style.left=canvas.offsetLeft+'px';surface.style.top=canvas.offsetTop+'px';
      surface.style.width=width+'px';surface.style.height=height+'px';
    }
    dissolve.align();
    if (assembly) {
      applyAssemblyFrame(assembly.progress);
      request();
      return;
    }
    fit=fitDistance(defaultView.yaw,defaultView.pitch);
    if(old && geometry) {
      const station=geometry.stationBounds?.[focused];
      const ratio=station
        ? stationDistance(station.radius,width/height)/stationDistance(station.radius,oldAspect)
        : fit/old;
      distance*=ratio;
      if(transition) transition.distance*=ratio;
      if(transition?.start) transition.start.distance*=ratio;
    }
    request();
  }
  function render() {
    // A paused assembly can orbit or turn without sampling new geometry.
    if(assembly && (assembly.frameYaw!==yaw || assembly.framePitch!==pitch))applyAssemblyFrame(assembly.progress);
    const c=camera();
    painter.draw(c,oled());
    painted=true;
    lastPaintedScene=activeScene;
    dissolve.reveal();
    const progress=assembly?.progress ?? endpointValue(activeScene);
    const atRoute=!assembly || (!assembly.playing && progress===endpointValue(activeScene));
    function screenPoint(p) {
      const [x,y,z]=project(p,c);
      return [x,y,z>c.radius*.006 && x>=0 && x<=width && y>=0 && y<=height];
    }
    projected=(atRoute ? geometry?.anchors || [] : []).map(screenPoint);
    // A dissolve still shows pixels of the preceding model. Its completion
    // requests one more frame even when the new camera is already at rest.
    const points=geometry?.tourTargets;
    const current=atRoute && !dissolve.active && (tourScene===undefined || tourScene===activeScene);
    const tourPoint=current && points && tourTarget && Object.hasOwn(points,tourTarget)
      ? screenPoint(points[tourTarget]) : null;
    // Material markers follow the mesh actually painted, including a held
    // intermediate frame whose URL still names one of the endpoints.
    const material=(assembly?.visible ?? geometry)?.portraitTargets;
    const portraitPoints=material && !dissolve.active
      ? Object.fromEntries(Object.entries(material).map(([name,p])=>[name,screenPoint(p)])) : null;
    onView?.({anchors:projected,sceneKey:activeScene,tourTarget,tourPoint,portraitPoints,renderer:mode,yaw,pitch,zoom:fit/distance,focused,auto,width,height,
      assemblyProgress:progress, assemblyHeld:assembly?.held ?? false, assemblyPlaying:assembly?.playing ?? false,
      assemblyGoal:assembly?.goal ?? (progress===null ? null : 1-progress)});
  }
  function draw(time) {
    frame=0;
    if(disposed || document.hidden || !shown) {lastTime=0;return;}
    // Sampling the moving surface at display-independent intervals bounds
    // vertex uploads on high-refresh screens and stroke sorting on the 2D path.
    if(assembly?.playing && lastTime && time-lastTime < (mode==='canvas' ? 32 : 15)) {request();return;}
    const elapsed=lastTime ? Math.max(0,(time-lastTime)/1000) : 1/60;
    const dt=Math.min(elapsed,.06);
    lastTime=time;
    if(assembly?.seek!=null) {
      const position=assembly.seek;
      assembly.seek=null;
      displayAssembly(position);
    } else if(assembly?.playing) advanceAssembly(elapsed);
    if(transition?.start) {
      // Tour moves ease between fixed poses. Taps and drags can cancel at the
      // current interpolated pose without returning to either endpoint.
      const move=transition, start=move.start;
      move.elapsed+=elapsed;
      const progress=reduced.matches?1:Math.min(1,move.elapsed/move.duration);
      const eased=progress*progress*(3-2*progress);
      yaw=mix(start.yaw,move.yaw,eased);
      pitch=mix(start.pitch,move.pitch,eased);
      distance=mix(start.distance,move.distance,eased);
      target=start.target.map((value,i)=>mix(value,move.target[i],eased));
      if(progress===1) transition=null;
    } else if(transition) {
      const t=transition, amount=reduced.matches?1:1-Math.exp(-dt*11);
      const delta=((t.yaw-yaw+Math.PI*3)%(Math.PI*2))-Math.PI;
      yaw+=delta*amount; pitch+=(t.pitch-pitch)*amount; distance+=(t.distance-distance)*amount;
      target=target.map((v,i)=>v+(t.target[i]-v)*amount);
      if(Math.abs(delta)+Math.abs(t.pitch-pitch)+Math.abs(t.distance-distance)/fit+
        Math.hypot(...SUB(t.target,target))/bounds.radius<.001 || amount===1) {
        yaw=t.yaw; pitch=t.pitch; distance=t.distance;target=[...t.target];transition=null;
      }
    } else if(auto && !pointers.size) {
      yaw=(yaw+dt*.15)%(Math.PI*2);
    }
    render();
    if(assembly?.playing || transition || (auto && !pointers.size)) request(); else lastTime=0;
  }
  function setTourTarget(name, sceneKey) {
    if(name===tourTarget && sceneKey===tourScene) return;
    tourTarget=name;
    tourScene=sceneKey;
    request();
  }
  function go(next) {
    transition=next;
    request();
  }
  function reset() {
    if(assembly) assembly.guide=null;
    focused=-1;
    go({...defaultView,target:[...bounds.center],distance:fit});
  }
  function setView(name) {
    const views={perspective:defaultView,front:{yaw:0,pitch:0},top:{yaw:0,pitch:Math.PI/2-.005}};
    const v=views[name];
    if(!v) return;
    focused=-1;
    if(assembly) assembly.guide=null;
    go({...v,target:[...bounds.center],distance:assembly ? fit : fitDistance(v.yaw,v.pitch)});
  }
  function zoomBy(factor) {
    if(!Number.isFinite(factor) || factor<=0) return;
    dissolve.finish();
    cancelGuide(); transition=null;
    distance=clamp(distance/factor,bounds.radius*.13,fit*5);
    request();
  }
  function siteView(index) {
    const station=geometry.stationBounds?.[index];
    if(station) {
      // Stay on the cutaway side when moving from one part of an assembly
      // to another. The pin is a mathematical point and can lie on its rim.
      return {...defaultView,target:[...station.center],distance:stationDistance(station.radius,width/height)};
    }
    const p=geometry.anchors[index];
    const outward=SUB(p,bounds.center), len=Math.hypot(...outward);
    const v = len>bounds.radius*.10
      ? {yaw:Math.atan2(outward[0],outward[2]),pitch:Math.asin(clamp(outward[1]/len,-.94,.94))}
      : {yaw,pitch};
    return {...v,target:[...p],distance:clamp(fit*.40,bounds.radius*.65,bounds.radius*2.4)};
  }
  function focus(index) {
    if(!geometry?.anchors[index]) return;
    if(assembly && (assembly.playing || assembly.progress!==0)) {
      if(!assembly.playing) playAssemblyTo(0);
      if(assembly) {assembly.guide={site:index}; return;}
    }
    focused=index;
    go(siteView(index));
  }
  function guideTo(pose={}) {
    if(!geometry) return;
    if(assembly && Number.isInteger(pose.site) && (assembly.playing || assembly.progress!==0)) {
      if(!assembly.playing) playAssemblyTo(0);
      if(assembly) {assembly.guide=pose; return;}
    }
    const anchor=geometry.anchors?.[pose.site];
    const next=anchor?siteView(pose.site):{...defaultView,target:[...bounds.center]};
    if(Number.isFinite(pose.yaw)) next.yaw=pose.yaw;
    if(Number.isFinite(pose.pitch)) next.pitch=clamp(pose.pitch,-1.55,1.55);
    const delta=next.yaw-yaw;
    next.yaw=yaw+Math.atan2(Math.sin(delta),Math.cos(delta));
    if(Number.isFinite(pose.zoom) && pose.zoom>0) {
      next.distance=clamp((assembly ? fit : fitDistance(next.yaw,next.pitch))/pose.zoom,bounds.radius*.13,fit*5);
    } else if(!anchor) {
      next.distance=assembly ? fit : fitDistance(next.yaw,next.pitch);
    }
    auto=false;
    focused=geometry.stationBounds?.[pose.site]?pose.site:-1;
    const turn = Math.hypot(next.yaw-yaw,next.pitch-pitch);
    const travel = Math.hypot(...SUB(next.target,target))/bounds.radius;
    const zoom = Math.abs(Math.log(next.distance/distance));
    const duration = .32+.48*Math.min(1,turn+travel+zoom);
    go({...next,start:{yaw,pitch,distance,target:[...target]},elapsed:0,duration});
  }
  function cancelGuide() {
    if(assembly) assembly.guide=null;
    if(transition?.start) transition=null;
  }
  function planFor(open, closed) {
    if(savedPlan?.open!==open || savedPlan?.closed!==closed) {
      savedPlan={open,closed,plan:createAssemblyGeometry(open,closed)};
    }
    return savedPlan.plan;
  }
  function updateAssemblyPair(open, closed) {
    if(assembly.open.mesh===open && assembly.closed.mesh===closed)return;
    if(assembly.open.mesh!==open) assembly.open=endpoint(open);
    if(assembly.closed.mesh!==closed) assembly.closed=endpoint(closed);
    assembly.frameYaw=null;
    assembly.plan=planFor(open,closed);
  }
  function beginAssembly(open=savedPlan?.open, closed=savedPlan?.closed) {
    if(assembly) {
      if(open && closed) {
        if(!hasPortraitMap(open,closed)) return false;
        updateAssemblyPair(open,closed);
      }
      return true;
    }
    const progress=endpointValue(activeScene);
    if(progress===null || !hasPortraitMap(open,closed)) return false;
    assembly={open:endpoint(open), closed:endpoint(closed), plan:planFor(open,closed), progress,
      visible:geometry, held:false, playing:false, goal:1-progress, guide:null, seek:null};
    dissolve.finish();
    lastTime=0;
    return true;
  }
  function displayAssembly(progress) {
    const a=assembly;
    a.progress=progress;
    applyAssemblyFrame(progress);
    const visible=a.plan.sample(progress);
    const streaming=progress>0 && progress<1;
    if(streaming || visible!==a.visible) painter.load(visible,streaming);
    a.visible=visible;
  }
  function finishAssembly(goal=assembly?.goal,repaint=true) {
    if(!assembly) return;
    const a=assembly, guide=a.guide;
    a.seek=a.guide=null;
    a.playing=false;
    displayAssembly(goal);
    if(goal===endpointValue(activeScene)) assembly=null;
    else {
      // A manual play or seek can show the opposite endpoint without a route change.
      a.held=true;
      a.goal=1-goal;
    }
    if(guide) guideTo(guide);
    if(repaint) request();
  }
  function advanceAssembly(elapsed) {
    const a=assembly, left=Math.abs(a.goal-a.progress), step=elapsed/assemblySeconds;
    if(reduced.matches || step>=left) {finishAssembly(a.goal,false);return;}
    displayAssembly(a.progress+Math.sign(a.goal-a.progress)*step);
  }
  function scrubAssembly(fraction, open, closed) {
    if(!Number.isFinite(fraction) || !beginAssembly(open,closed)) return false;
    const a=assembly, seek=clamp(fraction,0,1);
    if(seek!==(a.seek ?? a.progress)) {
      a.goal=seek>(a.seek ?? a.progress) ? 1 : 0;
    }
    if(seek===0 || seek===1) a.goal=1-seek;
    a.seek=seek; a.held=true; a.playing=false;
    a.guide=null; transition=null; focused=-1;
    request();
    return true;
  }
  function pauseAssembly() {
    if(!assembly) return false;
    // Use the last actual sample. Rounding the range input back into the model
    // here causes a visible judder when the user interrupts automatic assembly.
    assembly.held=true; assembly.playing=false;
    assembly.guide=null; transition=null;
    request();
    return true;
  }
  function playAssemblyTo(goal, open, closed) {
    if(goal!==0 && goal!==1) return false;
    if(!assembly && goal===endpointValue(activeScene)) {request();return true;}
    if(!beginAssembly(open,closed)) return false;
    assembly.goal=goal; assembly.playing=true; assembly.held=false;
    if(reduced.matches || (assembly.seek ?? assembly.progress)===goal) finishAssembly(goal);
    else {lastTime=0;request();}
    return true;
  }
  function setGeometry(g, {keepCamera=false,sceneKey,motion=true} = {}) {
    const initial=!geometry, oldFit=fit, oldCenter=bounds.center;
    const changed=sceneKey!==undefined && activeScene!==undefined && activeScene!==sceneKey;
    const animate=motion && painted && shown && !document.hidden && !reduced.matches;
    const closing=sceneKey==='unified/bare';
    const source=closing ? geometry : g, destination=closing ? g : geometry;
    // An already open tab can briefly have a mesh from an older cached worker.
    const paired=isAssemblyPair(activeScene,sceneKey) && hasPortraitMap(source,destination);
    if(paired && ((assembly && motion) || (animate && activeScene===lastPaintedScene))) {
      beginAssembly(source,destination);
      projected=[]; transition=null;
      assembly.seek=null; assembly.held=false; assembly.playing=true;
      assembly.goal=closing ? 1 : 0; assembly.guide=null;
      const reframe=focused>=0;
      activeScene=sceneKey; geometry=g; defaultView=g.defaultView ?? standardView; focused=-1;
      if(reframe) guideTo({yaw,pitch});
      request();
      return;
    }
    if(assembly && !changed && geometry!==g) {
      // A visitor can select a different station or turn the fiber while the
      // cutaway opens. Keep the timeline and take the new endpoint literally.
      const open=closing ? assembly.open.mesh : g, closed=closing ? g : assembly.closed.mesh;
      if(hasPortraitMap(open,closed)) {
        updateAssemblyPair(open,closed);
        if(!assembly.playing) assembly.seek ??= assembly.progress;
        geometry=g; defaultView=g.defaultView ?? standardView;
      } else assembly=null;
    }
    if(assembly && !changed) {
      request();return;
    }
    if((closing && g!==savedPlan?.closed) || (sceneKey==='unified' && g!==savedPlan?.open) ||
       (sceneKey!=='unified' && !closing)) savedPlan=null;
    if(changed && animate) dissolve.capture(surface,()=>painter.draw(camera(),oled()));
    assembly=null;
    if(sceneKey!==undefined)activeScene=sceneKey;
    geometry=g;
    defaultView=g.defaultView ?? standardView;
    painter.load(g);
    bounds=measure(g.positions);
    fit=fitDistance(defaultView.yaw,defaultView.pitch);
    // Different readings of the same marked places share an exact world frame.
    // Retain the current orbit, focal target and zoom when the caller switches readings.
    if(!initial && (keepCamera || (!changed && transition?.start))) {request(); return;}
    if(initial || changed) {
      // Fly only within one model's coordinate system. The outgoing image
      // covers the handoff to the incoming model's own home framing.
      transition=null; focused=-1;
      target=[...bounds.center]; distance=fit;
      yaw=defaultView.yaw; pitch=defaultView.pitch;
    } else if(focused>=0 && g.anchors[focused]) {
      focus(focused);
    } else {
      target=target.map((n,i)=>n+bounds.center[i]-oldCenter[i]);
      distance=oldFit ? distance*fit/oldFit : fit; transition=null;
    }
    request();
  }
  function setAuto(value) {auto=Boolean(value);if(auto)cancelGuide();request();}
  function pan(dx,dy) {
    const a=axes(yaw,pitch), sensitivity=2*distance*fov/height;
    target=target.map((v,i)=>v+(-dx*a.right[i]+dy*a.up[i])*sensitivity);
  }
  function rememberGesture() {
    if (pointers.size<2) {gesture=null;return;}
    const [a,b]=Array.from(pointers.values());
    gesture={cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,span:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
  }
  function pointerDown(e) {
    if(e.button>2) return;
    dissolve.finish();
    cancelGuide(); transition=null;
    const p={x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY,moved:false,pan:e.button===1||e.button===2||e.shiftKey};
    pointers.set(e.pointerId,p);
    if(pointers.size>1) for(const value of pointers.values()) value.moved=true;
    canvas.setPointerCapture?.(e.pointerId);
    rememberGesture();
  }
  function pointerMove(e) {
    const p=pointers.get(e.pointerId);
    if(!p) return;
    const dx=e.clientX-p.x, dy=e.clientY-p.y;
    p.x=e.clientX; p.y=e.clientY;
    if(Math.hypot(p.x-p.ox,p.y-p.oy)>4) p.moved=true;
    if(pointers.size>1) {
      const before=gesture;
      rememberGesture();
      if(before && gesture) {
        zoomBy(gesture.span/before.span);
        pan(gesture.cx-before.cx,gesture.cy-before.cy);
      }
    } else if(p.moved) {
      if(p.pan || e.shiftKey) pan(dx,dy);
      else { yaw=(yaw-dx*.008)%(Math.PI*2);pitch=clamp(pitch+dy*.007,-1.55,1.55); }
    }
    request();
  }
  function pointerUp(e) {
    const p=pointers.get(e.pointerId);
    if(!p) return;
    pointers.delete(e.pointerId);
    if (canvas.hasPointerCapture?.(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    rememberGesture();
    if(!p.moved && !p.pan && e.type==='pointerup') {
      const box=canvas.getBoundingClientRect(), x=e.clientX-box.left,y=e.clientY-box.top;
      let index=-1, closest=e.pointerType==='touch'?36:22;
      projected.forEach(([ax,ay,vis],i)=>{
        const dist=Math.hypot(ax-x,ay-y);
        if(vis && dist<closest) {index=i;closest=dist;}
      });
      if(index>=0) onPick?.(index);
    }
    request();
  }
  canvas.addEventListener('contextmenu',e=>e.preventDefault(),opts);
  canvas.addEventListener('pointerdown',pointerDown,opts);
  canvas.addEventListener('pointermove',pointerMove,opts);
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,pointerUp,opts));
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    const unit=e.deltaMode===1?16:e.deltaMode===2?height:1;
    zoomBy(Math.exp(clamp(-e.deltaY*unit*.00145,-1,1)));
  },{...opts,passive:false});
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault(); dissolve.finish(); painter=fallback(); canvas.dataset.renderer=mode;
    if(geometry) painter.load(assembly?.visible ?? geometry, Boolean(assembly));
    resize();
  },opts);
  canvas.addEventListener('webglcontextrestored',()=>{
    dissolve.finish();
    try {
      const restored=createGlPainter(canvas);
      if(!restored) return;
      painter.dispose();painter=restored;
      if(surface!==canvas) surface.remove();
      surface=canvas; mode='webgl';canvas.dataset.renderer=mode;
      if(geometry) painter.load(assembly?.visible ?? geometry, Boolean(assembly));
      resize();
    } catch { /* Keep drawing the 2D projection after an unsuccessful recovery. */ }
  },opts);
  function finishSceneTransition() { dissolve.finish(); finishAssembly(endpointValue(activeScene)); savedPlan=null; }
  function settlePlayback() { dissolve.finish(); if(assembly?.playing) finishAssembly(); }
  document.addEventListener('themechange',()=>{dissolve.finish();request();},opts);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)settlePlayback();lastTime=0;request();},opts);
  reduced.addEventListener?.('change',()=>{if(reduced.matches)settlePlayback();request();},opts);
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);
  const intersection=typeof IntersectionObserver==='function' ? new IntersectionObserver(entries=>{
    shown=entries.some(entry=>entry.isIntersecting);if(!shown)dissolve.finish();lastTime=0;request();
  }) : null;
  intersection?.observe(canvas);
  resize();
  return {setGeometry,setTourTarget,reset,zoomBy,focus,setAuto,setView,guideTo,cancelGuide,finishSceneTransition,
    get assembling(){return !!assembly;},
    get holdingAssembly(){return !!assembly?.held;},
    scrubAssembly, pauseAssembly, playAssemblyTo,
    orbit(dx,dy){dissolve.finish();cancelGuide();transition=null;yaw=(yaw+dx)%(Math.PI*2);pitch=clamp(pitch+dy,-1.55,1.55);request();},
    snapshot(){render();return surface.toDataURL('image/png');},
    dispose(){disposed=true;assembly=null;savedPlan=null;dissolve.finish();listeners.abort();observer.disconnect();intersection?.disconnect();
      cancelAnimationFrame(frame);painter.dispose();if(surface!==canvas) surface.remove();}
  };
}

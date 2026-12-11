// Each worker prepares one model then transfers ownership to the viewer.
async function prepare(kind) {
  let mesh;
  switch (kind) {
    case 'woven': {
      const {buildWovenPortrait} = await import('./geometry.js?v=callouts-1');
      mesh = buildWovenPortrait();
      break;
    }
    case 'unified': {
      const {buildUnifiedGeometry} = await import('./unified-geometry.js?v=callouts-1');
      mesh = buildUnifiedGeometry();
      break;
    }
    case 'bare': {
      const {buildBareGeometry} = await import('./bare-geometry.js?v=callouts-1');
      mesh = buildBareGeometry();
      break;
    }
    default: throw new RangeError('Unknown scene to prepare.');
  }
  const {paths, ...geometry} = mesh;
  const length = paths.reduce((sum, path) => sum + path.points.length, 0);
  const coordinates = new Float32Array(3 * length);
  let offset = 0;
  const strokes = paths.map(({points, ...style}) => {
    for (const point of points) {
      coordinates.set(point, offset);
      offset += 3;
    }
    return {...style, length:points.length};
  });
  self.postMessage({geometry, strokes, coordinates}, [
    geometry.positions.buffer, geometry.colors.buffer, geometry.normals.buffer,
    geometry.indices.buffer, coordinates.buffer
  ]);
}

self.onmessage = ({data:kind}) => prepare(kind).catch(() => self.postMessage({geometry:null}));

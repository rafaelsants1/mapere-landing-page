// O que as cenas 3D usam do Three.js. `npm run tres` (em social/_motor) empacota em three.js,
// um arquivo só, para a cena abrir por file:// sem módulos nem rede.
export * from 'three';
export { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
export { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
export { Line2 } from 'three/addons/lines/Line2.js';
export { LineGeometry } from 'three/addons/lines/LineGeometry.js';
export { LineMaterial } from 'three/addons/lines/LineMaterial.js';
export { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

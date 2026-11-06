import * as THREE from 'three';
import type { JourneyKey } from './journeyContent';

const stone = new THREE.MeshStandardMaterial({ color: '#a98b69', roughness: 1, metalness: 0 });
const stoneLight = new THREE.MeshStandardMaterial({ color: '#d4b68a', roughness: 1 });
const stoneDark = new THREE.MeshStandardMaterial({ color: '#705a45', roughness: 1 });
const brick = new THREE.MeshStandardMaterial({ color: '#86533f', roughness: 1 });
const brickShade = new THREE.MeshStandardMaterial({ color: '#603d32', roughness: 1 });
const brickLight = new THREE.MeshStandardMaterial({ color: '#a46a4d', roughness: 1 });

function masonryTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const context = canvas.getContext('2d')!;
  let seed = 153;
  const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  context.fillStyle = '#493a30';
  context.fillRect(0, 0, 1024, 1024);
  const palette = ['#6e4a39', '#79503c', '#624537', '#82583f', '#5f4033', '#76513d'];
  for (let row = 0; row < 34; row++) {
    const y = row * 30;
    for (let column = -1; column < 12; column++) {
      const x = column * 92 + (row % 2) * 46;
      context.fillStyle = palette[Math.floor(random() * palette.length)];
      context.fillRect(x + 2, y + 2, 89, 27);
      context.fillStyle = 'rgba(43,25,22,.17)';
      context.fillRect(x + 2, y + 25, 89, 4);
      context.fillStyle = 'rgba(233,180,118,.13)';
      context.fillRect(x + 3, y + 3, 86, 2);
    }
  }
  for (let i = 0; i < 9000; i++) {
    const value = random() > .55 ? 238 : 39;
    context.fillStyle = `rgba(${value},${value === 238 ? 185 : 29},${value === 238 ? 124 : 26},${.02 + random() * .09})`;
    const size = 1 + random() * 4;
    context.fillRect(random() * 1024, random() * 1024, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function box(parent: THREE.Group, width: number, height: number, depth: number, x: number, y: number, z: number, material: THREE.Material) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeRelief() {
  const group = new THREE.Group();
  // One licensed view supplies the surface detail. Hand-positioned volumes only
  // suggest where the stone projects; they are not measured relief depths.
  box(group, 3.08, 2.2, .46, 0, .08, -.16, stoneDark);
  box(group, 2.96, 2.09, .09, 0, .08, .08, stoneLight);
  const texture = new THREE.TextureLoader().load('/images/apsara-tra-kieu.jpg');
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const surface = new THREE.PlaneGeometry(2.88, 1.92, 96, 64);
  const vertices = surface.getAttribute('position');
  const volumes: [number, number, number, number, number][] = [
    [-.72, .64, .37, .29, .18], [-.78, .13, .45, .56, .24], [-.92, -.53, .48, .34, .15],
    [.70, .52, .30, .31, .13], [.75, -.10, .42, .45, .17], [.69, -.60, .40, .29, .11],
  ];
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i), y = vertices.getY(i);
    let depth = 0;
    for (const [cx, cy, rx, ry, height] of volumes) {
      const distance = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      depth += height * Math.exp(-distance * 1.5);
    }
    vertices.setZ(i, depth);
  }
  surface.computeVertexNormals();
  const face = new THREE.Mesh(surface, new THREE.MeshStandardMaterial({ map: texture, roughness: 1, side: THREE.DoubleSide }));
  face.position.set(0, .12, .15);
  face.castShadow = true;
  face.receiveShadow = true;
  group.add(face);
  // The second licensed photograph is the opposite face of BTC 118. The
  // shallow surface is still interpretive; it does not encode scan depth.
  const backTexture = new THREE.TextureLoader().load('/images/apsara-tra-kieu-back.jpg');
  backTexture.colorSpace = THREE.SRGBColorSpace;
  backTexture.anisotropy = 8;
  const backFace = new THREE.Mesh(new THREE.PlaneGeometry(2.88, 1.92, 96, 64), new THREE.MeshStandardMaterial({ map: backTexture, roughness: 1 }));
  backFace.position.set(0, .12, -.405);
  backFace.rotation.y = Math.PI;
  group.add(backFace);
  // A rough stone edge keeps the two photographed faces legible as one block.
  for (const x of [-1.51, 1.51]) box(group, .045, 2.17, .45, x, .08, -.16, stoneDark);
  for (const y of [-1.01, 1.17]) box(group, 3.08, .045, .45, 0, y, -.16, stoneDark);
  return group;
}

function clayTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const context = canvas.getContext('2d')!;
  context.fillStyle = '#b76c43';
  context.fillRect(0, 0, 512, 512);
  let seed = 42;
  const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < 18500; i++) {
    const light = random() > .5;
    context.fillStyle = light ? 'rgba(246,197,131,.10)' : 'rgba(78,38,27,.11)';
    const size = 1 + random() * 3;
    context.fillRect(random() * 512, random() * 512, size, size);
  }
  for (let i = 0; i < 50; i++) {
    const y = random() * 512;
    context.strokeStyle = `rgba(82,37,26,${.025 + random() * .055})`;
    context.lineWidth = .5 + random() * 2;
    context.beginPath();
    context.moveTo(0, y);
    context.bezierCurveTo(160, y + random() * 4, 340, y - random() * 4, 512, y);
    context.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function makePottery() {
  const group = new THREE.Group();
  const profile = [
    [0, -1.45], [.42, -1.44], [.67, -1.28], [.86, -.93], [.96, -.48], [.98, -.05],
    [.91, .39], [.75, .75], [.58, .98], [.56, 1.12], [.66, 1.18], [.67, 1.26],
    [.56, 1.28], [.51, 1.16], [.52, .95], [.69, .65], [.83, .3], [.86, -.1], [.82, -.53], [.63, -1.05], [.36, -1.27], [0, -1.29],
  ].map(([radius, y]) => new THREE.Vector2(radius, y));
  const geometry = new THREE.LatheGeometry(profile, 96);
  const position = geometry.getAttribute('position');
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const scale = 1 + .006 * Math.sin(y * 11 + Math.atan2(z, x) * 4) + .003 * Math.sin(y * 47 + x * 15);
    position.setX(i, x * scale);
    position.setZ(i, z * scale);
    if (y > 1.34) position.setY(i, y + .008 * Math.sin(Math.atan2(z, x) * 12));
  }
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({ map: clayTexture(), roughness: .98, metalness: 0, side: THREE.DoubleSide });
  const vessel = new THREE.Mesh(geometry, material);
  vessel.name = 'pottery-vessel';
  vessel.castShadow = true;
  vessel.receiveShadow = true;
  group.add(vessel);
  const rawGeometry = new THREE.SphereGeometry(1, 32, 20);
  const rawPosition = rawGeometry.getAttribute('position');
  for (let i = 0; i < rawPosition.count; i++) {
    const x = rawPosition.getX(i), y = rawPosition.getY(i), z = rawPosition.getZ(i);
    const ripple = 1 + .045 * Math.sin(x * 11 + z * 7) + .025 * Math.cos(y * 13 + x * 5);
    rawPosition.setXYZ(i, x * ripple, y * ripple, z * ripple);
  }
  rawGeometry.computeVertexNormals();
  const rawClay = new THREE.Mesh(rawGeometry, new THREE.MeshStandardMaterial({ map: clayTexture(), roughness: 1, color: '#c6ad95' }));
  rawClay.name = 'pottery-raw-clay';
  rawClay.position.y = -.8;
  rawClay.scale.set(.86, .72, .82);
  rawClay.castShadow = true;
  rawClay.visible = false;
  group.add(rawClay);
  const darkClay = new THREE.MeshStandardMaterial({ color: '#9b4d33', roughness: 1 });
  // A comb-like wave band replaces the unsupported dot ornament. It is a
  // simplified traditional motif, not a claim about one potter's intention.
  for (const [baseline, phase] of [[.36, 0], [.23, .9], [.10, .3]] as const) {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 192; i++) {
      const angle = i * Math.PI * 2 / 192;
      const y = baseline + .045 * Math.sin(angle * 14 + phase);
      const radius = .98 - Math.max(0, y + .05) * .15 + .014;
      points.push(new THREE.Vector3(Math.sin(angle) * radius, y, Math.cos(angle) * radius));
    }
    const wave = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, true), 192, .009, 5, true), darkClay);
    wave.name = 'pottery-wave';
    group.add(wave);
  }
  const craftTrace = new THREE.Mesh(new THREE.SphereGeometry(.048, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe7aa' }));
  craftTrace.name = 'craft-trace';
  craftTrace.visible = false;
  group.add(craftTrace);
  return group;
}

function makeTower() {
  const group = new THREE.Group();
  const masonry = masonryTexture();
  const masonryMaterial = new THREE.MeshStandardMaterial({ map: masonry, roughness: 1 });
  const moss = new THREE.MeshStandardMaterial({ color: '#526440', roughness: 1 });
  const earth = new THREE.MeshStandardMaterial({ color: '#74694d', roughness: 1 });
  const path = new THREE.MeshStandardMaterial({ color: '#ad8762', roughness: 1 });
  const canopy = new THREE.MeshStandardMaterial({ color: '#486b50', roughness: 1 });
  const distant = new THREE.MeshStandardMaterial({ color: '#60765b', roughness: 1 });
  box(group, 7.8, .12, 7.1, 0, -1.78, -.3, earth);
  box(group, 1.45, .025, 3.3, 0, -1.7, 2.05, path);
  for (const [x, z, width, height] of [[-3.5, -2.8, 2.1, .95], [3.4, -2.65, 2.45, 1.12], [-2.1, -3.25, 2.6, .72]] as const) {
    const hill = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), distant);
    hill.position.set(x, -1.58, z);
    hill.scale.set(width, height, .8);
    group.add(hill);
  }
  for (const [x, z, scale] of [[-3, 1.1, .82], [3.15, .3, .92], [-3.1, -1.4, .68], [3.25, -1.85, .75]] as const) {
    box(group, .07 * scale, .55 * scale, .07 * scale, x, -1.45, z, stoneDark);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(1, 9, 7), canopy);
    crown.position.set(x, -1.13 + .15 * scale, z);
    crown.scale.set(.45 * scale, .42 * scale, .39 * scale);
    group.add(crown);
  }
  // A low neighboring ruin gives C1 a sense of site context. Its footprint
  // and masonry are illustrative, so it is deliberately left unnamed.
  box(group, 1.16, .18, 1.18, 2.18, -1.52, -.34, brickShade);
  box(group, .95, 1.05, .86, 2.18, -.91, -.34, masonryMaterial);
  box(group, .34, .62, .09, 2.18, -1.16, .14, stoneDark);
  for (const [x, y, width] of [[1.75, -.35, .42], [2.18, -.27, .35], [2.55, -.42, .32]] as const) box(group, width, .14, .46, x, y, -.34, masonryMaterial);
  box(group, 2.65, .22, 2.5, 0, -1.58, 0, brickShade);
  box(group, 2.45, .16, 2.3, 0, -1.39, 0, brickLight);
  box(group, 2.22, .1, 2.12, 0, -1.26, 0, brickShade);
  box(group, 1.9, 2.05, 1.75, 0, -.19, 0, masonryMaterial);
  for (const side of [-1, 1]) {
    box(group, .21, 2.22, .28, side * .84, -.19, .91, brickShade);
    box(group, .13, 1.8, .14, side * .84, -.18, 1.08, brickLight);
    box(group, .19, 2.24, .22, side * .84, -.19, -.91, brickShade);
  }
  const door = box(group, .71, 1.36, .08, 0, -.59, .94, stoneDark);
  door.material = new THREE.MeshStandardMaterial({ color: '#201c19', roughness: 1 });
  box(group, .96, .18, .26, 0, .17, 1.01, brickShade);
  box(group, .83, .12, .2, 0, .31, 1.03, brickLight);
  const lintel = box(group, .46, .29, .08, 0, .43, 1.065, brickShade);
  lintel.rotation.z = Math.PI / 4;
  for (let i = 0; i < 7; i++) {
    const x = -.66 + i * .22;
    box(group, .13, .05, .07, x, .56, .94, i % 2 ? brickShade : brickLight);
  }
  // C1 is shown in its surviving state: a broad, damaged upper mass rather
  // than an invented complete spire. Horizontal brick courses suggest scale.
  for (let tier = 0; tier < 4; tier++) {
    const width = 2.18 - tier * .11;
    const depth = 2.04 - tier * .09;
    const y = .94 + tier * .28;
    box(group, width, .14, depth, 0, y, 0, tier % 2 ? brickShade : brickLight);
    box(group, width - .1, .20, depth - .09, 0, y + .15, 0, masonryMaterial);
    for (const side of [-1, 1]) {
      box(group, .16, .11, .18, side * (width / 2 - .15), y + .08, depth / 2, brickShade);
    }
  }
  for (const [x, y, z, width] of [[-.55, 2.14, .17, .48], [.05, 2.17, -.18, .64], [.53, 2.08, .21, .38]] as const) {
    const rubble = box(group, width, .18, .45, x, y, z, masonryMaterial);
    rubble.rotation.z = x * .08;
  }
  for (const [x, z, scale] of [[-.58, .38, .16], [.08, .05, .19], [.58, -.23, .13]] as const) {
    const growth = new THREE.Mesh(new THREE.SphereGeometry(1, 7, 5), moss);
    growth.position.set(x, 2.28, z);
    growth.scale.set(scale * 2, scale * .28, scale);
    group.add(growth);
  }
  for (const [x, y, width] of [[-.66, .46, .23], [.55, .05, .14], [-.28, -.34, .18], [.67, -.72, .11]] as const) {
    const growth = new THREE.Mesh(new THREE.SphereGeometry(1, 7, 5), moss);
    growth.position.set(x, y, .99);
    growth.scale.set(width, .035, .025);
    group.add(growth);
  }
  for (const side of [-1, 1]) {
    for (let level = 0; level < 4; level++) {
      box(group, .11, .15, .12, side * (1.08 - level * .18), .97 + level * .27, 0, brickShade);
    }
  }
  for (const side of [-1, 1]) {
    const corner = box(group, .11, 1.86, .11, side * 1.02, -.13, .92, brickLight);
    corner.rotation.y = side * .03;
    for (const y of [-.91, -.54, -.17, .2, .57]) box(group, .2, .05, .17, side * 1.02, y, .98, brickShade);
  }
  for (const side of [-1, 1]) {
    box(group, .08, 1.16, .48, side * .97, -.31, -.16, brickShade);
    box(group, .1, .12, .62, side * .98, .32, -.16, brickLight);
  }
  return group;
}

export function createArtifactModel(key: JourneyKey) {
  return key === 'apsara' ? makeRelief() : key === 'pottery' ? makePottery() : makeTower();
}

export function disposeArtifactModel(group: THREE.Group) {
  group.traverse(object => {
    if (!(object instanceof THREE.Mesh)) return;
    object.geometry.dispose();
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    for (const material of materials) {
      if ((material instanceof THREE.MeshStandardMaterial || material instanceof THREE.MeshBasicMaterial) && material.map) material.map.dispose();
      if (![stone, stoneLight, stoneDark, brick, brickShade, brickLight].includes(material as THREE.MeshStandardMaterial)) material.dispose();
    }
  });
}

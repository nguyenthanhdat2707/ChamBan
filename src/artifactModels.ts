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
  context.fillStyle = '#5d3c30';
  context.fillRect(0, 0, 1024, 1024);
  const palette = ['#84523d', '#915d43', '#744934', '#a16c4d', '#75432f', '#986146'];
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
  // A photograph of one view is projected onto a shallow relief surface.
  // The generated depth is a visual reading aid, never a scan of the object.
  box(group, 3.08, 2.2, .34, 0, .08, -.12, stoneDark);
  box(group, 2.96, 2.09, .1, 0, .08, .07, stoneLight);
  const texture = new THREE.TextureLoader().load('/images/apsara-tra-kieu.jpg');
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 1.9), new THREE.MeshBasicMaterial({ map: texture, side: THREE.FrontSide }));
  face.position.set(0, .12, .143);
  face.castShadow = true;
  group.add(face);
  for (const x of [-1.51, 1.51]) box(group, .1, 2.18, .17, x, .08, .17, stone);
  for (const y of [-1.01, 1.17]) box(group, 3.08, .11, .17, 0, y, .17, stone);
  for (let i = 0; i < 17; i++) {
    const notch = box(group, .08, .025, .025, -1.36 + i * .17, -1.03, .27, i % 3 === 0 ? stoneLight : stoneDark);
    notch.rotation.z = (i % 3 - 1) * .035;
  }
  const base = box(group, 3.34, .18, .72, 0, -1.31, -.08, stoneDark);
  base.receiveShadow = true;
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
    [0, -1.48], [.36, -1.46], [.5, -1.34], [.7, -1.08], [.83, -.7], [.88, -.22],
    [.8, .22], [.65, .67], [.53, .98], [.5, 1.22], [.59, 1.35], [.58, 1.43],
    [.47, 1.43], [.43, 1.29], [.43, 1.12], [.47, .75], [.58, .3], [.65, -.2], [.64, -.8], [.35, -1.18], [0, -1.22],
  ].map(([radius, y]) => new THREE.Vector2(radius, y));
  const geometry = new THREE.LatheGeometry(profile, 96);
  const position = geometry.getAttribute('position');
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const scale = 1 + .006 * Math.sin(y * 11 + Math.atan2(z, x) * 4) + .003 * Math.sin(y * 47 + x * 15);
    position.setX(i, x * scale);
    position.setZ(i, z * scale);
  }
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({ map: clayTexture(), roughness: .98, metalness: 0, side: THREE.DoubleSide });
  const vessel = new THREE.Mesh(geometry, material);
  vessel.castShadow = true;
  vessel.receiveShadow = true;
  group.add(vessel);
  const darkClay = new THREE.MeshStandardMaterial({ color: '#713c2c', roughness: 1 });
  for (const [radius, y, thickness] of [[.58, 1.39, .025], [.77, .43, .012], [.85, -.2, .012], [.72, -.92, .014]] as const) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, thickness, 8, 96), darkClay);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    group.add(ring);
  }
  for (let j = 0; j < 28; j++) {
    const angle = j * Math.PI * 2 / 28;
    const ornament = new THREE.Mesh(new THREE.SphereGeometry(.024, 8, 6), darkClay);
    ornament.position.set(Math.sin(angle) * .815, .34 + Math.sin(angle * 3) * .013, Math.cos(angle) * .815);
    ornament.scale.set(1, .45, 1);
    group.add(ornament);
  }
  return group;
}

function makeTower() {
  const group = new THREE.Group();
  const masonry = masonryTexture();
  const masonryMaterial = new THREE.MeshStandardMaterial({ map: masonry, roughness: 1 });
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
  for (let i = 0; i < 7; i++) {
    const x = -.66 + i * .22;
    box(group, .13, .05, .07, x, .56, .94, i % 2 ? brickShade : brickLight);
  }
  for (let tier = 0; tier < 4; tier++) {
    const width = 2.2 - tier * .36;
    const depth = 2.08 - tier * .34;
    const y = .95 + tier * .27;
    box(group, width, .16, depth, 0, y, 0, tier % 2 ? brickShade : brickLight);
    box(group, width - .17, .17, depth - .16, 0, y + .15, 0, masonryMaterial);
  }
  box(group, .74, .22, .72, -.08, 2.07, 0, masonryMaterial);
  box(group, .45, .16, .5, -.2, 2.24, -.08, brickShade);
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

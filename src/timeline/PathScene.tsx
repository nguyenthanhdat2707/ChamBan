import { useEffect, useRef } from 'preact/hooks';
import * as THREE from 'three';
import type { Station } from './journeyModel';
import { controlPoints, markerPoint, pathX, roadNormal, sideFor, stationPoint, STATION_SPACING } from './pathGeometry';

type Props = {
  stations: Station[];
  current: number;
  onSelect: (index: number) => void;
  onUnavailable: () => void;
};

const statusColor = { 'needs-verification': '#e2a54a', 'cross-checked': '#5fae7d', conflict: '#d0603f' } as const;
const kindColor = { documented: '#c9a274', tradition: '#9fb4a0', 'style-date': '#b9a27c', context: '#8f948b' } as const;
const SKY = '#d5dfcf';

function makeLabel(lines: { text: string; color: string; font: string }[], width = 560): THREE.Sprite {
  const canvas = document.createElement('canvas');
  const lineHeight = 46;
  canvas.width = width;
  canvas.height = 24 + lines.length * lineHeight;
  const context = canvas.getContext('2d')!;
  context.fillStyle = 'rgba(18,58,49,.86)';
  context.beginPath();
  context.roundRect(4, 4, canvas.width - 8, canvas.height - 8, 18);
  context.fill();
  lines.forEach((line, index) => {
    context.font = line.font;
    context.fillStyle = line.color;
    context.textBaseline = 'middle';
    context.fillText(line.text, 24, 12 + lineHeight * (index + .5), canvas.width - 48);
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, depthWrite: false }));
  const scale = 3.7;
  sprite.scale.set(scale, scale * canvas.height / canvas.width, 1);
  return sprite;
}

const clip = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1)}…` : text);

export function PathScene({ stations, current, onSelect, onUnavailable }: Props) {
  const mount = useRef<HTMLDivElement>(null);
  const currentRef = useRef(current);
  const selectRef = useRef(onSelect);
  currentRef.current = current;
  selectRef.current = onSelect;
  const key = stations.map(station => station.id).join('|');

  useEffect(() => {
    const element = mount.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true }); }
    catch { onUnavailable(); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    element.appendChild(renderer.domElement);

    const count = stations.length;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(SKY);
    scene.fog = new THREE.Fog(SKY, 16, 78);
    const camera = new THREE.PerspectiveCamera(62, 1, .1, 200);
    scene.add(new THREE.HemisphereLight('#fff6df', '#56724f', 2.1));
    const sun = new THREE.DirectionalLight('#ffe8bd', 2.2);
    sun.position.set(-20, 30, 10);
    scene.add(sun);

    // Ground: flat along the road, rolling hills further out.
    const length = (count + 3) * STATION_SPACING + 90;
    const ground = new THREE.PlaneGeometry(240, length, 120, Math.round(length / 2));
    ground.rotateX(-Math.PI / 2);
    ground.translate(0, 0, -length / 2 + 40);
    const position = ground.attributes.position;
    const colors: number[] = [];
    const grass = new THREE.Color('#7f9d6a');
    const dry = new THREE.Color('#b4ab79');
    const tint = new THREE.Color();
    for (let index = 0; index < position.count; index += 1) {
      const x = position.getX(index);
      const z = position.getZ(index);
      const distance = Math.abs(x - pathX(z));
      const near = THREE.MathUtils.smoothstep(distance, 3, 16);
      const hills = 1.4 + 2.4 * (.5 + .5 * Math.sin(x * .11) * Math.cos(z * .085));
      const far = THREE.MathUtils.smoothstep(distance, 35, 80) * 9;
      position.setY(index, near * hills + far);
      tint.copy(grass).lerp(dry, .5 + .5 * Math.sin(x * .05 + z * .03));
      colors.push(tint.r, tint.g, tint.b);
    }
    ground.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    ground.computeVertexNormals();
    scene.add(new THREE.Mesh(ground, new THREE.MeshLambertMaterial({ vertexColors: true })));

    // Road ribbon following the same curve the camera walks.
    const curve = new THREE.CatmullRomCurve3(controlPoints(count).map(point => new THREE.Vector3(point.x, 0, point.z)));
    const samples = count * 24;
    const road: number[] = [];
    const roadIndex: number[] = [];
    for (let index = 0; index <= samples; index += 1) {
      const point = curve.getPoint(index / samples);
      const normal = roadNormal(point.z);
      road.push(point.x - normal.x * .95, .04, point.z - normal.z * .95, point.x + normal.x * .95, .04, point.z + normal.z * .95);
      if (index < samples) {
        const a = index * 2;
        roadIndex.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    const roadGeometry = new THREE.BufferGeometry();
    roadGeometry.setAttribute('position', new THREE.Float32BufferAttribute(road, 3));
    roadGeometry.setIndex(roadIndex);
    roadGeometry.computeVertexNormals();
    scene.add(new THREE.Mesh(roadGeometry, new THREE.MeshLambertMaterial({ color: '#dcc69f', side: THREE.DoubleSide })));

    // Trees, seeded so the landscape is identical on every visit.
    let seed = 7;
    const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const treeCount = 240;
    const crown = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 2.6, 7), new THREE.MeshLambertMaterial({ color: '#4f7350' }), treeCount);
    const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(.12, .16, .9, 5), new THREE.MeshLambertMaterial({ color: '#6b5440' }), treeCount);
    const matrix = new THREE.Matrix4();
    for (let index = 0; index < treeCount; index += 1) {
      const z = 20 - random() * ((count + 3) * STATION_SPACING + 40);
      const side = random() < .5 ? -1 : 1;
      const distance = 7 + random() * 30;
      const x = pathX(z) + side * distance;
      const size = .7 + random() * .9;
      const y = THREE.MathUtils.smoothstep(distance, 3, 16) * (1.4 + 2.4 * (.5 + .5 * Math.sin(x * .11) * Math.cos(z * .085)));
      matrix.makeScale(size, size, size).setPosition(x, y + 1.6 * size, z);
      crown.setMatrixAt(index, matrix);
      matrix.makeScale(size, size, size).setPosition(x, y + .4 * size, z);
      trunk.setMatrixAt(index, matrix);
    }
    scene.add(crown, trunk);

    // Stations: a gate per stage, a stele per event, a beacon at the end.
    const pickables: THREE.Object3D[] = [];
    const stone = new THREE.MeshLambertMaterial({ color: '#a8583b' });
    const ownedMaterials: THREE.Material[] = [stone];
    const lookTargets: THREE.Vector3[] = [];
    stations.forEach((station, index) => {
      const base = stationPoint(index);
      const normal = roadNormal(base.z);
      const yaw = Math.atan2(normal.x, normal.z);
      const group = new THREE.Group();
      group.userData.index = index;
      if (station.kind === 'gate') {
        group.position.set(base.x, 0, base.z);
        group.rotation.y = yaw;
        for (const side of [-1, 1]) {
          const pillar = new THREE.Mesh(new THREE.BoxGeometry(.55, 3.4, .55), stone);
          pillar.position.set(0, 1.7, side * 1.65);
          group.add(pillar);
        }
        const lintel = new THREE.Mesh(new THREE.BoxGeometry(.7, .5, 4.2), stone);
        lintel.position.set(0, 3.55, 0);
        group.add(lintel);
        const label = makeLabel([
          { text: `CHẶNG ${station.stageIndex + 1} / 4`, color: '#e3b783', font: '700 26px "DM Sans", system-ui, sans-serif' },
          { text: clip(station.frame.label, 30), color: '#fff5dc', font: '600 30px "DM Sans", system-ui, sans-serif' },
        ]);
        label.position.set(base.x, 4.6, base.z);
        scene.add(label);
        lookTargets.push(new THREE.Vector3(base.x, 2.4, base.z));
      } else if (station.kind === 'event') {
        const spot = markerPoint(index, sideFor(index));
        group.position.set(spot.x, 0, spot.z);
        group.rotation.y = yaw;
        const material = new THREE.MeshLambertMaterial({ color: kindColor[station.event.kind] });
        const cap = new THREE.MeshLambertMaterial({ color: statusColor[station.event.status], emissive: statusColor[station.event.status], emissiveIntensity: .35 });
        ownedMaterials.push(material, cap);
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.1, .25, .7), material);
        plinth.position.y = .12;
        const slab = new THREE.Mesh(new THREE.BoxGeometry(.75, 1.9, .26), material);
        slab.position.y = 1.2;
        const top = new THREE.Mesh(new THREE.SphereGeometry(.17, 14, 10), cap);
        top.position.y = 2.32;
        group.add(plinth, slab, top);
        const label = makeLabel([
          { text: clip(station.event.dateLabel, 34), color: '#e3b783', font: '700 26px "DM Sans", system-ui, sans-serif' },
          { text: clip(station.event.title, 32), color: '#fff5dc', font: '600 28px "DM Sans", system-ui, sans-serif' },
        ]);
        label.position.set(spot.x, 3.25, spot.z);
        scene.add(label);
        lookTargets.push(new THREE.Vector3(spot.x, 1.4, spot.z));
      } else {
        // Start lamp stands beside the road; the end beacon closes the road.
        const spot = station.kind === 'start' ? markerPoint(index, 1, 3.6) : base;
        group.position.set(spot.x, 0, spot.z);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(.18, .26, 2.4, 10), stone);
        post.position.y = 1.2;
        const glowMaterial = new THREE.MeshLambertMaterial({ color: '#ffe0a3', emissive: '#f4b860', emissiveIntensity: station.kind === 'end' ? .9 : .4 });
        ownedMaterials.push(glowMaterial);
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(.42, 18, 14), glowMaterial);
        lamp.position.y = 2.7;
        group.add(post, lamp);
        if (station.kind === 'end') {
          const label = makeLabel([{ text: '★ Bạn tiếp nối', color: '#fff5dc', font: '700 30px "DM Sans", system-ui, sans-serif' }], 360);
          label.position.set(base.x, 3.8, base.z);
          scene.add(label);
        }
        if (station.kind === 'start') {
          const ahead = stationPoint(index + 2);
          lookTargets.push(new THREE.Vector3(ahead.x, 2, ahead.z));
        } else lookTargets.push(new THREE.Vector3(base.x, 1.9, base.z));
      }
      scene.add(group);
      pickables.push(group);
    });

    // Camera walks the curve: it stands a little before station i and looks at it.
    const tFor = (index: number) => Math.max(0, (index + 1 - .62) / (count + 1));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let camT = tFor(currentRef.current);
    const look = lookTargets[currentRef.current]?.clone() ?? new THREE.Vector3();
    const pointer = { x: 0, y: 0 };
    const target = new THREE.Vector3();
    const tmp = new THREE.Vector3();

    const resize = () => {
      const width = element.clientWidth || 1;
      const height = element.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let downAt = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    };
    const onPointerDown = (event: PointerEvent) => { downAt = { x: event.clientX, y: event.clientY }; };
    const onClick = (event: MouseEvent) => {
      if (Math.hypot(event.clientX - downAt.x, event.clientY - downAt.y) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      ndc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      const hit = raycaster.intersectObjects(pickables, true)[0];
      let node: THREE.Object3D | null = hit?.object ?? null;
      while (node && node.userData.index === undefined) node = node.parent;
      if (node) selectRef.current(node.userData.index as number);
    };
    const onLeave = () => { pointer.x = 0; pointer.y = 0; };
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('click', onClick);
    renderer.domElement.addEventListener('pointerleave', onLeave);

    let frame = 0;
    let previous = performance.now();
    const tick = (now: number) => {
      const delta = Math.min(.05, (now - previous) / 1000);
      previous = now;
      const index = currentRef.current;
      const goalT = tFor(index);
      const goalLook = lookTargets[index] ?? look;
      const ease = reduceMotion ? 1 : 1 - Math.exp(-delta * 2.3);
      camT += (goalT - camT) * ease;
      look.lerp(goalLook, reduceMotion ? 1 : 1 - Math.exp(-delta * 3));
      curve.getPoint(Math.min(1, camT), tmp);
      const bob = reduceMotion ? 0 : Math.sin(now / 420) * .025 * Math.min(1, Math.abs(goalT - camT) * 60);
      camera.position.set(tmp.x, 1.72 + bob, tmp.z);
      const normal = roadNormal(tmp.z);
      const sway = reduceMotion ? 0 : 1.6;
      target.set(look.x + normal.x * pointer.x * sway, look.y - pointer.y * .6, look.z + normal.z * pointer.x * sway);
      camera.lookAt(target);
      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('click', onClick);
      renderer.domElement.removeEventListener('pointerleave', onLeave);
      scene.traverse(object => {
        const mesh = object as THREE.Mesh;
        mesh.geometry?.dispose();
        const material = (object as THREE.Sprite).material as THREE.SpriteMaterial | undefined;
        if (object instanceof THREE.Sprite && material) { material.map?.dispose(); material.dispose(); }
        else if (mesh.material && !Array.isArray(mesh.material)) mesh.material.dispose();
      });
      ownedMaterials.forEach(material => material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [key]);

  return <div class="tl-scene-mount" ref={mount} aria-hidden="true" />;
}

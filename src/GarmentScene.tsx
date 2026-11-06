import { useEffect, useRef, useState } from 'preact/hooks';
import * as THREE from 'three';
import { clothingMesh } from './garment.js';
import { spots } from './content';

export type PinPosition = { x: number; y: number; visible: boolean };
type Props = {
  onPositions: (positions: PinPosition[]) => void;
  selected: number | null;
  storyFocus?: number | null;
  view: 'front' | 'back';
  focusVersion: number;
  eraValue?: number;
  detail?: boolean;
  onBackgroundClick?: () => void;
  onSelectSpot?: (index: number) => void;
};

const contemporaryPalette: Record<string, string> = {
  '#62a632': '#b72f39', '#57962f': '#a92330', '#4d852b': '#7f202b',
  '#c96a23': '#bd6b4b', '#a84b20': '#9d4830', '#db772b': '#d58055',
  '#923d32': '#8a352e', '#e5b05a': '#e7b85d', '#f3bd65': '#e9c878',
  '#e5dfcc': '#eee9de',
};

export function GarmentScene({ onPositions, selected, storyFocus = null, view, focusVersion, eraValue = 0, detail = false, onBackgroundClick, onSelectSpot }: Props) {
  const mount = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const callback = useRef(onPositions);
  const selectedRef = useRef(selected);
  const storyFocusRef = useRef(storyFocus);
  const viewRef = useRef(view);
  const focusVersionRef = useRef(focusVersion);
  const eraValueRef = useRef(eraValue);
  const detailRef = useRef(detail);
  const backgroundClickRef = useRef(onBackgroundClick);
  callback.current = onPositions;
  selectedRef.current = selected;
  storyFocusRef.current = storyFocus;
  viewRef.current = view;
  focusVersionRef.current = focusVersion;
  eraValueRef.current = eraValue;
  detailRef.current = detail;
  backgroundClickRef.current = onBackgroundClick;

  useEffect(() => {
    const element = mount.current;
    if (!element) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, .1, 100);
    camera.position.set(0, .05, 6.8);
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch { setWebglUnavailable(true); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    element.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight('#fff5da', '#34594e', 2.3));
    const key = new THREE.DirectionalLight('#fff0c6', 2.8);
    key.position.set(-3, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#8ecfc0', 1.4);
    rim.position.set(4, 2, -3);
    scene.add(rim);
    const garment = new THREE.Group();
    const contemporaryGarment = new THREE.Group();
    const byColor = new Map<string, number[]>();
    for (const face of clothingMesh()) {
      const vertices = byColor.get(face.color) ?? [];
      vertices.push(...face.a, ...face.b, ...face.c);
      byColor.set(face.color, vertices);
    }
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.MeshStandardMaterial[] = [];
    for (const [color, vertices] of byColor) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      geometry.computeVertexNormals();
      geometries.push(geometry);
      const contemporaryGeometry = new THREE.BufferGeometry();
      contemporaryGeometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      contemporaryGeometry.computeVertexNormals();
      geometries.push(contemporaryGeometry);
      const material = new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide, roughness: .92, flatShading: true });
      const contemporaryMaterial = new THREE.MeshStandardMaterial({ color: contemporaryPalette[color] ?? color, side: THREE.DoubleSide, roughness: .92, flatShading: true });
      materials.push(material, contemporaryMaterial);
      garment.add(new THREE.Mesh(geometry, material));
      contemporaryGarment.add(new THREE.Mesh(contemporaryGeometry, contemporaryMaterial));
    }
    scene.add(garment, contemporaryGarment);

    let yaw = .12;
    let targetYaw = .12;
    let pitch = 0;
    let targetPitch = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let startX = 0;
    let startY = 0;
    let moved = false;
    let raf = 0;
    let lastPositionSignature = '';
    let lastSelected: number | null = null;
    let lastStoryFocus: number | null = null;
    let lastView: 'front' | 'back' = 'front';
    let lastFocusVersion = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const nearestYaw = (desired: number) => yaw + Math.atan2(Math.sin(desired - yaw), Math.cos(desired - yaw));
    const resize = () => {
      const { width, height } = element.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    const pointerDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      startX = event.clientX;
      startY = event.clientY;
      moved = false;
      renderer.domElement.setPointerCapture(event.pointerId);
    };
    const pointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      if (Math.abs(event.clientX - startX) + Math.abs(event.clientY - startY) > 6) moved = true;
      targetYaw += (event.clientX - lastX) * .008;
      targetPitch = THREE.MathUtils.clamp(targetPitch + (event.clientY - lastY) * .004, -.3, .3);
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const pointerUp = () => {
      if (dragging && !moved) backgroundClickRef.current?.();
      dragging = false;
    };
    const canvas = renderer.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Mô hình trang phục Chăm. Kéo chuột hoặc dùng phím mũi tên để xoay.');
    const keyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        targetYaw += event.key === 'ArrowLeft' ? -.18 : .18;
        event.preventDefault();
      }
    };
    canvas.addEventListener('pointerdown', pointerDown);
    canvas.addEventListener('pointermove', pointerMove);
    canvas.addEventListener('pointerup', pointerUp);
    canvas.addEventListener('pointercancel', pointerUp);
    canvas.addEventListener('keydown', keyDown);
    const animate = () => {
      if (selectedRef.current !== lastSelected || storyFocusRef.current !== lastStoryFocus || focusVersionRef.current !== lastFocusVersion) {
        lastSelected = selectedRef.current;
        lastStoryFocus = storyFocusRef.current;
        lastFocusVersion = focusVersionRef.current;
        const focus = lastSelected ?? lastStoryFocus;
        if (focus !== null && spots[focus]) {
          const [x, , z] = spots[focus].anchor;
          targetYaw = nearestYaw(-Math.atan2(x, z));
        } else targetYaw = nearestYaw(viewRef.current === 'front' ? 0 : Math.PI);
      }
      if (viewRef.current !== lastView) {
        lastView = viewRef.current;
        if (selectedRef.current === null && storyFocusRef.current === null) targetYaw = nearestYaw(lastView === 'front' ? 0 : Math.PI);
      }
      yaw += (targetYaw - yaw) * (reducedMotion.matches ? 1 : .105);
      pitch += (targetPitch - pitch) * (reducedMotion.matches ? 1 : .13);
      garment.rotation.y = yaw;
      garment.rotation.x = pitch;
      contemporaryGarment.rotation.copy(garment.rotation);
      const cameraFocus = selectedRef.current ?? storyFocusRef.current;
      const focusY = cameraFocus === null ? 0 : spots[cameraFocus].anchor[1] * (selectedRef.current === null ? .42 : .76);
      camera.position.z += ((selectedRef.current === null ? storyFocusRef.current === null ? 6.8 : 5.5 : detailRef.current ? 2.9 : 3.95) - camera.position.z) * (reducedMotion.matches ? 1 : .105);
      camera.position.y += (focusY - camera.position.y) * (reducedMotion.matches ? 1 : .11);
      camera.lookAt(0, camera.position.y, 0);
      const width = element.clientWidth;
      const height = element.clientHeight;
      const split = Math.round(width * (1 - THREE.MathUtils.clamp(eraValueRef.current, 0, 100) / 100));
      renderer.setScissorTest(true);
      if (split > 0) {
        garment.visible = true;
        contemporaryGarment.visible = false;
        renderer.setScissor(0, 0, split, height);
        renderer.render(scene, camera);
      }
      if (split < width) {
        garment.visible = false;
        contemporaryGarment.visible = true;
        renderer.setScissor(split, 0, width - split, height);
        renderer.render(scene, camera);
      }
      renderer.setScissorTest(false);
      const positions = spots.map(({ anchor, side }) => {
        const vector = new THREE.Vector3(...anchor).applyEuler(garment.rotation).project(camera);
        const normal = new THREE.Vector3(0, 0, side === 'front' ? 1 : -1).applyEuler(garment.rotation);
        return { x: (vector.x + 1) * width / 2, y: (1 - vector.y) * height / 2, visible: vector.z < 1 && normal.z > .12 };
      });
      const signature = positions.map(({ x, y, visible }) => `${Math.round(x)},${Math.round(y)},${visible}`).join('|');
      if (signature !== lastPositionSignature) {
        lastPositionSignature = signature;
        callback.current(positions);
      }
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', pointerDown);
      canvas.removeEventListener('pointermove', pointerMove);
      canvas.removeEventListener('pointerup', pointerUp);
      canvas.removeEventListener('pointercancel', pointerUp);
      canvas.removeEventListener('keydown', keyDown);
      geometries.forEach(geometry => geometry.dispose());
      materials.forEach(material => material.dispose());
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return <div class="webgl-mount" ref={mount} aria-label="Mô hình trang phục Chăm dựng thử, kéo để xoay">{webglUnavailable && <div class="webgl-fallback"><strong>Không mở được mô hình 3D trên trình duyệt này.</strong><p>Bạn vẫn có thể đọc từng câu chuyện và xem ảnh thật.</p>{onSelectSpot && <div>{spots.filter(spot => spot.side === view).map(spot => { const index = spots.indexOf(spot); return <button type="button" onClick={() => onSelectSpot(index)}>{spot.title} ↗</button>; })}</div>}</div>}</div>;
}

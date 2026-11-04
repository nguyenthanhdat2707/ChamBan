import { useEffect, useRef } from 'preact/hooks';
import * as THREE from 'three';
import { clothingMesh } from './garment.js';
import { spots } from './content';

export type PinPosition = { x: number; y: number; visible: boolean };
type Props = {
  onPositions: (positions: PinPosition[]) => void;
  selected: number | null;
  view: 'front' | 'back';
  focusVersion: number;
};

export function GarmentScene({ onPositions, selected, view, focusVersion }: Props) {
  const mount = useRef<HTMLDivElement>(null);
  const callback = useRef(onPositions);
  const selectedRef = useRef(selected);
  const viewRef = useRef(view);
  const focusVersionRef = useRef(focusVersion);
  callback.current = onPositions;
  selectedRef.current = selected;
  viewRef.current = view;
  focusVersionRef.current = focusVersion;

  useEffect(() => {
    const element = mount.current;
    if (!element) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, .1, 100);
    camera.position.set(0, .05, 6.8);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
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
      const material = new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide, roughness: .92, flatShading: true });
      materials.push(material);
      garment.add(new THREE.Mesh(geometry, material));
    }
    scene.add(garment);

    let yaw = .12;
    let targetYaw = .12;
    let pitch = 0;
    let targetPitch = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let raf = 0;
    let lastPositionSignature = '';
    let lastSelected: number | null = null;
    let lastView: 'front' | 'back' = 'front';
    let lastFocusVersion = 0;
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
      renderer.domElement.setPointerCapture(event.pointerId);
    };
    const pointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      targetYaw += (event.clientX - lastX) * .008;
      targetPitch = THREE.MathUtils.clamp(targetPitch + (event.clientY - lastY) * .004, -.3, .3);
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const pointerUp = () => { dragging = false; };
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
      if (selectedRef.current !== lastSelected || focusVersionRef.current !== lastFocusVersion) {
        lastSelected = selectedRef.current;
        lastFocusVersion = focusVersionRef.current;
        if (lastSelected !== null) {
          const [x, , z] = spots[lastSelected].anchor;
          targetYaw = nearestYaw(-Math.atan2(x, z));
        } else targetYaw = nearestYaw(viewRef.current === 'front' ? 0 : Math.PI);
      }
      if (viewRef.current !== lastView) {
        lastView = viewRef.current;
        if (selectedRef.current === null) targetYaw = nearestYaw(lastView === 'front' ? 0 : Math.PI);
      }
      yaw += (targetYaw - yaw) * .085;
      pitch += (targetPitch - pitch) * .13;
      garment.rotation.y = yaw;
      garment.rotation.x = pitch;
      const focusY = selectedRef.current === null ? 0 : spots[selectedRef.current].anchor[1] * .76;
      camera.position.z += ((selectedRef.current === null ? 6.8 : 4.5) - camera.position.z) * .065;
      camera.position.y += (focusY - camera.position.y) * .08;
      camera.lookAt(0, camera.position.y, 0);
      renderer.render(scene, camera);
      const width = element.clientWidth;
      const height = element.clientHeight;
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

  return <div class="webgl-mount" ref={mount} aria-label="Mô hình trang phục Chăm dựng thử, kéo để xoay" />;
}

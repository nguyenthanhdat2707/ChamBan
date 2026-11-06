import { useEffect, useRef, useState } from 'preact/hooks';
import * as THREE from 'three';
import { createArtifactModel, disposeArtifactModel } from './artifactModels';
import type { StoryJourney } from './journeyContent';

export type ArtifactPin = { x: number; y: number; visible: boolean };
type Props = {
  journey: StoryJourney;
  selected: number | null;
  storyFocus?: number | null;
  guideFocus?: boolean;
  makingStep?: number | null;
  focusVersion: number;
  onPositions: (positions: ArtifactPin[]) => void;
  onSelectBeat: (index: number) => void;
  onBackgroundClick: () => void;
};

export function ArtifactScene({ journey, selected, storyFocus = null, guideFocus = false, makingStep = null, focusVersion, onPositions, onSelectBeat, onBackgroundClick }: Props) {
  const mount = useRef<HTMLDivElement>(null);
  const [unavailable, setUnavailable] = useState(false);
  const selectedRef = useRef(selected);
  const storyFocusRef = useRef(storyFocus);
  const guideFocusRef = useRef(guideFocus);
  const makingStepRef = useRef(makingStep);
  const focusRef = useRef(focusVersion);
  const positionsRef = useRef(onPositions);
  const backgroundRef = useRef(onBackgroundClick);
  selectedRef.current = selected;
  storyFocusRef.current = storyFocus;
  guideFocusRef.current = guideFocus;
  makingStepRef.current = makingStep;
  focusRef.current = focusVersion;
  positionsRef.current = onPositions;
  backgroundRef.current = onBackgroundClick;

  useEffect(() => {
    const element = mount.current;
    if (!element) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, .1, 100);
    camera.position.set(0, .1, journey.key === 'myson' ? 8.4 : journey.key === 'apsara' ? 5.6 : 7.2);
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); }
    catch { setUnavailable(true); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    element.appendChild(renderer.domElement);
    scene.add(new THREE.HemisphereLight('#fff1d8', '#24352f', 1.7));
    const key = new THREE.DirectionalLight('#ffe3b6', 2.7);
    key.position.set(-3, 5, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -4;
    key.shadow.camera.right = 4;
    key.shadow.camera.top = 5;
    key.shadow.camera.bottom = -5;
    scene.add(key);
    const rim = new THREE.DirectionalLight('#a7c6ad', 1.5);
    rim.position.set(4, 1, -4);
    scene.add(rim);
    const fill = new THREE.PointLight('#f2ac70', 13, 10);
    fill.position.set(3, -1, 4);
    scene.add(fill);
    const model = createArtifactModel(journey.key);
    scene.add(model);
    const craftTrace = model.getObjectByName('craft-trace');
    const rawClay = model.getObjectByName('pottery-raw-clay');
    const vessel = model.getObjectByName('pottery-vessel') as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> | undefined;
    const waves = model.children.filter(child => child.name === 'pottery-wave') as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>[];
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.9, .18, 64), new THREE.MeshStandardMaterial({ color: journey.key === 'apsara' ? '#5e544a' : '#36443a', roughness: .95 }));
    pedestal.position.y = -1.85;
    pedestal.receiveShadow = true;
    if (journey.key !== 'myson') scene.add(pedestal);

    const resize = () => {
      const bounds = element.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      renderer.setSize(bounds.width, bounds.height);
      camera.aspect = bounds.width / bounds.height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();

    let yaw = journey.key === 'pottery' ? -.24 : -.12;
    let targetYaw = yaw;
    let pitch = 0;
    let targetPitch = 0;
    let lastX = 0, lastY = 0, startX = 0, startY = 0;
    let dragging = false, moved = false, raf = 0, lastSelected = -2, lastStory = -2, lastFocus = -1;
    let lastMakingStep: number | null | undefined;
    let lastMakingVersion = -1;
    let stageStart = performance.now();
    let signature = '';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const nearestYaw = (desired: number) => yaw + Math.atan2(Math.sin(desired - yaw), Math.cos(desired - yaw));
    const canvas = renderer.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', `${journey.shortName}: mô hình 3D minh họa, kéo hoặc dùng phím mũi tên để xoay`);
    const pointerDown = (event: PointerEvent) => {
      dragging = true;
      lastX = startX = event.clientX;
      lastY = startY = event.clientY;
      moved = false;
      canvas.setPointerCapture(event.pointerId);
    };
    const pointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      if (Math.abs(event.clientX - startX) + Math.abs(event.clientY - startY) > 6) moved = true;
      targetYaw += (event.clientX - lastX) * .007;
      targetPitch = THREE.MathUtils.clamp(targetPitch + (event.clientY - lastY) * .004, -.24, .24);
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const pointerUp = () => {
      if (dragging && !moved) backgroundRef.current();
      dragging = false;
    };
    const keyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        targetYaw += event.key === 'ArrowLeft' ? -.22 : .22;
        event.preventDefault();
      }
    };
    canvas.addEventListener('pointerdown', pointerDown);
    canvas.addEventListener('pointermove', pointerMove);
    canvas.addEventListener('pointerup', pointerUp);
    canvas.addEventListener('pointercancel', pointerUp);
    canvas.addEventListener('keydown', keyDown);

    const animate = () => {
      const now = performance.now();
      if (makingStepRef.current !== lastMakingStep || makingStepRef.current !== null && focusRef.current !== lastMakingVersion) {
        lastMakingStep = makingStepRef.current;
        lastMakingVersion = focusRef.current;
        stageStart = now;
      }
      const stageProgress = reducedMotion.matches ? 1 : Math.min(1, (now - stageStart) / 3000);
      if (journey.key === 'pottery') {
        const step = makingStepRef.current;
        if (rawClay) rawClay.visible = step === 0;
        if (vessel) {
          vessel.visible = step !== 0;
          vessel.material.color.set(step === 1 || step === 2 ? '#e8d4bd' : '#ffffff');
          vessel.scale.y = step === 1 ? .18 + .82 * stageProgress : 1;
          vessel.position.y = -1.45 * (1 - vessel.scale.y);
        }
        waves.forEach(wave => {
          wave.visible = step === null || step >= 2;
          const full = wave.geometry.index?.count ?? wave.geometry.getAttribute('position').count;
          wave.geometry.setDrawRange(0, step === 2 ? Math.max(6, Math.floor(full * stageProgress / 6) * 6) : full);
        });
      }
      if (craftTrace) {
        const tracing = selectedRef.current === null && (makingStepRef.current === 1 || makingStepRef.current === 2 ? stageProgress < 1 : makingStepRef.current === null && storyFocusRef.current === 1);
        craftTrace.visible = tracing;
        if (tracing) {
          const angle = makingStepRef.current === null ? now * .00042 : stageProgress * Math.PI * 2;
          const y = makingStepRef.current === 2 ? .23 + .045 * Math.sin(angle * 14) : -1.47;
          const radius = makingStepRef.current === 2 ? .98 : 1.13;
          craftTrace.position.set(Math.sin(angle) * radius, y, Math.cos(angle) * radius);
        }
      }
      if ((selectedRef.current ?? -1) !== lastSelected || (storyFocusRef.current ?? -1) !== lastStory || focusRef.current !== lastFocus) {
        lastSelected = selectedRef.current ?? -1;
        lastStory = storyFocusRef.current ?? -1;
        lastFocus = focusRef.current;
        const focus = selectedRef.current ?? storyFocusRef.current;
        const beat = focus === null ? null : journey.beats[focus];
        const focusYaw = beat ? -Math.atan2(beat.anchor[0], beat.anchor[2]) : journey.key === 'pottery' ? -.24 : -.12;
        targetYaw = nearestYaw(journey.key === 'apsara' && beat ? beat.anchor[2] < 0 ? -Math.PI : -.12 : focusYaw);
      }
      const easing = reducedMotion.matches ? 1 : .09;
      yaw += (targetYaw - yaw) * easing;
      pitch += (targetPitch - pitch) * easing;
      model.rotation.set(pitch, yaw, 0);
      const focused = selectedRef.current === null ? null : journey.beats[selectedRef.current];
      const storyTarget = storyFocusRef.current === null ? null : journey.beats[storyFocusRef.current];
      const homeZ = journey.key === 'myson' ? 8.4 : journey.key === 'apsara' ? 5.6 : 7.2;
      camera.position.z += ((focused ? journey.key === 'myson' ? 6.5 : journey.key === 'apsara' ? 4.7 : 5.2 : storyTarget ? guideFocusRef.current ? 5.65 : homeZ * .9 : homeZ) - camera.position.z) * easing;
      camera.position.y += ((focused ? focused.anchor[1] * .4 : storyTarget ? storyTarget.anchor[1] * (guideFocusRef.current ? .3 : .22) : .1) - camera.position.y) * easing;
      camera.lookAt(0, camera.position.y, 0);
      renderer.render(scene, camera);
      const width = element.clientWidth, height = element.clientHeight;
      const pins = journey.beats.map(beat => {
        const anchor = new THREE.Vector3(...beat.anchor).applyEuler(model.rotation);
        const projected = anchor.clone().project(camera);
        const normal = new THREE.Vector3(beat.anchor[0], 0, beat.anchor[2]).normalize().applyEuler(model.rotation);
        return { x: (projected.x + 1) * width / 2, y: (1 - projected.y) * height / 2, visible: projected.z < 1 && normal.z > .09 };
      });
      const nextSignature = pins.map(pin => `${Math.round(pin.x)},${Math.round(pin.y)},${pin.visible}`).join('|');
      if (nextSignature !== signature) { signature = nextSignature; positionsRef.current(pins); }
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
      disposeArtifactModel(model);
      pedestal.geometry.dispose();
      (pedestal.material as THREE.Material).dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [journey.key]);

  return <div class="artifact-webgl" ref={mount} aria-label={journey.modelLabel}>{unavailable && <div class="artifact-fallback"><img src={journey.image} alt={journey.imageAlt} /><p>Không mở được mô hình 3D. Hãy chọn một dấu vết để tiếp tục đọc.</p>{journey.beats.map((beat, index) => <button key={beat.id} type="button" onClick={() => onSelectBeat(index)}>{index + 1}. {beat.title}</button>)}</div>}</div>;
}

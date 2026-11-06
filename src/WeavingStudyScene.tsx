import { useEffect, useRef, useState } from 'preact/hooks';
import * as THREE from 'three';

export function WeavingStudyScene({ step }: { step: number }) {
  const mount = useRef<HTMLDivElement>(null);
  const stepRef = useRef(step);
  const [unavailable, setUnavailable] = useState(false);
  stepRef.current = step;

  useEffect(() => {
    const element = mount.current;
    if (!element) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, .1, 100);
    camera.position.set(0, .05, 7.5);
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch { setUnavailable(true); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    element.appendChild(renderer.domElement);
    scene.add(new THREE.HemisphereLight('#fff0ce', '#142f2b', 2.3));
    const key = new THREE.DirectionalLight('#ffe3b1', 3.2);
    key.position.set(-2, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#b8d7b9', 1.3);
    rim.position.set(3, 1, -3);
    scene.add(rim);

    const study = new THREE.Group();
    study.rotation.y = -.22;
    study.position.y = -.25;
    scene.add(study);
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const addBox = (width: number, height: number, depth: number, x: number, y: number, z: number, material: THREE.Material) => {
      const geometry = new THREE.BoxGeometry(width, height, depth);
      geometries.push(geometry);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      study.add(mesh);
      return mesh;
    };
    const wood = new THREE.MeshStandardMaterial({ color: '#835840', roughness: .92 });
    const woodEdge = new THREE.MeshStandardMaterial({ color: '#b48359', roughness: .9 });
    const warpMaterial = new THREE.MeshStandardMaterial({ color: '#e2b984', roughness: .96 });
    const weftMaterial = new THREE.MeshStandardMaterial({ color: '#a84434', roughness: .95 });
    materials.push(wood, woodEdge, warpMaterial, weftMaterial);
    addBox(3.25, .1, .16, 0, 1.3, -.15, woodEdge);
    addBox(3.25, .1, .16, 0, -1.4, -.15, woodEdge);
    addBox(.11, 2.8, .18, -1.62, -.05, -.15, wood);
    addBox(.11, 2.8, .18, 1.62, -.05, -.15, wood);
    const warp: THREE.Mesh[] = [];
    for (let i = 0; i < 17; i++) {
      const geometry = new THREE.CylinderGeometry(.012, .012, 2.62, 7);
      geometries.push(geometry);
      const thread = new THREE.Mesh(geometry, warpMaterial);
      thread.position.set(-1.38 + i * .1725, -.05, i % 2 ? .045 : -.035);
      study.add(thread);
      warp.push(thread);
    }
    const wefts: THREE.Mesh[] = [];
    for (let row = 0; row < 12; row++) {
      const points: THREE.Vector3[] = [];
      for (let i = 0; i < 17; i++) points.push(new THREE.Vector3(-1.38 + i * .1725, -.96 + row * .17, (i + row) % 2 ? .075 : -.065));
      const geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 96, .018, 5, false);
      geometries.push(geometry);
      const thread = new THREE.Mesh(geometry, weftMaterial);
      study.add(thread);
      wefts.push(thread);
    }
    const shuttle = addBox(.32, .085, .18, -1.1, -.96, .25, woodEdge);
    const fabricCanvas = document.createElement('canvas');
    fabricCanvas.width = 256;
    fabricCanvas.height = 256;
    const context = fabricCanvas.getContext('2d');
    if (context) {
      context.fillStyle = '#a24434'; context.fillRect(0, 0, 256, 256);
      context.strokeStyle = '#c36b4a'; context.lineWidth = 1;
      for (let x = 0; x < 256; x += 8) { context.beginPath(); context.moveTo(x, 0); context.lineTo(x, 256); context.stroke(); }
      context.strokeStyle = '#793927';
      for (let y = 0; y < 256; y += 8) { context.beginPath(); context.moveTo(0, y); context.lineTo(256, y); context.stroke(); }
      context.fillStyle = '#d5a66b'; context.fillRect(15, 0, 5, 256); context.fillRect(236, 0, 5, 256);
    }
    const fabricTexture = new THREE.CanvasTexture(fabricCanvas);
    fabricTexture.colorSpace = THREE.SRGBColorSpace;
    const fabricMaterial = new THREE.MeshStandardMaterial({ map: fabricTexture, roughness: .98, side: THREE.DoubleSide });
    materials.push(fabricMaterial);
    const fabricGeometry = new THREE.PlaneGeometry(2.76, 1.88, 8, 8);
    geometries.push(fabricGeometry);
    const fabric = new THREE.Mesh(fabricGeometry, fabricMaterial);
    fabric.position.set(0, -.51, .13);
    study.add(fabric);

    const resize = () => {
      const bounds = element.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      camera.aspect = bounds.width / bounds.height;
      camera.updateProjectionMatrix();
      renderer.setSize(bounds.width, bounds.height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let dragging = false, lastX = 0, yaw = -.22, targetYaw = -.22, raf = 0;
    let lastStep = -1, stageStart = performance.now();
    const canvas = renderer.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Nghiên cứu 3D minh họa sợi dọc, sợi ngang và mặt vải; kéo hoặc dùng phím mũi tên để xoay');
    const down = (event: PointerEvent) => { dragging = true; lastX = event.clientX; canvas.setPointerCapture(event.pointerId); };
    const move = (event: PointerEvent) => { if (dragging) { targetYaw = THREE.MathUtils.clamp(targetYaw + (event.clientX - lastX) * .006, -.7, .7); lastX = event.clientX; } };
    const up = () => { dragging = false; };
    const keyDown = (event: KeyboardEvent) => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { targetYaw = THREE.MathUtils.clamp(targetYaw + (event.key === 'ArrowLeft' ? -.15 : .15), -.7, .7); event.preventDefault(); } };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('keydown', keyDown);
    const animate = () => {
      const stage = stepRef.current;
      const now = performance.now();
      if (stage !== lastStep) { lastStep = stage; stageStart = now; }
      const cycle = reducedMotion.matches ? 1 : Math.min(1, (now - stageStart) / 3200);
      wefts.forEach((thread, index) => { thread.visible = stage === 1 && (reducedMotion.matches || index / wefts.length <= cycle); });
      warp.forEach(thread => { thread.visible = stage !== 2; });
      shuttle.visible = stage === 1 && !reducedMotion.matches && cycle < 1;
      shuttle.position.x = -1.25 + cycle * 2.5;
      shuttle.position.y = -.96 + Math.floor(cycle * wefts.length) * .17;
      fabric.visible = stage === 2;
      yaw += (targetYaw - yaw) * (reducedMotion.matches ? 1 : .12);
      study.rotation.y = yaw;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      canvas.removeEventListener('keydown', keyDown);
      geometries.forEach(item => item.dispose());
      materials.forEach(item => item.dispose());
      fabricTexture.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return <div class="weaving-study-scene" ref={mount} aria-label="Mô hình 3D minh họa cấu trúc sợi">{unavailable && <div class="webgl-fallback"><strong>Không mở được hoạt họa 3D.</strong><p>Các bước và tư liệu vẫn đọc được ở bảng bên phải.</p></div>}</div>;
}

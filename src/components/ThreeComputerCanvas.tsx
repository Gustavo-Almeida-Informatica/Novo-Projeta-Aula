import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Eye, Layers, RotateCcw, Play, Pause, ZoomIn, Info } from 'lucide-react';

interface ThreeComputerCanvasProps {
  onSelectComponent?: (componentName: string) => void;
  accentColor?: string;
}

export const ThreeComputerCanvas: React.FC<ThreeComputerCanvasProps> = ({
  onSelectComponent,
  accentColor = '#ff6b00'
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [isExploded, setIsExploded] = useState<boolean>(false);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const [activePart, setActivePart] = useState<string>('Visão Geral do Sistema');

  // Three.js internal references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const componentsGroupRef = useRef<THREE.Group | null>(null);
  const partsMapRef = useRef<{ [key: string]: THREE.Object3D }>({});
  const initialPositionsRef = useRef<{ [key: string]: THREE.Vector3 }>({});
  const explodedPositionsRef = useRef<{ [key: string]: THREE.Vector3 }>({});
  const animationFrameIdRef = useRef<number | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const previousMousePositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.fog = new THREE.FogExp2(0x0a0c10, 0.04);

    // 2. Camera setup
    const width = container.clientWidth;
    const height = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(4.5, 3.5, 5.5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;
    container.replaceChildren(renderer.domElement);

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const primaryLight = new THREE.PointLight(0xff6b00, 4, 15);
    primaryLight.position.set(3, 4, 2);
    primaryLight.castShadow = true;
    scene.add(primaryLight);

    const cyanRimLight = new THREE.PointLight(0x00f0ff, 3, 15);
    cyanRimLight.position.set(-3, -2, -3);
    scene.add(cyanRimLight);

    const directionalKey = new THREE.DirectionalLight(0xffb693, 1.2);
    directionalKey.position.set(0, 8, 4);
    scene.add(directionalKey);

    // Grid Floor
    const gridHelper = new THREE.GridHelper(12, 24, 0xff6b00, 0x1f232b);
    gridHelper.position.y = -1.2;
    scene.add(gridHelper);

    // 5. Build Computer Hierarchy
    const computerRoot = new THREE.Group();
    componentsGroupRef.current = computerRoot;
    scene.add(computerRoot);

    const partsMap: { [key: string]: THREE.Object3D } = {};
    const initPos: { [key: string]: THREE.Vector3 } = {};
    const explPos: { [key: string]: THREE.Vector3 } = {};

    // Base Materials
    const pcbMat = new THREE.MeshStandardMaterial({
      color: 0x14171d,
      roughness: 0.4,
      metalness: 0.3
    });

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x222630,
      roughness: 0.3,
      metalness: 0.8
    });

    const orangeGlowMat = new THREE.MeshStandardMaterial({
      color: 0xff6b00,
      emissive: 0xff4800,
      emissiveIntensity: 0.8,
      roughness: 0.2
    });

    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00a9b4,
      emissiveIntensity: 0.6,
      roughness: 0.2
    });

    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xd97736,
      roughness: 0.25,
      metalness: 0.85
    });

    // 5.1 Motherboard (PCB)
    const mbGroup = new THREE.Group();
    mbGroup.name = 'Placa-Mãe (Motherboard ATX)';
    const pcbGeo = new THREE.BoxGeometry(3.2, 0.08, 3.8);
    const pcbMesh = new THREE.Mesh(pcbGeo, pcbMat);
    pcbMesh.receiveShadow = true;
    mbGroup.add(pcbMesh);

    // Circuit trace inlays on Motherboard
    const traceGeo = new THREE.PlaneGeometry(3.0, 3.6);
    const traceMat = new THREE.MeshBasicMaterial({
      color: 0xff6b00,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const traceMesh = new THREE.Mesh(traceGeo, traceMat);
    traceMesh.rotation.x = -Math.PI / 2;
    traceMesh.position.y = 0.045;
    mbGroup.add(traceMesh);

    // Motherboard VRM heatsink
    const vrmGeo = new THREE.BoxGeometry(0.5, 0.35, 1.4);
    const vrmMesh = new THREE.Mesh(vrmGeo, darkMetalMat);
    vrmMesh.position.set(-1.0, 0.2, 0.4);
    mbGroup.add(vrmMesh);

    computerRoot.add(mbGroup);
    partsMap['Motherboard'] = mbGroup;
    initPos['Motherboard'] = new THREE.Vector3(0, 0, 0);
    explPos['Motherboard'] = new THREE.Vector3(0, -0.6, 0);

    // 5.2 CPU Socket & CPU Die
    const cpuGroup = new THREE.Group();
    cpuGroup.name = 'Processador (CPU 3nm & Soquete)';
    const socketGeo = new THREE.BoxGeometry(0.9, 0.1, 0.9);
    const socketMesh = new THREE.Mesh(socketGeo, darkMetalMat);
    cpuGroup.add(socketMesh);

    const ihsGeo = new THREE.BoxGeometry(0.75, 0.12, 0.75);
    const ihsMesh = new THREE.Mesh(ihsGeo, copperMat);
    ihsMesh.position.y = 0.08;
    cpuGroup.add(ihsMesh);

    const cpuCoreGlow = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.02, 0.4),
      orangeGlowMat
    );
    cpuCoreGlow.position.y = 0.15;
    cpuGroup.add(cpuCoreGlow);

    cpuGroup.position.set(-0.2, 0.1, 0.4);
    computerRoot.add(cpuGroup);
    partsMap['CPU'] = cpuGroup;
    initPos['CPU'] = new THREE.Vector3(-0.2, 0.1, 0.4);
    explPos['CPU'] = new THREE.Vector3(-0.2, 0.9, 0.4);

    // 5.3 Cooler (AIO Water Cooler Pump Block with Fan)
    const coolerGroup = new THREE.Group();
    coolerGroup.name = 'Cooler e Sistema Térmico (AIO 360mm)';
    const pumpGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.35, 24);
    const pumpMesh = new THREE.Mesh(pumpGeo, darkMetalMat);
    coolerGroup.add(pumpMesh);

    const pumpRingGeo = new THREE.TorusGeometry(0.4, 0.04, 16, 32);
    const pumpRingMesh = new THREE.Mesh(pumpRingGeo, orangeGlowMat);
    pumpRingMesh.rotation.x = Math.PI / 2;
    pumpRingMesh.position.y = 0.18;
    coolerGroup.add(pumpRingMesh);

    // Coolant tubes
    const tubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.25, 0.1, 0),
      new THREE.Vector3(0.8, 0.5, -0.2),
      new THREE.Vector3(1.3, 0.7, -0.8)
    ]);
    const tubeGeo = new THREE.TubeGeometry(tubeCurve, 20, 0.05, 8, false);
    const tubeMesh = new THREE.Mesh(tubeGeo, darkMetalMat);
    coolerGroup.add(tubeMesh);

    coolerGroup.position.set(-0.2, 0.4, 0.4);
    computerRoot.add(coolerGroup);
    partsMap['Cooler'] = coolerGroup;
    initPos['Cooler'] = new THREE.Vector3(-0.2, 0.4, 0.4);
    explPos['Cooler'] = new THREE.Vector3(-0.2, 1.8, 0.4);

    // 5.4 RAM Modules (DDR5 Dual Channel)
    const ramGroup = new THREE.Group();
    ramGroup.name = 'Memória RAM (DDR5 7200MHz Dual Channel)';
    for (let i = 0; i < 2; i++) {
      const stickGroup = new THREE.Group();
      const ramBodyGeo = new THREE.BoxGeometry(0.08, 0.5, 1.4);
      const ramBody = new THREE.Mesh(ramBodyGeo, darkMetalMat);
      stickGroup.add(ramBody);

      const ramRgbGeo = new THREE.BoxGeometry(0.09, 0.08, 1.35);
      const ramRgb = new THREE.Mesh(ramRgbGeo, orangeGlowMat);
      ramRgb.position.y = 0.26;
      stickGroup.add(ramRgb);

      stickGroup.position.set(0.65 + i * 0.22, 0.3, 0.4);
      ramGroup.add(stickGroup);
    }
    computerRoot.add(ramGroup);
    partsMap['RAM'] = ramGroup;
    initPos['RAM'] = new THREE.Vector3(0, 0, 0);
    explPos['RAM'] = new THREE.Vector3(0.8, 0.8, 0);

    // 5.5 M.2 NVMe SSD
    const ssdGroup = new THREE.Group();
    ssdGroup.name = 'Armazenamento SSD M.2 (NVMe Gen 5)';
    const ssdGeo = new THREE.BoxGeometry(0.4, 0.08, 1.0);
    const ssdMesh = new THREE.Mesh(ssdGeo, darkMetalMat);
    ssdGroup.add(ssdMesh);

    const ssdHeatsinkFins = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.05, 0.9),
      cyanGlowMat
    );
    ssdHeatsinkFins.position.y = 0.06;
    ssdGroup.add(ssdHeatsinkFins);

    ssdGroup.position.set(-0.2, 0.1, -0.6);
    computerRoot.add(ssdGroup);
    partsMap['SSD'] = ssdGroup;
    initPos['SSD'] = new THREE.Vector3(-0.2, 0.1, -0.6);
    explPos['SSD'] = new THREE.Vector3(-0.2, 0.5, -1.2);

    // 5.6 GPU (Graphics Processing Unit with Fan Shroud)
    const gpuGroup = new THREE.Group();
    gpuGroup.name = 'Placa de Vídeo (GPU GeForce RTX 4090 / 5090)';
    const gpuShroudGeo = new THREE.BoxGeometry(2.8, 0.75, 1.1);
    const gpuShroud = new THREE.Mesh(gpuShroudGeo, darkMetalMat);
    gpuGroup.add(gpuShroud);

    // Dual fans
    for (let f = 0; f < 2; f++) {
      const fanGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.08, 16);
      const fanMesh = new THREE.Mesh(fanGeo, pcbMat);
      fanMesh.position.set(-0.65 + f * 1.3, -0.34, 0);
      fanMesh.rotation.x = Math.PI / 2;
      gpuGroup.add(fanMesh);
    }

    // Glowing Logo
    const gpuLogo = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.12, 0.02),
      orangeGlowMat
    );
    gpuLogo.position.set(0, 0.15, 0.56);
    gpuGroup.add(gpuLogo);

    gpuGroup.position.set(-0.2, 0.5, -1.25);
    computerRoot.add(gpuGroup);
    partsMap['GPU'] = gpuGroup;
    initPos['GPU'] = new THREE.Vector3(-0.2, 0.5, -1.25);
    explPos['GPU'] = new THREE.Vector3(-0.2, 1.2, -2.1);

    // 5.7 Power Supply (PSU 1000W)
    const psuGroup = new THREE.Group();
    psuGroup.name = 'Fonte de Alimentação (PSU ATX 3.1 1000W)';
    const psuBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 1.0, 1.5),
      darkMetalMat
    );
    psuGroup.add(psuBox);

    const psuGrill = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.45, 0.05, 16),
      orangeGlowMat
    );
    psuGrill.position.set(0, 0.51, 0);
    psuGroup.add(psuGrill);

    psuGroup.position.set(1.4, -0.4, -1.0);
    computerRoot.add(psuGroup);
    partsMap['PSU'] = psuGroup;
    initPos['PSU'] = new THREE.Vector3(1.4, -0.4, -1.0);
    explPos['PSU'] = new THREE.Vector3(2.4, -0.4, -1.5);

    // 5.8 Floating Holographic Telemetry Rings (Quantum/Cyber vibe)
    const holoRingGeo = new THREE.RingGeometry(2.4, 2.45, 48);
    const holoRingMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35
    });
    const holoRing = new THREE.Mesh(holoRingGeo, holoRingMat);
    holoRing.rotation.x = Math.PI / 2;
    holoRing.position.y = 1.0;
    computerRoot.add(holoRing);

    // Store references
    partsMapRef.current = partsMap;
    initialPositionsRef.current = initPos;
    explodedPositionsRef.current = explPos;

    // 6. Raycaster for clicking / hover on parts
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(computerRoot.children, true);

      if (intersects.length > 0) {
        let obj: THREE.Object3D | null = intersects[0].object;
        while (obj && obj.parent && obj.parent !== computerRoot) {
          obj = obj.parent;
        }
        if (obj && obj.name) {
          setHoveredPart(obj.name);
          container.style.cursor = 'pointer';
          return;
        }
      }
      setHoveredPart(null);
      container.style.cursor = 'grab';
    };

    const handlePointerDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
      container.style.cursor = 'grabbing';

      // Raycast click
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(computerRoot.children, true);

      if (intersects.length > 0) {
        let obj: THREE.Object3D | null = intersects[0].object;
        while (obj && obj.parent && obj.parent !== computerRoot) {
          obj = obj.parent;
        }
        if (obj && obj.name) {
          setActivePart(obj.name);
          if (onSelectComponent) onSelectComponent(obj.name);
        }
      }
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
      container.style.cursor = 'grab';
    };

    const handleWindowPointerMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - previousMousePositionRef.current.x;
      const deltaY = e.clientY - previousMousePositionRef.current.y;

      computerRoot.rotation.y += deltaX * 0.007;
      computerRoot.rotation.x += deltaY * 0.005;

      // Clamp x rotation to avoid flipping upside down
      computerRoot.rotation.x = Math.max(-0.6, Math.min(0.8, computerRoot.rotation.x));

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    container.addEventListener('mousemove', handlePointerMove);
    container.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mouseup', handlePointerUp);
    window.addEventListener('mousemove', handleWindowPointerMove);

    // 7. Animation loop
    let clock = new THREE.Clock();
    const animate = () => {
      animationFrameIdRef.current = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Continuous subtle rotation if auto-rotate is on and not dragging
      if (!isDraggingRef.current && isAutoRotating) {
        computerRoot.rotation.y += 0.004;
      }

      // Rotate holo ring
      holoRing.rotation.z += 0.01;
      holoRing.scale.setScalar(1 + Math.sin(elapsedTime * 2) * 0.04);

      // Float effect for pump ring
      pumpRingMesh.scale.setScalar(1 + Math.sin(elapsedTime * 3) * 0.06);

      // Light breathing effect
      primaryLight.intensity = 3.5 + Math.sin(elapsedTime * 2) * 0.8;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Resize Listener
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mouseup', handlePointerUp);
      window.removeEventListener('mousemove', handleWindowPointerMove);
      container.removeEventListener('mousemove', handlePointerMove);
      container.removeEventListener('mousedown', handlePointerDown);

      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      renderer.dispose();
    };
  }, [isAutoRotating, onSelectComponent]);

  // Wireframe toggle effect
  useEffect(() => {
    if (!sceneRef.current) return;
    sceneRef.current.traverse((node) => {
      if ((node as THREE.Mesh).isMesh) {
        const mesh = node as THREE.Mesh;
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => {
            if ('wireframe' in m) {
              (m as THREE.MeshStandardMaterial).wireframe = isWireframe;
            }
          });
        } else if (mesh.material && 'wireframe' in mesh.material) {
          (mesh.material as THREE.MeshStandardMaterial).wireframe = isWireframe;
        }
      }
    });
  }, [isWireframe]);

  // Exploded view animation effect
  useEffect(() => {
    const parts = partsMapRef.current;
    const targetMap = isExploded ? explodedPositionsRef.current : initialPositionsRef.current;

    let startTime: number | null = null;
    const duration = 600; // ms

    const startPositions: { [key: string]: THREE.Vector3 } = {};
    Object.keys(parts).forEach((key) => {
      startPositions[key] = parts[key].position.clone();
    });

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      Object.keys(parts).forEach((key) => {
        const start = startPositions[key];
        const target = targetMap[key];
        if (start && target) {
          parts[key].position.lerpVectors(start, target, eased);
        }
      });

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [isExploded]);

  // Reset Camera View
  const handleResetCamera = () => {
    if (componentsGroupRef.current) {
      componentsGroupRef.current.rotation.set(0.15, 0, 0);
    }
    if (cameraRef.current) {
      cameraRef.current.position.set(4.5, 3.5, 5.5);
      cameraRef.current.lookAt(0, 0, 0);
    }
  };

  return (
    <div className="relative w-full h-[420px] md:h-[520px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#11141c] via-[#0c0e13] to-[#08090d] border border-[#ff6b00]/25 shadow-[0_0_35px_rgba(0,0,0,0.8)] select-none">
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab" />

      {/* Top HUD Overlay */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
        <div className="flex items-center gap-2 bg-[#0A0C10]/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#ff6b00]/30 shadow-md">
          <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-ping" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#ff6b00] font-bold">
            CHASSI 3D INTERATIVO // WEBGPU ENGINE
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-[#0A0C10]/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-[#8A94A6]">
          <span className="text-[#00F0FF]">FPS: 60</span>
          <span>•</span>
          <span>VOXEL: 4K HDR</span>
          <span>•</span>
          <span className="text-[#10B981]">RENDER: OK</span>
        </div>
      </div>

      {/* Hovered / Active Component Inspector Bar */}
      <div className="absolute top-16 left-4 bg-[#0A0C10]/90 backdrop-blur-md p-3 rounded-xl border border-[#ff6b00]/35 max-w-sm shadow-xl pointer-events-auto transition-all duration-300">
        <div className="flex items-center gap-2 text-xs font-mono text-[#8A94A6] mb-1">
          <Info className="w-3.5 h-3.5 text-[#ff6b00]" />
          <span>COMPONENTE SELECIONADO</span>
        </div>
        <div className="font-heading text-sm md:text-base font-bold text-[#F4F6FB] flex items-center gap-2">
          <span>{hoveredPart || activePart}</span>
        </div>
        <div className="text-[11px] text-[#8A94A6] mt-1 font-sans">
          {hoveredPart ? 'Clique para inspecionar especificações' : 'Arraste com o mouse para girar 360° ou use os botões abaixo.'}
        </div>
      </div>

      {/* Bottom Controls Strip */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 z-10 pointer-events-auto">
        <div className="flex items-center gap-1.5 bg-[#0A0C10]/90 backdrop-blur-md p-1.5 rounded-xl border border-[#ff6b00]/25 shadow-lg">
          {/* Wireframe Button */}
          <button
            onClick={() => setIsWireframe(!isWireframe)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
              isWireframe
                ? 'bg-[#ff6b00] text-black font-bold shadow-[0_0_15px_rgba(255,107,0,0.5)]'
                : 'text-[#8A94A6] hover:text-[#F4F6FB] hover:bg-white/5'
            }`}
            title="Alternar Modo Wireframe Cibernético"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Wireframe</span>
          </button>

          {/* Exploded View Button */}
          <button
            onClick={() => setIsExploded(!isExploded)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
              isExploded
                ? 'bg-[#00F0FF] text-black font-bold shadow-[0_0_15px_rgba(0,240,255,0.5)]'
                : 'text-[#8A94A6] hover:text-[#F4F6FB] hover:bg-white/5'
            }`}
            title="Visão Explodida dos Componentes"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Explodir Peças</span>
          </button>

          {/* Auto Rotate Toggle */}
          <button
            onClick={() => setIsAutoRotating(!isAutoRotating)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
              isAutoRotating
                ? 'bg-[#ff6b00]/20 text-[#ff6b00] border border-[#ff6b00]/40'
                : 'text-[#8A94A6] hover:text-[#F4F6FB] hover:bg-white/5'
            }`}
            title="Pausar ou Continuar Giro Automático"
          >
            {isAutoRotating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isAutoRotating ? 'Pausar' : 'Girar'}</span>
          </button>

          {/* Reset Camera */}
          <button
            onClick={handleResetCamera}
            className="p-1.5 rounded-lg text-[#8A94A6] hover:text-[#F4F6FB] hover:bg-white/5 transition-all"
            title="Resetar Câmera"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Legend Indicator */}
        <div className="hidden md:flex items-center gap-4 bg-[#0A0C10]/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-xs font-mono text-[#8A94A6]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#ff6b00]" /> CPU & VRM
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#00F0FF]" /> SSD & Barramentos
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#222630] border border-white/30" /> GPU & Chassi
          </span>
        </div>
      </div>
    </div>
  );
};

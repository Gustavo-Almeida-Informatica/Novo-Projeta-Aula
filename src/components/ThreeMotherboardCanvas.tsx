import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { 
  Eye, 
  RotateCcw, 
  Play, 
  Pause, 
  Crosshair, 
  Cpu, 
  ZoomIn, 
  ZoomOut, 
  Layers, 
  Sparkles,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';

export interface MotherboardHotspot {
  id: string;
  name: string;
  category: string;
  position: [number, number, number];
  specs: string;
  description: string;
  warning: string;
}

export const MOTHERBOARD_HOTSPOTS: MotherboardHotspot[] = [
  {
    id: 'socket',
    name: 'Soquete da CPU (LGA 1700 / AM5)',
    category: 'Processamento Central',
    position: [-0.4, 0.28, 0.6],
    specs: '1.700+ Pinos Banhados a Ouro • Alavanca de Aço Inox',
    description: 'Interface de altíssima densidade onde o processador se conecta diretamente aos barramentos de memória RAM e linhas PCIe de baixíssima latência.',
    warning: 'Nunca toque nos pinos do soquete! Uma leve pressão acidental pode entortá-los permanentemente.'
  },
  {
    id: 'vrm',
    name: 'Módulo VRM & Dissipadores de Potência',
    category: 'Alimentação Elétrica',
    position: [-1.15, 0.48, 0.6],
    specs: '24+2 Fases Digitais • Power Stages 105A • Aletas de Alumínio & Heatpipe',
    description: 'Módulo Regulador de Voltagem responsável por converter com precisão milimétrica os 12V da fonte para a voltagem ultrabaixa (~1.2V) exigida pela CPU.',
    warning: 'Mantenha bom fluxo de ar no gabinete para que os dissipadores de alumínio do VRM não excedam 85°C sob carga contínua.'
  },
  {
    id: 'ram_slots',
    name: 'Slots DIMM de Memória RAM DDR5',
    category: 'Memória de Trabalho',
    position: [0.75, 0.38, 0.6],
    specs: '4x Slots DDR5 • Até 192 GB • 8000+ MHz (Dual Channel)',
    description: 'Barramentos Dual-Channel reforçados com travas plásticas superiores e blindagem anti-interferência eletromagnética.',
    warning: 'Ao usar 2 pentes de RAM, instale nos slots prioritários 2 e 4 (A2 e B2) para ativar o modo Dual-Channel.'
  },
  {
    id: 'pcie_slot',
    name: 'Slot Principal PCIe 5.0 x16 Blindado',
    category: 'Placa de Vídeo (GPU)',
    position: [-0.1, 0.22, -0.6],
    specs: 'PCIe Gen 5 x16 • 64 GB/s Largura de Banda • SafeSlot Metálico',
    description: 'Slot de expansão reforçado com aço inoxidável soldado no PCB para sustentar com segurança placas de vídeo pesadas.',
    warning: 'Pressione com firmeza até ouvir o "click" da trava plástica antes de parafusar a placa de vídeo no gabinete.'
  },
  {
    id: 'm2_ssd',
    name: 'Slots M.2 NVMe PCIe 5.0 com Dissipador',
    category: 'Armazenamento de Alta Velocidade',
    position: [-0.1, 0.22, 0.0],
    specs: 'PCIe 5.0 x4 • 14.500 MB/s • Dissipador Grosso de Alumínio',
    description: 'Localização privilegiada mais próxima da CPU para menor latência de carregamento de jogos e transferência de arquivos.',
    warning: 'Retire a película plástica protetora do thermal pad antes de recolocar o dissipador de alumínio!'
  },
  {
    id: 'chipset',
    name: 'Chipset do Sistema & Hub I/O',
    category: 'Controlador de I/O',
    position: [0.8, 0.32, -1.0],
    specs: 'Chipset Z790 / X870 • Barramento DMI 4.0 x8 • USB4 & Wi-Fi 7',
    description: 'Controlador central que gerencia portas USB, SATA, som onboard, rede LAN e os slots secundários da placa.',
    warning: 'O dissipador do chipset aquece durante transferências massivas contínuas de arquivos.'
  },
  {
    id: 'rear_io',
    name: 'Painel Traseiro Integrado (Rear I/O)',
    category: 'Conectividade Externa',
    position: [-1.65, 0.52, 0.6],
    specs: 'USB-C 40Gbps • Wi-Fi 7 • LAN 2.5GbE • Botão BIOS Flashback',
    description: 'Espelho traseiro pré-instalado com proteção eletrostática integrada e saídas de áudio banhadas a ouro.',
    warning: 'O botão BIOS Flashback permite atualizar a BIOS com um pendrive mesmo sem memória ou processador instalados.'
  }
];

interface ThreeMotherboardCanvasProps {
  onSelectComponent?: (name: string) => void;
}

export const ThreeMotherboardCanvas: React.FC<ThreeMotherboardCanvasProps> = ({
  onSelectComponent
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedHotspot, setSelectedHotspot] = useState<MotherboardHotspot>(MOTHERBOARD_HOTSPOTS[0]);
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  // Three.js internal references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const boardGroupRef = useRef<THREE.Group | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const previousMousePositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const animFrameIdRef = useRef<number | null>(null);
  const hotspotMeshesRef = useRef<THREE.Mesh[]>([]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.fog = new THREE.FogExp2(0x0a0a0c, 0.045);

    // 2. Camera setup
    const width = container.clientWidth;
    const height = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 4.4, 5.0);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // 3. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;
    container.replaceChildren(renderer.domElement);

    // 4. Lighting setup (Warm Orange & Cyber Cyan accents)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const warmOrangeLight = new THREE.PointLight(0xff7700, 4.8, 20);
    warmOrangeLight.position.set(3, 4, 3);
    warmOrangeLight.castShadow = true;
    scene.add(warmOrangeLight);

    const cyanRimLight = new THREE.PointLight(0x00f0ff, 3.2, 18);
    cyanRimLight.position.set(-3.5, 2.5, -2.5);
    scene.add(cyanRimLight);

    const directionalTop = new THREE.DirectionalLight(0xffedd5, 1.3);
    directionalTop.position.set(0, 7, 2);
    scene.add(directionalTop);

    // Ground Grid Workbench (Matching Projeta Aula dark warm grid)
    const grid = new THREE.GridHelper(16, 32, 0xff7700, 0x1f232b);
    grid.position.y = -0.7;
    scene.add(grid);

    // 5. Build Procedural Motherboard
    const boardGroup = new THREE.Group();
    boardGroupRef.current = boardGroup;
    boardGroup.rotation.set(0.2, 0.2, 0);
    scene.add(boardGroup);

    // Materials
    const pcbMaterial = new THREE.MeshStandardMaterial({
      color: 0x111318,
      roughness: 0.35,
      metalness: 0.25
    });

    const brushedMetalMat = new THREE.MeshStandardMaterial({
      color: 0x222630,
      roughness: 0.22,
      metalness: 0.88
    });

    const goldContactMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.2,
      metalness: 0.95
    });

    const warmOrangeGlowMat = new THREE.MeshStandardMaterial({
      color: 0xff7700,
      emissive: 0xff5500,
      emissiveIntensity: 0.9,
      roughness: 0.2
    });

    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00a9b4,
      emissiveIntensity: 0.7,
      roughness: 0.2
    });

    // 5.1 Main ATX PCB
    const pcbGeo = new THREE.BoxGeometry(3.6, 0.08, 4.2);
    const pcbMesh = new THREE.Mesh(pcbGeo, pcbMaterial);
    pcbMesh.receiveShadow = true;
    boardGroup.add(pcbMesh);

    // Gold screw holes around perimeter
    const holeCoords = [
      [-1.6, 1.9], [0, 1.9], [1.6, 1.9],
      [-1.6, 0], [1.6, 0],
      [-1.6, -1.9], [0, -1.9], [1.6, -1.9]
    ];
    holeCoords.forEach(([x, z]) => {
      const ringGeo = new THREE.RingGeometry(0.04, 0.085, 16);
      const ringMesh = new THREE.Mesh(ringGeo, goldContactMat);
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.set(x * 0.95, 0.045, z * 0.95);
      boardGroup.add(ringMesh);
    });

    // PCB Copper Circuit Traces
    const tracePlaneGeo = new THREE.PlaneGeometry(3.4, 4.0);
    const traceMat = new THREE.MeshBasicMaterial({
      color: 0xff7700,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const tracePlane = new THREE.Mesh(tracePlaneGeo, traceMat);
    tracePlane.rotation.x = -Math.PI / 2;
    tracePlane.position.y = 0.045;
    boardGroup.add(tracePlane);

    // Audio Isolation Trace
    const audioLine = new THREE.Mesh(
      new THREE.PlaneGeometry(0.04, 2.2),
      new THREE.MeshBasicMaterial({ color: 0xffaa00, side: THREE.DoubleSide })
    );
    audioLine.rotation.x = -Math.PI / 2;
    audioLine.position.set(-1.3, 0.046, -0.6);
    boardGroup.add(audioLine);

    // 5.2 CPU Socket (LGA / AM5)
    const socketGroup = new THREE.Group();
    socketGroup.name = 'Soquete do Processador';
    const socketHousing = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.08, 1.05),
      new THREE.MeshStandardMaterial({ color: 0x1a1e28, roughness: 0.3, metalness: 0.5 })
    );
    socketGroup.add(socketHousing);

    // Metallic Retention Frame
    const frameMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.1, 0.92),
      brushedMetalMat
    );
    frameMesh.position.y = 0.03;
    socketGroup.add(frameMesh);

    // Retention Lever Arm
    const leverMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 1.15, 8),
      brushedMetalMat
    );
    leverMesh.rotation.z = Math.PI / 2;
    leverMesh.position.set(0.54, 0.08, 0);
    socketGroup.add(leverMesh);

    // Gold Pin Array Matrix
    const pinCenter = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.02, 0.7),
      goldContactMat
    );
    pinCenter.position.y = 0.07;
    socketGroup.add(pinCenter);

    socketGroup.position.set(-0.4, 0.05, 0.6);
    boardGroup.add(socketGroup);

    // 5.3 VRM Aluminum Heatsinks with Heatpipe
    const vrmLeft = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.48, 1.55), brushedMetalMat);
    vrmLeft.position.set(-1.12, 0.26, 0.6);
    boardGroup.add(vrmLeft);

    const vrmTop = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.48, 0.48), brushedMetalMat);
    vrmTop.position.set(-0.4, 0.26, 1.58);
    boardGroup.add(vrmTop);

    const heatpipeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.12, 0.42, 1.1),
      new THREE.Vector3(-1.12, 0.42, 1.58),
      new THREE.Vector3(-0.8, 0.42, 1.58)
    ]);
    const heatpipe = new THREE.Mesh(
      new THREE.TubeGeometry(heatpipeCurve, 16, 0.035, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xd97736, roughness: 0.2, metalness: 0.9 })
    );
    boardGroup.add(heatpipe);

    // 5.4 4x DDR5 RAM Slots with Dual-Tone Clips
    const ramSlotsGroup = new THREE.Group();
    for (let r = 0; r < 4; r++) {
      const isAlt = r % 2 === 1;
      const slotBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.24, 1.85),
        new THREE.MeshStandardMaterial({
          color: isAlt ? 0x2b1506 : 0x161a24,
          roughness: 0.4,
          metalness: 0.2
        })
      );
      const latchA = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.3, 0.08), isAlt ? warmOrangeGlowMat : brushedMetalMat);
      latchA.position.z = 0.94;
      const latchB = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.3, 0.08), isAlt ? warmOrangeGlowMat : brushedMetalMat);
      latchB.position.z = -0.94;

      const singleSlot = new THREE.Group();
      singleSlot.add(slotBody, latchA, latchB);
      singleSlot.position.x = r * 0.18;
      ramSlotsGroup.add(singleSlot);
    }
    ramSlotsGroup.position.set(0.5, 0.13, 0.6);
    boardGroup.add(ramSlotsGroup);

    // 5.5 PCIe 5.0 x16 Primary Slot (Reinforced SafeSlot)
    const pcieGroup = new THREE.Group();
    const pcieBase = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.26, 0.15), brushedMetalMat);
    const pcieLatch = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.34, 0.2), warmOrangeGlowMat);
    pcieLatch.position.x = 1.25;
    pcieGroup.add(pcieBase, pcieLatch);
    pcieGroup.position.set(-0.1, 0.15, -0.6);
    boardGroup.add(pcieGroup);

    // Secondary PCIe x4 Slot
    const pcieSec = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.2, 0.12), pcbMaterial);
    pcieSec.position.set(-0.5, 0.12, -1.4);
    boardGroup.add(pcieSec);

    // 5.6 M.2 NVMe Slots with Ribbed Aluminum Heatsinks
    const m2Primary = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.15, 1.35), brushedMetalMat);
    m2Primary.position.set(-0.1, 0.1, 0.0);
    const m2Rgb = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 1.25), cyanGlowMat);
    m2Rgb.position.set(-0.1, 0.19, 0.0);
    boardGroup.add(m2Primary, m2Rgb);

    const m2Secondary = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 1.2), brushedMetalMat);
    m2Secondary.position.set(-0.1, 0.08, -1.0);
    boardGroup.add(m2Secondary);

    // 5.7 Chipset Heatsink with Glowing Projeta Aula Badge
    const chipsetMesh = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.36, 1.25), brushedMetalMat);
    chipsetMesh.position.set(0.8, 0.19, -1.0);
    const logoPlate = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.04, 0.65), warmOrangeGlowMat);
    logoPlate.position.set(0.8, 0.38, -1.0);
    boardGroup.add(chipsetMesh, logoPlate);

    // 5.8 Rear I/O Shield Tower
    const ioShield = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.9, 2.7), brushedMetalMat);
    ioShield.position.set(-1.65, 0.46, 0.6);
    boardGroup.add(ioShield);

    // Nichicon Audio Grade Gold Capacitors
    for (let c = 0; c < 5; c++) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 14), goldContactMat);
      cap.position.set(-1.55 + (c % 2) * 0.18, 0.12, -0.8 - Math.floor(c / 2) * 0.25);
      boardGroup.add(cap);
    }

    // Diagnostic 2-digit 7-segment POST Code Display
    const postDisplay = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.15, 0.16), new THREE.MeshStandardMaterial({ color: 0x050505 }));
    postDisplay.position.set(1.4, 0.1, 1.7);
    const postLeds = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.18), warmOrangeGlowMat);
    postLeds.position.set(1.4, 0.18, 1.7);
    boardGroup.add(postDisplay, postLeds);

    // 24-Pin ATX Header & SATA Ports
    const atxHeader = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.35, 1.4), new THREE.MeshStandardMaterial({ color: 0x161a24 }));
    atxHeader.position.set(1.6, 0.2, 0.6);
    boardGroup.add(atxHeader);

    for (let s = 0; s < 4; s++) {
      const sata = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.18, 0.2), brushedMetalMat);
      sata.position.set(1.65, 0.12, -0.4 - s * 0.25);
      boardGroup.add(sata);
    }

    // 5.9 Hotspot Interactive 3D Beacon Pins
    const hotspotMeshes: THREE.Mesh[] = [];
    MOTHERBOARD_HOTSPOTS.forEach(hs => {
      const beaconGroup = new THREE.Group();
      const pinCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.26, 8), warmOrangeGlowMat);
      pinCylinder.position.y = 0.13;
      const pinSphere = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), warmOrangeGlowMat);
      pinSphere.position.y = 0.3;
      pinSphere.name = `HOTSPOT_${hs.id}`;
      beaconGroup.add(pinCylinder, pinSphere);
      beaconGroup.position.set(hs.position[0], hs.position[1], hs.position[2]);
      boardGroup.add(beaconGroup);
      hotspotMeshes.push(pinSphere);
    });
    hotspotMeshesRef.current = hotspotMeshes;

    // 6. Interaction Handlers: Raycaster, Mouse Drag, Touch & Wheel Zoom
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(hotspotMeshesRef.current, true);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        const hsId = hit.name.replace('HOTSPOT_', '');
        const target = MOTHERBOARD_HOTSPOTS.find(h => h.id === hsId);
        if (target) {
          setHoveredLabel(target.name);
          container.style.cursor = 'pointer';
          return;
        }
      }
      setHoveredLabel(null);
      container.style.cursor = 'grab';
    };

    const handlePointerDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
      container.style.cursor = 'grabbing';

      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(hotspotMeshesRef.current, true);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        const hsId = hit.name.replace('HOTSPOT_', '');
        const target = MOTHERBOARD_HOTSPOTS.find(h => h.id === hsId);
        if (target) {
          setSelectedHotspot(target);
          if (onSelectComponent) onSelectComponent(target.name);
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

      boardGroup.rotation.y += deltaX * 0.007;
      boardGroup.rotation.x += deltaY * 0.005;
      boardGroup.rotation.x = Math.max(-0.6, Math.min(0.9, boardGroup.rotation.x));

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    // Mouse Wheel Zoom
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      camera.position.z = Math.max(2.8, Math.min(7.5, camera.position.z + e.deltaY * 0.004));
    };

    // Touch Support for mobile
    let touchStart = { x: 0, y: 0 };
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - touchStart.x;
        const deltaY = e.touches[0].clientY - touchStart.y;
        boardGroup.rotation.y += deltaX * 0.008;
        boardGroup.rotation.x += deltaY * 0.005;
        boardGroup.rotation.x = Math.max(-0.6, Math.min(0.9, boardGroup.rotation.x));
        touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    container.addEventListener('mousemove', handlePointerMove);
    container.addEventListener('mousedown', handlePointerDown);
    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('touchstart', handleTouchStart);
    container.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('mouseup', handlePointerUp);
    window.addEventListener('mousemove', handleWindowPointerMove);

    // 7. Animation Loop
    const clock = new THREE.Clock();
    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth auto spin
      if (!isDraggingRef.current && isAutoRotating) {
        boardGroup.rotation.y += 0.004;
      }

      // Hotspot beacon bouncing
      hotspotMeshesRef.current.forEach((mesh, idx) => {
        mesh.position.y = 0.3 + Math.sin(elapsedTime * 3 + idx) * 0.04;
        mesh.scale.setScalar(1 + Math.sin(elapsedTime * 4 + idx) * 0.1);
      });

      // Warm glow pulse
      warmOrangeLight.intensity = 4.2 + Math.sin(elapsedTime * 2.5) * 0.7;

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
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);

      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
      renderer.dispose();
    };
  }, [isAutoRotating, onSelectComponent]);

  // Wireframe Effect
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

  // Camera Presets
  const handleCameraPreset = (viewType: 'top' | 'iso' | 'side') => {
    if (!boardGroupRef.current || !cameraRef.current) return;
    if (viewType === 'top') {
      boardGroupRef.current.rotation.set(0, 0, 0);
      cameraRef.current.position.set(0, 5.8, 0.1);
      cameraRef.current.lookAt(0, 0, 0);
    } else if (viewType === 'side') {
      boardGroupRef.current.rotation.set(0.1, -Math.PI / 2, 0);
      cameraRef.current.position.set(4.8, 1.2, 0);
      cameraRef.current.lookAt(0, 0, 0);
    } else {
      boardGroupRef.current.rotation.set(0.2, 0.3, 0);
      cameraRef.current.position.set(0, 4.4, 5.0);
      cameraRef.current.lookAt(0, 0, 0);
    }
  };

  const handleZoom = (direction: 'in' | 'out') => {
    if (!cameraRef.current) return;
    const step = direction === 'in' ? -0.8 : 0.8;
    cameraRef.current.position.z = Math.max(2.8, Math.min(7.5, cameraRef.current.position.z + step));
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* 3D Canvas Box Styled with Projeta Aula Tokens */}
      <div className="relative w-full h-[460px] md:h-[560px] rounded-2xl overflow-hidden glass-strong border border-primary/30 warm-glow shadow-2xl select-none">
        
        {/* Three.js DOM Mount */}
        <div ref={mountRef} className="w-full h-full cursor-grab" />

        {/* Top HUD Overlay */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
          <div className="flex items-center gap-2 glass px-3.5 py-1.5 rounded-lg border border-primary/40 shadow-md">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <span className="font-display text-xs uppercase tracking-wider text-primary font-bold">
              PLACA-MÃE ATX 3D // MODELO INTERATIVO
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 glass px-3 py-1.5 rounded-lg border border-border text-xs font-mono text-muted-foreground">
            <span className="text-primary font-bold">PCB 8 CAMADAS</span>
            <span>•</span>
            <span className="text-foreground">LGA / AM5</span>
            <span>•</span>
            <span className="text-emerald-400">60 FPS</span>
          </div>
        </div>

        {/* Selected Component Information Box */}
        <div className="absolute top-16 left-4 glass-strong p-4 rounded-xl border border-primary/40 max-w-sm shadow-2xl pointer-events-auto transition-all duration-300">
          <div className="flex items-center justify-between gap-2 text-xs font-mono text-muted-foreground mb-1">
            <div className="flex items-center gap-1.5 text-primary">
              <Crosshair className="w-3.5 h-3.5" />
              <span className="uppercase font-bold">{selectedHotspot.category}</span>
            </div>
            <span className="text-[10px] text-cyan-400 font-bold">SELEÇÃO 3D</span>
          </div>

          <h4 className="font-display text-sm md:text-base font-bold text-foreground leading-tight mb-1">
            {hoveredLabel || selectedHotspot.name}
          </h4>

          <div className="text-xs font-mono text-primary mb-2 font-semibold">
            {selectedHotspot.specs}
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            {selectedHotspot.description}
          </p>

          <div className="p-2.5 rounded-lg bg-destructive/10 border border-destructive/25 text-[11px] text-rose-300 leading-snug">
            ⚠️ <strong>Dica de Montagem:</strong> {selectedHotspot.warning}
          </div>
        </div>

        {/* Bottom Floating Control Bar */}
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 z-10 pointer-events-auto">
          <div className="flex items-center gap-1.5 glass p-1.5 rounded-xl border border-primary/30 shadow-lg">
            {/* Wireframe Button */}
            <button
              onClick={() => setIsWireframe(!isWireframe)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
                isWireframe
                  ? 'gradient-warm text-primary-foreground font-bold warm-glow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
              title="Alternar Modo Wireframe"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Wireframe</span>
            </button>

            {/* Auto Rotate Toggle */}
            <button
              onClick={() => setIsAutoRotating(!isAutoRotating)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
                isAutoRotating
                  ? 'bg-primary/20 text-primary border border-primary/40'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
              title="Pausar / Continuar Giro"
            >
              {isAutoRotating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isAutoRotating ? 'Pausar' : 'Girar'}</span>
            </button>

            {/* Zoom In / Out Buttons */}
            <button
              onClick={() => handleZoom('in')}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
              title="Aproximar Zoom"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleZoom('out')}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
              title="Afastar Zoom"
            >
              <ZoomOut className="w-4 h-4" />
            </button>

            {/* Quick Camera Views */}
            <div className="hidden sm:flex items-center gap-1 border-l border-border pl-1.5 ml-1">
              <button
                onClick={() => handleCameraPreset('iso')}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-muted-foreground hover:text-foreground hover:bg-white/5"
              >
                Isométrica
              </button>
              <button
                onClick={() => handleCameraPreset('top')}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-muted-foreground hover:text-foreground hover:bg-white/5"
              >
                Superior
              </button>
              <button
                onClick={() => handleCameraPreset('side')}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-muted-foreground hover:text-foreground hover:bg-white/5"
              >
                Lateral
              </button>
            </div>

            {/* Reset View */}
            <button
              onClick={() => handleCameraPreset('iso')}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
              title="Resetar Câmera"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 glass px-3 py-1.5 rounded-xl border border-border text-xs font-mono text-muted-foreground">
            <span>🖱️ Dica: Arraste para girar • Roda do mouse para zoom</span>
          </div>
        </div>
      </div>

      {/* Hotspots Quick Filter Buttons */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <span className="font-display text-xs text-muted-foreground mr-1">Inspecionar Setor:</span>
        {MOTHERBOARD_HOTSPOTS.map((hs) => {
          const isSelected = selectedHotspot.id === hs.id;
          return (
            <button
              key={hs.id}
              onClick={() => {
                setSelectedHotspot(hs);
                if (onSelectComponent) onSelectComponent(hs.name);
              }}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'gradient-warm text-primary-foreground font-bold warm-glow-sm scale-[1.02]'
                  : 'glass text-muted-foreground hover:text-foreground hover:border-primary/30'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-primary-foreground' : 'bg-primary'}`} />
              <span>{hs.name.split(' (')[0]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

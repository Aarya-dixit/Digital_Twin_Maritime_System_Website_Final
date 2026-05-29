import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';
import { Play, RotateCcw, AlertTriangle, Cpu, Compass, Sparkles, Anchor, RefreshCw } from 'lucide-react';

export const VesselInspector3D: React.FC = () => {
  const { vessels, selectedVesselId, setViewMode } = useStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Find current vessel, default to first vessel if none selected
  const activeVessel = useMemo(() => {
    return vessels.find((v) => v.id === selectedVesselId) || vessels[0];
  }, [vessels, selectedVesselId]);

  // VTS Scanners and calibration states
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  // Track previous active vessel ID to reset the active hotspot on change
  const [prevActiveVesselId, setPrevActiveVesselId] = useState(activeVessel?.id || '');
  if (activeVessel && activeVessel.id !== prevActiveVesselId) {
    setPrevActiveVesselId(activeVessel.id);
    setActiveHotspot(null);
  }

  // References to animate Three.js scene elements
  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    shipGroup: THREE.Group;
    oceanPlane: THREE.Mesh;
    laserPlane: THREE.Mesh;
    radars: THREE.Mesh[];
    radarRot: number;
  } | null>(null);

  // Re-orient camera helper
  const handleResetCamera = () => {
    if (!sceneRef.current) return;
    const { camera } = sceneRef.current;
    camera.position.set(-6, 3, 6);
    camera.lookAt(0, 0, 0);
  };

  // Trigger diagnostic scan
  const handleRunScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setScanProgress(0);
  };

  // Animate the laser plane sweep in React state
  useEffect(() => {
    if (!isScanning) return;
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          return 100;
        }
        return prev + 2.5; // Sweep speed
      });
    }, 30);
    return () => clearInterval(interval);
  }, [isScanning]);

  // Main Three.js Scene Setup & Render Loop
  useEffect(() => {
    if (!canvasRef.current || !activeVessel) return;

    const width = canvasRef.current.clientWidth;
    const height = canvasRef.current.clientHeight;

    // 1. Create Scene & Camera
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020818);
    scene.fog = new THREE.FogExp2(0x020818, 0.08);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(-6, 3, 6);
    camera.lookAt(0, 0, 0);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;

    // 3. Futuristic Lights
    const ambientLight = new THREE.AmbientLight(0x0f2654, 1.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x22d3ee, 2.5);
    dirLight.position.set(-10, 15, 10);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const sideLight = new THREE.DirectionalLight(0x2dd4bf, 1.2);
    sideLight.position.set(10, 5, -10);
    scene.add(sideLight);

    // Point lights for cybernetic deck highlights
    const deckSpotLight = new THREE.SpotLight(0x22d3ee, 10, 8, Math.PI / 4, 0.5, 1);
    deckSpotLight.position.set(-2, 4, 0);
    deckSpotLight.target.position.set(0, 0, 0);
    scene.add(deckSpotLight);
    scene.add(deckSpotLight.target);

    // 4. Custom Parametric Ship Group Builder
    const shipGroup = new THREE.Group();
    const radars: THREE.Mesh[] = [];

    // Materials Palette
    const upperHullMat = new THREE.MeshStandardMaterial({
      color: 0x334155, // steel gray
      roughness: 0.4,
      metalness: 0.7,
    });

    const lowerHullMat = new THREE.MeshStandardMaterial({
      color: 0x991b1b, // maritime dark red
      roughness: 0.5,
      metalness: 0.4,
    });

    const deckMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a, // dark navy deck
      roughness: 0.6,
    });

    const whiteCabinMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9, // slate white deckhouses
      roughness: 0.3,
    });

    const glowingWindowsMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee, // glowing cyan bridge windows
    });

    const yellowPipesMat = new THREE.MeshStandardMaterial({
      color: 0xeab308, // high-vis yellow pipelines
      roughness: 0.2,
      metalness: 0.6,
    });

    const greenContainersMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.5 });
    const blueContainersMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.5 });
    const redContainersMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.5 });
    const orangeContainersMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 });
    const containerColors = [greenContainersMat, blueContainersMat, redContainersMat, orangeContainersMat];

    // --- Hull Structure Assembly ---
    // Lower hull
    const lowerHullGeom = new THREE.BoxGeometry(4.2, 0.3, 1.0);
    const lowerHull = new THREE.Mesh(lowerHullGeom, lowerHullMat);
    lowerHull.position.y = -0.15;
    lowerHull.receiveShadow = true;
    lowerHull.castShadow = true;
    shipGroup.add(lowerHull);

    // Upper hull
    const upperHullGeom = new THREE.BoxGeometry(4.2, 0.4, 1.0);
    const upperHull = new THREE.Mesh(upperHullGeom, upperHullMat);
    upperHull.position.y = 0.2;
    upperHull.receiveShadow = true;
    upperHull.castShadow = true;
    shipGroup.add(upperHull);

    // Bow (pointed nose)
    const bowGeom = new THREE.ConeGeometry(0.5, 0.7, 4);
    const bow = new THREE.Mesh(bowGeom, upperHullMat);
    bow.rotation.z = Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.position.set(2.35, 0.15, 0);
    bow.scale.set(1.0, 1.0, 1.4);
    bow.castShadow = true;
    shipGroup.add(bow);

    const bowLower = new THREE.Mesh(bowGeom, lowerHullMat);
    bowLower.rotation.z = Math.PI / 2;
    bowLower.rotation.y = Math.PI / 4;
    bowLower.position.set(2.35, -0.15, 0);
    bowLower.scale.set(1.0, 1.0, 1.4);
    bowLower.castShadow = true;
    shipGroup.add(bowLower);

    // Deck Surface
    const deckGeom = new THREE.BoxGeometry(4.1, 0.05, 0.95);
    const deck = new THREE.Mesh(deckGeom, deckMat);
    deck.position.y = 0.41;
    deck.receiveShadow = true;
    shipGroup.add(deck);

    // Bridge Tower Superstructure (located aft)
    const bridgeBaseGeom = new THREE.BoxGeometry(0.8, 0.5, 0.7);
    const bridgeBase = new THREE.Mesh(bridgeBaseGeom, whiteCabinMat);
    bridgeBase.position.set(-1.4, 0.66, 0);
    bridgeBase.castShadow = true;
    shipGroup.add(bridgeBase);

    const bridgeTopGeom = new THREE.BoxGeometry(0.6, 0.4, 0.7);
    const bridgeTop = new THREE.Mesh(bridgeTopGeom, whiteCabinMat);
    bridgeTop.position.set(-1.4, 1.11, 0);
    bridgeTop.castShadow = true;
    shipGroup.add(bridgeTop);

    // Glowing Bridge Windows
    const windowsGeom = new THREE.BoxGeometry(0.42, 0.1, 0.71);
    const windows = new THREE.Mesh(windowsGeom, glowingWindowsMat);
    windows.position.set(-1.3, 1.15, 0);
    shipGroup.add(windows);

    // Radar Mast (Aft Bridge top)
    const mastGeom = new THREE.CylinderGeometry(0.02, 0.02, 0.5);
    const mast = new THREE.Mesh(mastGeom, upperHullMat);
    mast.position.set(-1.5, 1.56, 0);
    shipGroup.add(mast);

    // Rotating Radar Scanner
    const radarScannerGeom = new THREE.BoxGeometry(0.4, 0.04, 0.06);
    const radarScanner = new THREE.Mesh(radarScannerGeom, yellowPipesMat);
    radarScanner.position.set(-1.5, 1.81, 0);
    shipGroup.add(radarScanner);
    radars.push(radarScanner);

    // Smoke Stack
    const chimneyGeom = new THREE.CylinderGeometry(0.08, 0.08, 0.4);
    const chimney = new THREE.Mesh(chimneyGeom, upperHullMat);
    chimney.position.set(-1.65, 1.2, 0);
    shipGroup.add(chimney);

    // --- Type-Specific Accessories Engine ---
    if (activeVessel.vesselType === 'container') {
      // Stack container blocks in bays
      const bays = [0.8, 0.0, -0.8];
      const stacks = 4;
      const height = 3;

      bays.forEach((bayX) => {
        for (let row = 0; row < stacks; row++) {
          for (let lvl = 0; lvl < height; lvl++) {
            // Slight jitter in stacks to look realistic
            const boxGeom = new THREE.BoxGeometry(0.35, 0.22, 0.18);
            const mat = containerColors[(row + lvl + Math.floor(bayX * 10)) % containerColors.length];
            const cargo = new THREE.Mesh(boxGeom, mat);
            
            const xPos = bayX + (row * 0.16) - 0.24;
            const yPos = 0.52 + (lvl * 0.24);
            const zPos = (lvl % 2 === 0) ? -0.22 + (row * 0.08) : 0.22 - (row * 0.08);
            
            cargo.position.set(xPos, yPos, zPos);
            cargo.castShadow = true;
            cargo.receiveShadow = true;
            shipGroup.add(cargo);
          }
        }
      });
    } else if (activeVessel.vesselType === 'tanker' || activeVessel.vesselType === 'bulk') {
      // Horizontal tanks and manifolds
      const tankGeom = new THREE.CylinderGeometry(0.3, 0.3, 1.2);
      const tankMat = new THREE.MeshStandardMaterial({
        color: 0x475569, // heavy gray metal
        roughness: 0.3,
        metalness: 0.8,
      });

      const tank1 = new THREE.Mesh(tankGeom, tankMat);
      tank1.rotation.z = Math.PI / 2;
      tank1.position.set(0.6, 0.65, 0);
      tank1.castShadow = true;
      shipGroup.add(tank1);

      const tank2 = new THREE.Mesh(tankGeom, tankMat);
      tank2.rotation.z = Math.PI / 2;
      tank2.position.set(-0.6, 0.65, 0);
      tank2.castShadow = true;
      shipGroup.add(tank2);

      // Yellow Pipelines running deck
      const pipeGeom = new THREE.CylinderGeometry(0.02, 0.02, 2.4);
      const pipe = new THREE.Mesh(pipeGeom, yellowPipesMat);
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(0.0, 0.5, 0.2);
      shipGroup.add(pipe);

      const crossPipeGeom = new THREE.CylinderGeometry(0.02, 0.02, 0.8);
      const crossPipe = new THREE.Mesh(crossPipeGeom, yellowPipesMat);
      crossPipe.rotation.x = Math.PI / 2;
      crossPipe.position.set(0.5, 0.52, 0);
      shipGroup.add(crossPipe);
    } else {
      // Tug or small ship cabin expansion
      const extraCabinGeom = new THREE.BoxGeometry(1.2, 0.4, 0.6);
      const extraCabin = new THREE.Mesh(extraCabinGeom, whiteCabinMat);
      extraCabin.position.set(0.2, 0.6, 0);
      extraCabin.castShadow = true;
      shipGroup.add(extraCabin);

      // Massive front bumpers
      const fenderGeom = new THREE.BoxGeometry(0.2, 0.5, 0.96);
      const fender = new THREE.Mesh(fenderGeom, deckMat);
      fender.position.set(2.4, 0.2, 0);
      shipGroup.add(fender);
    }

    // Glowing Mechanical Hotspot Markers inside WebGL space
    const hotspotMarkers: { name: string; mesh: THREE.Mesh; x: number; y: number; z: number }[] = [
      { name: 'propeller', mesh: new THREE.Mesh(), x: -2.1, y: -0.2, z: 0 },
      { name: 'engine', mesh: new THREE.Mesh(), x: -1.4, y: 0.4, z: 0 },
      { name: 'bridge', mesh: new THREE.Mesh(), x: -1.4, y: 1.1, z: 0.36 },
      { name: 'cargo', mesh: new THREE.Mesh(), x: 0.8, y: 0.6, z: 0 },
    ];

    hotspotMarkers.forEach((hs) => {
      // Glow sphere
      const hsGeom = new THREE.SphereGeometry(0.12, 16, 16);
      const isCritical = activeVessel.id === 'v005' && hs.name === 'propeller'; // critical propeller alarm on APL Gujarat
      
      const hsMat = new THREE.MeshBasicMaterial({
        color: isCritical ? 0xef4444 : 0x22d3ee,
        transparent: true,
        opacity: 0.8,
      });

      const mesh = new THREE.Mesh(hsGeom, hsMat);
      mesh.position.set(hs.x, hs.y, hs.z);
      shipGroup.add(mesh);
      hs.mesh = mesh;
    });

    scene.add(shipGroup);

    // 5. Ocean wave mesh underneath
    const oceanGeom = new THREE.PlaneGeometry(12, 12, 24, 24);
    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x051d3b,
      transparent: true,
      opacity: 0.75,
      roughness: 0.1,
      metalness: 0.8,
      wireframe: false,
    });
    const oceanPlane = new THREE.Mesh(oceanGeom, oceanMat);
    oceanPlane.rotation.x = -Math.PI / 2;
    oceanPlane.position.y = -0.3;
    oceanPlane.receiveShadow = true;
    scene.add(oceanPlane);

    // Save ocean heights for animation
    const originalPositions = oceanGeom.attributes.position.clone();

    // 6. Laser Scan Plane Mesh
    const laserGeom = new THREE.PlaneGeometry(0.04, 1.2);
    const laserMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
    });
    const laserPlane = new THREE.Mesh(laserGeom, laserMat);
    laserPlane.rotation.x = -Math.PI / 2;
    laserPlane.position.set(0, 0.45, 0);
    laserPlane.visible = false;
    scene.add(laserPlane);

    // 7. Tactical VTS Grid Plane (below the ocean)
    const gridHelper = new THREE.GridHelper(10, 20, 0x22d3ee, 0x0f2654);
    gridHelper.position.y = -0.35;
    scene.add(gridHelper);

    // Save variables in ref to animate/clean up
    sceneRef.current = {
      scene,
      camera,
      renderer,
      shipGroup,
      oceanPlane,
      laserPlane,
      radars,
      radarRot: 0,
    };

    // 8. Interactive OrbitControls (Custom simplified JS/Three implementation to prevent importing OrbitControls)
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let theta = -Math.PI / 4;
    let phi = Math.PI / 6;
    let radius = 9;

    const updateCameraPos = () => {
      camera.position.x = radius * Math.sin(theta) * Math.cos(phi);
      camera.position.y = radius * Math.sin(phi);
      camera.position.z = radius * Math.cos(theta) * Math.cos(phi);
      camera.lookAt(0, 0.3, 0);
    };

    updateCameraPos();

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y,
      };

      theta -= deltaMove.x * 0.007;
      phi = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, phi + deltaMove.y * 0.007));

      previousMousePosition = { x: e.clientX, y: e.clientY };
      updateCameraPos();
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      radius = Math.max(4.0, Math.min(16.0, radius + e.deltaY * 0.008));
      updateCameraPos();
    };

    const canvas = canvasRef.current;
    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('wheel', handleWheel, { passive: false });

    // 9. WebGL Render Tick Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();

      // Slow rotating of ship group (idle float)
      shipGroup.rotation.y = Math.sin(time * 0.2) * 0.02;
      shipGroup.position.y = Math.sin(time * 0.8) * 0.03;

      // Rotating bridge radar antenna
      radars.forEach((r) => {
        r.rotation.y += 0.04;
      });

      // Animate ocean waves (wave displacement)
      const positions = oceanGeom.attributes.position;
      for (let i = 0; i < positions.count; i++) {
        const x = originalPositions.getX(i);
        const y = originalPositions.getY(i);
        
        // Complex wavy float formula
        const zDisplacement = Math.sin(time * 1.2 + x * 0.8 + y * 0.6) * 0.06 +
                              Math.cos(time * 0.7 + x * 0.3) * 0.04;
        
        // Z is height in Three.js plane
        positions.setZ(i, zDisplacement);
      }
      oceanGeom.attributes.position.needsUpdate = true;

      // Pulse mechanical hotspot spheres
      hotspotMarkers.forEach((hs, idx) => {
        const scale = 1.0 + Math.sin(time * 4 + idx) * 0.15;
        hs.mesh.scale.set(scale, scale, scale);
      });

      // Render Three.js scene
      renderer.render(scene, camera);
    };

    animate();

    // 10. Handle Resize
    const handleResize = () => {
      if (!canvasRef.current || !sceneRef.current) return;
      const w = canvasRef.current.clientWidth;
      const h = canvasRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 11. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('wheel', handleWheel);
      
      // Dispose materials/geometries
      lowerHullGeom.dispose();
      upperHullGeom.dispose();
      bowGeom.dispose();
      deckGeom.dispose();
      bridgeBaseGeom.dispose();
      bridgeTopGeom.dispose();
      windowsGeom.dispose();
      mastGeom.dispose();
      radarScannerGeom.dispose();
      chimneyGeom.dispose();
      oceanGeom.dispose();
      laserGeom.dispose();
      gridHelper.dispose();
      
      lowerHullMat.dispose();
      upperHullMat.dispose();
      deckMat.dispose();
      whiteCabinMat.dispose();
      glowingWindowsMat.dispose();
      yellowPipesMat.dispose();
      greenContainersMat.dispose();
      blueContainersMat.dispose();
      redContainersMat.dispose();
      orangeContainersMat.dispose();
      oceanMat.dispose();
      laserMat.dispose();
      
      renderer.dispose();
    };
  }, [activeVessel]);

  // Animate the laser plane mesh position during a scan
  useEffect(() => {
    if (!sceneRef.current) return;
    const { laserPlane } = sceneRef.current;

    if (isScanning) {
      laserPlane.visible = true;
      // Laser moves from bow (2.4) to stern (-2.4)
      const x = 2.4 - (scanProgress / 100) * 4.8;
      laserPlane.position.x = x;
    } else {
      laserPlane.visible = false;
    }
  }, [isScanning, scanProgress]);

  // Dynamic hotspot diagnostic overlays
  const getHotspotDetail = () => {
    if (!activeHotspot) return null;
    
    const isAPLGujaratPropeller = activeVessel.id === 'v005' && activeHotspot === 'propeller';

    switch (activeHotspot) {
      case 'propeller':
        return (
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">SHAFT RPM:</span>
              <span className="font-bold text-cyan-400">{activeVessel.telemetry.rpm} RPM</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">THRUST RATIO:</span>
              <span className="font-bold text-cyan-400">{activeVessel.telemetry.thrust}%</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">SHAFT VIBRATION:</span>
              <span className={`font-bold ${isAPLGujaratPropeller ? 'text-red-400 animate-blink' : 'text-cyan-400'}`}>
                {activeVessel.telemetry.vibration} mm/s
              </span>
            </div>
            {isAPLGujaratPropeller && (
              <div className="flex gap-1 items-start bg-red-950/20 border border-red-500/20 p-1.5 rounded mt-1.5 text-[9px] text-red-400">
                <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 animate-bounce" />
                <span>ALARM: Propeller vibrations exceed safety parameters of 1.5 mm/s. Urgent service required.</span>
              </div>
            )}
          </div>
        );
      case 'engine':
        return (
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">ENGINE TEMP:</span>
              <span className="font-bold text-cyan-400">{activeVessel.telemetry.engineTemp}°C</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">FUEL CONSUMPTION:</span>
              <span className="font-bold text-amber-400">{activeVessel.telemetry.fuelConsumption} t/h</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">CYLINDER HEALTH:</span>
              <span className="font-bold text-emerald-400">{activeVessel.health.engineCondition}%</span>
            </div>
          </div>
        );
      case 'bridge':
        return (
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">TRUE COG (HEADING):</span>
              <span className="font-bold text-cyan-400">{activeVessel.telemetry.heading}°</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">PILOT BOARDED:</span>
              <span className="font-bold text-emerald-400">YES (ACTIVE)</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">BRIDGE RADAR:</span>
              <span className="font-bold text-emerald-400">OPERATIONAL</span>
            </div>
          </div>
        );
      case 'cargo':
        return (
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">CARGO PROFILE:</span>
              <span className="font-bold text-cyan-400 truncate max-w-[120px]">{activeVessel.cargo.cargoType}</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">TEU CAPACITY:</span>
              <span className="font-bold text-cyan-400">{activeVessel.cargo.teuCapacity.toLocaleString()} TEU</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">UTILIZATION:</span>
              <span className="font-bold text-cyan-400">{activeVessel.cargo.utilization}%</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full relative overflow-hidden flex bg-navy-950 font-mono">
      {/* 1. Left Telemetry Diagnostics Controls HUD */}
      <div className="w-72 bg-[#040f24]/90 border-r border-cyan-500/15 p-4 flex flex-col gap-4 z-10 select-none overflow-y-auto scrollbar">
        {/* Dynamic Ship Header */}
        <div className="border-b border-cyan-500/10 pb-3 relative">
          <div className="corner-tl" />
          <h2 className="font-orbitron font-bold text-cyan-300 text-[13px] tracking-wide flex items-center gap-1.5">
            <span>{activeVessel.flagEmoji}</span>
            <span>{activeVessel.name}</span>
          </h2>
          <span className="text-[8.5px] text-slate-500 uppercase tracking-widest block mt-0.5">
            3D DIGITAL TWIN SCANNER
          </span>
        </div>

        {/* Operational Scan Controls */}
        <div className="glass p-3 rounded border border-cyan-500/10 flex flex-col gap-2.5">
          <h3 className="section-header text-[8px] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            DIAGNOSTIC INSTRUMENTS
          </h3>
          <button
            onClick={handleRunScan}
            disabled={isScanning}
            className={`w-full py-1.5 rounded text-[10px] font-orbitron font-semibold tracking-wider transition-all border flex items-center justify-center gap-1.5 cursor-pointer ${
              isScanning
                ? 'bg-cyan-950/20 text-cyan-500 border-cyan-500/20 cursor-not-allowed'
                : 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30 hover:bg-cyan-400 hover:text-navy-950 shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-cyan-400/20'
            }`}
          >
            {isScanning ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>SCANNING ({Math.round(scanProgress)}%)</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>RUN DIAGNOSTIC SCAN</span>
              </>
            )}
          </button>
          <button
            onClick={handleResetCamera}
            className="w-full py-1.5 rounded text-[10px] font-orbitron font-semibold tracking-wider transition-all bg-transparent text-slate-400 border border-slate-800 hover:text-slate-200 hover:border-slate-600 cursor-pointer flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>RESET VTS CAMERA</span>
          </button>
        </div>

        {/* Dynamic Laser Scanning Status Overlay */}
        {isScanning && (
          <div className="glass p-3 rounded border border-cyan-500/20 bg-cyan-950/10 flex flex-col gap-1.5 animate-pulse">
            <span className="text-[8px] text-cyan-500 font-bold uppercase tracking-widest">SCAN IN PROGRESS</span>
            <div className="progress-bar h-1">
              <div className="progress-bar-fill" style={{ width: `${scanProgress}%` }} />
            </div>
            <span className="text-[8.5px] text-slate-400">Sweeping laser telemetry grid plane...</span>
          </div>
        )}

        {/* Interactive Hotspot Details readout card */}
        <div className="glass p-3 rounded border border-cyan-500/10 flex flex-col gap-2 min-h-[140px]">
          <h3 className="section-header text-[8px] border-b border-cyan-500/10 pb-1.5 mb-1 flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            MECHANICAL HOTSPOT CHECK
          </h3>
          
          {activeHotspot ? (
            <div className="flex flex-col gap-2 animate-fade-in">
              <span className="font-orbitron font-bold text-cyan-300 text-[10.5px] uppercase tracking-wider">
                {activeHotspot === 'propeller' ? 'Stern Propeller & Shaft' :
                 activeHotspot === 'engine' ? 'Aft Motor Engine Room' :
                 activeHotspot === 'bridge' ? 'Bridge Cockpit Tower' : 'Cargo Deck stacks'}
              </span>
              {getHotspotDetail()}
            </div>
          ) : (
            <div className="text-center text-slate-600 text-[9.5px] py-6 leading-relaxed flex flex-col items-center gap-1.5">
              <Anchor className="w-6 h-6 text-slate-800" />
              <span>CLICK THE PULSING HIGHLIGHTS ON THE 3D HULL TO INSPECT COMPONENT SENSORS</span>
            </div>
          )}
        </div>

        {/* Hull Health and Stress calibrations */}
        <div className="glass p-3 rounded border border-cyan-500/10 flex flex-col gap-2.5">
          <h3 className="section-header text-[8px] flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            STRESS CALIBRATIONS
          </h3>
          <div className="space-y-2 text-[9px] text-slate-400">
            <div className="space-y-0.5">
              <div className="flex justify-between">
                <span>HULL DRAG COEFFICIENT:</span>
                <span className="text-cyan-400 font-bold">1.04 CD</span>
              </div>
              <div className="progress-bar h-1">
                <div className="progress-bar-fill" style={{ width: '42%' }} />
              </div>
            </div>

            <div className="space-y-0.5">
              <div className="flex justify-between">
                <span>PROPELLER CAVITATION:</span>
                <span className="text-cyan-400 font-bold">0.12%</span>
              </div>
              <div className="progress-bar h-1">
                <div className="progress-bar-fill" style={{ width: '18%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic VTS Diagnostic Log */}
        <div className="flex items-center justify-between text-[9px] border-t border-slate-900 pt-3 text-slate-500">
          <span className="flex items-center gap-1"><Cpu className="w-3.5 h-3.5 text-emerald-400" /> VTS INTEGRITY:</span>
          <span className="text-emerald-400 font-bold">100% CALIBRATED</span>
        </div>
      </div>

      {/* 2. WebGL 3D Interactive Hull Viewport */}
      <div className="flex-1 h-full relative">
        <canvas ref={canvasRef} className="w-full h-full bg-[#020818] outline-none" />

        {/* VTS Holographic overlay labels in 3D frame */}
        <div className="absolute top-4 right-4 bg-[#040f24]/80 backdrop-blur-sm border border-cyan-500/15 p-2 rounded pointer-events-none font-mono text-[9px] flex flex-col gap-1 select-none">
          <span className="text-slate-500 uppercase tracking-widest border-b border-cyan-500/10 pb-1 mb-1 font-bold font-orbitron">3D VIEWPORT HUD</span>
          <span className="text-cyan-400">DRAFT: {activeVessel.telemetry.draft}m</span>
          <span className="text-cyan-400">BEAM: {activeVessel.beam}m</span>
          <span className="text-cyan-400">LENGTH: {activeVessel.length}m</span>
          <span className="text-slate-500 mt-1 italic">Click & Drag to rotate • Scroll to zoom</span>
        </div>

        {/* Cybernetic Hotspot quick HUD anchors overlays */}
        <div className="absolute bottom-4 left-4 z-10 flex gap-2 select-none">
          {['bridge', 'cargo', 'engine', 'propeller'].map((hs) => (
            <button
              key={hs}
              onClick={() => setActiveHotspot(hs)}
              className={`px-2.5 py-1 rounded text-[9.5px] font-orbitron font-semibold tracking-wider border cursor-pointer transition ${
                activeHotspot === hs
                  ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40'
                  : 'bg-navy-950/60 text-slate-500 border-slate-800/80 hover:text-slate-400'
              }`}
            >
              {hs.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Return to VTS 2D Map quick trigger */}
        <button
          onClick={() => setViewMode('map')}
          className="absolute bottom-4 right-4 z-10 px-3 py-1.5 rounded font-orbitron font-semibold text-[10px] bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-400 hover:text-navy-950 shadow-[0_0_15px_rgba(34,211,238,0.15)] hover:shadow-cyan-400/35 duration-200 cursor-pointer"
        >
          ← RETURN TO 2D VTS MAP
        </button>

        {/* Propeller critical alarm flashing alert overlay in WebGL canvas frame */}
        {activeVessel.id === 'v005' && (
          <div className="absolute top-4 left-4 z-10 bg-red-950/80 border border-red-500/30 p-2.5 rounded flex gap-2 max-w-[280px] pointer-events-none select-none animate-pulse text-[10px]">
            <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 animate-bounce" />
            <div className="flex flex-col">
              <span className="font-orbitron font-bold text-red-400 text-[10.5px]">PROPELLER SHAFT WARNING</span>
              <span className="text-slate-300 font-mono tracking-tight leading-snug mt-0.5">APL GUJARAT is reporting critical engine vibrations. Inspect stern shaft hotspot.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

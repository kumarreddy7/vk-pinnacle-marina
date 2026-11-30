import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Layers,
  Play,
  Pause,
  RotateCcw,
  Box,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';

const PLOT_EXTENTS: Record<number, number> = {
  1: 172.03, 2: 173.05, 3: 192.73, 4: 199.12, 5: 155.60,
  6: 151.48, 7: 147.37, 8: 143.25, 9: 139.14, 10: 135.03,
  11: 197.24, 12: 331.37,
  13: 190.55, 14: 190.55, 15: 190.55, 16: 190.55, 17: 190.55, 18: 190.55,
  19: 236.83, 20: 217.77, 21: 190.55, 22: 185.11, 23: 204.00,
  24: 210.00, 25: 240.00, 26: 261.00,
  27: 210.00, 28: 210.00, 29: 210.00, 30: 210.00, 31: 210.00, 32: 210.00, 33: 210.00,
  34: 214.87, 35: 181.87,
  36: 155.55, 37: 155.55, 38: 155.55, 39: 155.55, 40: 155.55, 41: 155.55, 42: 155.55,
  43: 193.33, 44: 177.77, 45: 155.55, 46: 151.11, 47: 210.16, 48: 269.44, 49: 234.41,
  50: 188.61, 51: 188.61, 52: 188.61, 53: 188.61, 54: 188.61, 55: 188.61, 56: 188.61,
  57: 264.02,
};

const BUILD_STAGES = [
  { id: 1, label: '1. Land & Survey', desc: 'R.S No. 120/2 • 12-Lane Highway Approach' },
  { id: 2, label: '2. BT Roads & Tracks', desc: '40 ft & 30 ft BT Roads + Walking Track on Both Sides' },
  { id: 3, label: '3. Park & Security', desc: 'Compound Wall, Entrance Arch, Solar Lights & Park' },
  { id: 4, label: '4. Complete 57 Plots', desc: 'Commercial (1–10) & Residential (11–57) Ready' },
];

export function Marina3DExplorer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { openEnquiry } = useEnquiry();

  const [explode, setExplode] = useState<number>(0);
  const [buildStage, setBuildStage] = useState<number>(4);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isPlayingBuild, setIsPlayingBuild] = useState<boolean>(false);
  const [selectedPlot, setSelectedPlot] = useState<number>(1);
  const [webglError, setWebglError] = useState<boolean>(false);

  const explodeRef = useRef(explode);
  const stageRef = useRef(buildStage);
  const autoRotateRef = useRef(autoRotate);
  const selectedPlotRef = useRef(selectedPlot);
  const resetCameraRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    explodeRef.current = explode;
  }, [explode]);

  useEffect(() => {
    stageRef.current = buildStage;
  }, [buildStage]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    selectedPlotRef.current = selectedPlot;
  }, [selectedPlot]);

  // Auto-play build stage sequence
  useEffect(() => {
    if (!isPlayingBuild) return;
    const timer = window.setInterval(() => {
      setBuildStage((prev) => {
        if (prev >= 4) {
          setIsPlayingBuild(false);
          return 4;
        }
        return prev + 1;
      });
    }, 1200);
    return () => window.clearInterval(timer);
  }, [isPlayingBuild]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 480;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#071D16');
    scene.fog = new THREE.Fog('#071D16', 28, 65);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 150);
    const defaultCamPos = new THREE.Vector3(16, 14, 18);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2.1;
    controls.minDistance = 8;
    controls.maxDistance = 36;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;

    resetCameraRef.current = () => {
      camera.position.copy(defaultCamPos);
      controls.target.set(0, 0.5, 0);
      controls.update();
    };

    // Lighting
    const ambient = new THREE.AmbientLight('#ffffff', 0.75);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight('#fff5e4', 1.6);
    sun.position.set(14, 22, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    scene.add(sun);

    const rimLight = new THREE.DirectionalLight('#C69C6D', 0.55);
    rimLight.position.set(-14, 8, -12);
    scene.add(rimLight);

    // 4 Architectural Groups
    const landGroup = new THREE.Group();
    const roadsGroup = new THREE.Group();
    const parkSecurityGroup = new THREE.Group();
    const plotsGroup = new THREE.Group();

    scene.add(landGroup, roadsGroup, parkSecurityGroup, plotsGroup);

    // --- LAYER 1: Land & Survey Base + 12-Lane Highway ---
    const baseSlab = new THREE.Mesh(
      new THREE.BoxGeometry(20, 0.5, 16),
      new THREE.MeshStandardMaterial({ color: '#1b3b2b', roughness: 0.9 })
    );
    baseSlab.position.set(0, -0.25, 0);
    baseSlab.receiveShadow = true;
    landGroup.add(baseSlab);

    const grassTop = new THREE.Mesh(
      new THREE.BoxGeometry(19.6, 0.08, 15.6),
      new THREE.MeshStandardMaterial({ color: '#2b5e40', roughness: 0.85 })
    );
    grassTop.position.set(0, 0.04, 0);
    grassTop.receiveShadow = true;
    landGroup.add(grassTop);

    // 12-Lane Port Highway strip on the front-left edge
    const highway = new THREE.Mesh(
      new THREE.BoxGeometry(22, 0.14, 2.2),
      new THREE.MeshStandardMaterial({ color: '#222629', roughness: 0.7 })
    );
    highway.position.set(0, 0.07, 9.4);
    landGroup.add(highway);

    const hwLine = new THREE.Mesh(
      new THREE.BoxGeometry(21.6, 0.16, 0.08),
      new THREE.MeshStandardMaterial({ color: '#e6b800' })
    );
    hwLine.position.set(0, 0.08, 9.4);
    landGroup.add(hwLine);

    // --- LAYER 2: 40 ft & 30 ft BT Roads + Walking Track on Both Sides ---
    const roadMat = new THREE.MeshStandardMaterial({ color: '#2b3035', roughness: 0.65 });
    const trackMat = new THREE.MeshStandardMaterial({ color: '#d4b48c', roughness: 0.8 });

    // Central 40 ft Main BT Road (North-South spine)
    const mainRoad = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 14.4), roadMat);
    mainRoad.position.set(-0.5, 0.12, 0);
    roadsGroup.add(mainRoad);

    // Walking tracks flanking 40 ft Main Road
    [-1.45, 0.45].forEach((x) => {
      const track = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, 14.4), trackMat);
      track.position.set(x, 0.12, 0);
      roadsGroup.add(track);
    });

    // 30 ft Internal BT Roads (East-West cross roads)
    [-4.2, 0.2, 4.6].forEach((z) => {
      const crossRoad = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.1, 1.1), roadMat);
      crossRoad.position.set(-1.2, 0.12, z);
      roadsGroup.add(crossRoad);

      [-0.65, 0.65].forEach((dz) => {
        const track = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.11, 0.2), trackMat);
        track.position.set(-1.2, 0.12, z + dz);
        roadsGroup.add(track);
      });
    });

    // --- LAYER 3: Compound Wall, Grand Entrance Arch, Open Space Park & Solar Lights ---
    const wallMat = new THREE.MeshStandardMaterial({ color: '#b56345', roughness: 0.8 });
    const wallPositions: [number, number, number, number][] = [
      [0, -7.8, 19.6, 0.2],
      [-9.8, 0, 0.2, 15.6],
      [9.8, 0, 0.2, 15.6],
      [-5.6, 7.8, 8.4, 0.2],
      [5.6, 7.8, 8.4, 0.2],
    ];
    wallPositions.forEach(([x, z, w, d]) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 0.55, d), wallMat);
      wall.position.set(x, 0.35, z);
      wall.castShadow = true;
      parkSecurityGroup.add(wall);
    });

    // Grand Entrance Arch
    const archMat = new THREE.MeshStandardMaterial({ color: '#0F3D2E', roughness: 0.5 });
    const archGold = new THREE.MeshStandardMaterial({ color: '#C69C6D', roughness: 0.4 });
    [-1.4, 0.4].forEach((x) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.6, 0.45), archMat);
      pillar.position.set(x, 0.85, 7.8);
      pillar.castShadow = true;
      parkSecurityGroup.add(pillar);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.32, 0.55), archGold);
    beam.position.set(-0.5, 1.65, 7.8);
    beam.castShadow = true;
    parkSecurityGroup.add(beam);

    // Open Space Park (Ac. 0.39.5 Cts) on the right side
    const parkBase = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.14, 13.8),
      new THREE.MeshStandardMaterial({ color: '#1f7a4c', roughness: 0.8 })
    );
    parkBase.position.set(7.8, 0.15, -0.2);
    parkSecurityGroup.add(parkBase);

    // Park Trees
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#6e472b' });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#2ea05b' });
    [-5.5, -3, -0.5, 2, 4.5].forEach((z) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.6, 8), trunkMat);
      trunk.position.set(7.8, 0.5, z);
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 8), leafMat);
      canopy.position.set(7.8, 1.05, z);
      canopy.castShadow = true;
      parkSecurityGroup.add(trunk, canopy);
    });

    // Solar LED Street Lights along Main Road
    const poleMat = new THREE.MeshStandardMaterial({ color: '#9aa5b1', metalness: 0.6 });
    const bulbMat = new THREE.MeshStandardMaterial({
      color: '#ffe599',
      emissive: '#ffd966',
      emissiveIntensity: 0.8,
    });
    [-5, -2, 1, 4, 6.5].forEach((z) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.2, 6), poleMat);
      pole.position.set(-1.3, 0.7, z);
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.12), bulbMat);
      bulb.position.set(-1.15, 1.3, z);
      parkSecurityGroup.add(pole, bulb);
    });

    // --- LAYER 4: 57 Interactive 3D Plots ---
    const plotMeshes: { mesh: THREE.Mesh; plotNo: number; isCommercial: boolean }[] = [];

    // Commercial Plots 1–10 along front belt (z = 6.2)
    for (let i = 0; i < 10; i++) {
      const plotNo = i + 1;
      const x = -7.6 + i * 1.45;
      const z = 6.2;
      const geom = new THREE.BoxGeometry(1.22, 0.42, 1.35);
      const mat = new THREE.MeshStandardMaterial({
        color: '#C69C6D',
        roughness: 0.45,
        metalness: 0.1,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(x, 0.36, z);
      mesh.castShadow = true;
      mesh.userData = { plotNo, isCommercial: true };
      plotsGroup.add(mesh);
      plotMeshes.push({ mesh, plotNo, isCommercial: true });
    }

    // Residential Plots 11–57 arranged in clean blocks
    const resPositions: [number, number][] = [];
    // Row 1 (11–22)
    for (let i = 0; i < 12; i++) resPositions.push([-8.2 + i * 1.28, 2.6]);
    // Row 2 (23–34)
    for (let i = 0; i < 12; i++) resPositions.push([-8.2 + i * 1.28, -1.6]);
    // Row 3 (35–46)
    for (let i = 0; i < 12; i++) resPositions.push([-8.2 + i * 1.28, -2.95]);
    // Row 4 (47–57)
    for (let i = 0; i < 11; i++) resPositions.push([-8.2 + i * 1.38, -6.1]);

    resPositions.forEach(([x, z], idx) => {
      const plotNo = 11 + idx;
      const geom = new THREE.BoxGeometry(1.1, 0.26, 1.12);
      const mat = new THREE.MeshStandardMaterial({
        color: '#e8f2ed',
        roughness: 0.6,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(x, 0.28, z);
      mesh.castShadow = true;
      mesh.userData = { plotNo, isCommercial: false };
      plotsGroup.add(mesh);
      plotMeshes.push({ mesh, plotNo, isCommercial: false });
    });

    // Raycaster for clicking any of the 57 3D plots
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const handlePointerDown = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(plotMeshes.map((p) => p.mesh));
      if (hits.length > 0) {
        const hitPlotNo = hits[0].object.userData.plotNo as number;
        if (hitPlotNo) setSelectedPlot(hitPlotNo);
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);

    // Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Smooth Animation Loop
    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.autoRotate = autoRotateRef.current;
      controls.update();

      const exp = explodeRef.current / 100;
      const stage = stageRef.current;

      // Explode layer targets
      landGroup.position.y = THREE.MathUtils.lerp(landGroup.position.y, 0, 0.1);
      roadsGroup.position.y = THREE.MathUtils.lerp(
        roadsGroup.position.y,
        stage >= 2 ? exp * 1.6 : -3,
        0.1
      );
      roadsGroup.visible = stage >= 2 || roadsGroup.position.y > -2.5;

      parkSecurityGroup.position.y = THREE.MathUtils.lerp(
        parkSecurityGroup.position.y,
        stage >= 3 ? exp * 3.2 : -3,
        0.1
      );
      parkSecurityGroup.visible = stage >= 3 || parkSecurityGroup.position.y > -2.5;

      plotsGroup.position.y = THREE.MathUtils.lerp(
        plotsGroup.position.y,
        stage >= 4 ? exp * 4.8 : -3,
        0.1
      );
      plotsGroup.visible = stage >= 4 || plotsGroup.position.y > -2.5;

      // Highlight selected 3D plot & extrude it upward
      const activeNo = selectedPlotRef.current;
      plotMeshes.forEach(({ mesh, plotNo, isCommercial }) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        const isSel = plotNo === activeNo;
        const targetY = isSel ? 0.58 : isCommercial ? 0.36 : 0.28;
        mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, 0.15);
        const targetScaleY = isSel ? 1.85 : 1;
        mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetScaleY, 0.15);

        if (isSel) {
          mat.color.set('#ffd166');
          mat.emissive.set('#c69c6d');
          mat.emissiveIntensity = 0.45;
        } else {
          mat.color.set(isCommercial ? '#C69C6D' : '#e8f2ed');
          mat.emissive.set('#000000');
          mat.emissiveIntensity = 0;
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  const isCommercial = selectedPlot <= 10;
  const plotSqYds = PLOT_EXTENTS[selectedPlot] ?? 190.55;

  return (
    <section className="bg-[#08231A] text-white rounded-3xl overflow-hidden border border-[#1E6B52]/40 shadow-2xl">
      {/* Top Control Header */}
      <div className="p-5 sm:p-7 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C69C6D]">
            <Box className="w-4 h-4" />
            <span>Interactive 3D Explode & Build View</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
            MARINA 3D Master Plan Explorer
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-1">
            Drag to orbit 360°, scroll to zoom, slide <strong>Explode Layers</strong> to inspect
            every architectural stratum, or click any of the 57 3D plots.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setExplode((e) => (e > 0 ? 0 : 75))}
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer ${
              explode > 0
                ? 'bg-[#C69C6D] text-[#08231A]'
                : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{explode > 0 ? 'Assemble 3D' : 'Explode Layers'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setBuildStage(1);
              setIsPlayingBuild(true);
            }}
            className="inline-flex items-center gap-1.5 bg-[#1E6B52] hover:bg-[#258062] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#C69C6D]" />
            <span>Play Build Sequence</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((r) => !r)}
            className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3 py-2.5 rounded-xl border border-white/15 cursor-pointer"
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{autoRotate ? 'Pause' : 'Orbit'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setExplode(0);
              setBuildStage(4);
              resetCameraRef.current?.();
            }}
            title="Reset 3D Camera"
            className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="relative h-[380px] sm:h-[480px] w-full bg-[#071D16]">
        {webglError ? (
          <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-3">
            <img
              src="./images/marina-3d-aerial.jpg"
              alt="MARINA 3D Master Plan"
              className="max-h-64 rounded-xl object-cover"
            />
            <p className="text-sm text-stone-300">
              Interactive 3D WebGL preview is unavailable on this browser; showing 3D aerial view.
            </p>
          </div>
        ) : (
          <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
        )}

        {/* Floating Layer Legend Overlay */}
        <div className="pointer-events-none absolute top-4 left-4 hidden sm:flex flex-col gap-1.5 bg-[#08231A]/80 backdrop-blur-md border border-white/15 rounded-xl p-3 text-[11px]">
          <span className="font-bold text-[#C69C6D] uppercase tracking-wider">
            3D Strata Layers
          </span>
          <span className="text-stone-200">• Plots 1–10 (Gold) & 11–57 (Cream)</span>
          <span className="text-stone-200">• Park (Ac. 0.39.5 Cts) & Solar Lights</span>
          <span className="text-stone-200">• 40 ft & 30 ft BT Roads + Walking Track</span>
          <span className="text-stone-200">• R.S No. 120/2 Base & 12-Lane Highway</span>
        </div>
      </div>

      {/* Interactive Controls Bar: Explode Slider + Build Stage Stepper */}
      <div className="p-5 sm:p-6 bg-[#0F3D2E] border-t border-white/10 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Explode Slider */}
          <div className="lg:col-span-5 bg-[#08231A]/60 rounded-2xl p-4 border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#C69C6D] uppercase tracking-wider">
                Explode 3D Layers
              </span>
              <span className="text-white">{explode}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={explode}
              onChange={(e) => setExplode(Number(e.target.value))}
              aria-label="Explode 3D Layers"
              className="w-full accent-[#C69C6D] cursor-pointer"
            />
          </div>

          {/* Build Stage Stepper */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {BUILD_STAGES.map((s) => {
              const active = buildStage === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setIsPlayingBuild(false);
                    setBuildStage(s.id);
                  }}
                  className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#C69C6D] text-[#08231A] border-[#C69C6D] shadow-md'
                      : buildStage > s.id
                      ? 'bg-[#1E6B52]/50 text-white border-white/20'
                      : 'bg-[#08231A]/50 text-stone-300 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="text-xs font-bold">{s.label}</div>
                  <div
                    className={`text-[10px] mt-0.5 line-clamp-2 ${
                      active ? 'text-[#08231A]/85' : 'text-stone-300'
                    }`}
                  >
                    {s.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected 3D Plot Action Bar */}
        <div className="bg-[#08231A] rounded-2xl p-4 sm:p-5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs">
              <span className="bg-[#C69C6D] text-[#08231A] font-bold px-2.5 py-0.5 rounded-full">
                3D Selected: Plot #{selectedPlot}
              </span>
              <span className="text-stone-300">
                {isCommercial ? 'Commercial Frontage' : 'Residential Plot'}
              </span>
            </div>
            <div className="font-display text-lg font-bold mt-1">
              {plotSqYds.toFixed(2)} Sq. Yards ({(plotSqYds * 9).toLocaleString(undefined, { maximumFractionDigits: 0 })} Sq. Ft)
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              openEnquiry({
                project: `MARINA – Plot #${selectedPlot} (${plotSqYds.toFixed(2)} Sq.Yds • ${
                  isCommercial ? 'Commercial Frontage' : 'Residential'
                })`,
                mode: 'enquiry',
              })
            }
            className="inline-flex items-center justify-center gap-2 bg-[#C69C6D] hover:bg-[#d6ae80] text-[#08231A] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer shrink-0"
          >
            <span>Enquire Plot #{selectedPlot}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

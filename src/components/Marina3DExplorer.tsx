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
  Building2,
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
  { id: 1, label: '1. Land & Highway', desc: 'R.S No. 120/2 • 12-Lane Port Highway' },
  { id: 2, label: '2. BT Roads & Tracks', desc: '40 ft & 30 ft BT Roads + Walking Track on Both Sides' },
  { id: 3, label: '3. Park & Security', desc: 'Compound Wall, Arch, Gazebo, Gym & Solar Lights' },
  { id: 4, label: '4. 57 Plots & Builds', desc: '57 Plots + 3D Commercial & Future Homes' },
];

export function Marina3DExplorer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { openEnquiry } = useEnquiry();

  const [explode, setExplode] = useState<number>(0);
  const [buildStage, setBuildStage] = useState<number>(4);
  const [showBuildings, setShowBuildings] = useState<boolean>(true);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isPlayingBuild, setIsPlayingBuild] = useState<boolean>(false);
  const [selectedPlot, setSelectedPlot] = useState<number>(1);
  const [hoveredPlot, setHoveredPlot] = useState<number | null>(null);
  const [webglError, setWebglError] = useState<boolean>(false);

  const explodeRef = useRef(explode);
  const stageRef = useRef(buildStage);
  const buildingsRef = useRef(showBuildings);
  const autoRotateRef = useRef(autoRotate);
  const selectedPlotRef = useRef(selectedPlot);
  const hoveredPlotRef = useRef(hoveredPlot);
  const resetCameraRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    explodeRef.current = explode;
  }, [explode]);

  useEffect(() => {
    stageRef.current = buildStage;
  }, [buildStage]);

  useEffect(() => {
    buildingsRef.current = showBuildings;
  }, [showBuildings]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    selectedPlotRef.current = selectedPlot;
  }, [selectedPlot]);

  useEffect(() => {
    hoveredPlotRef.current = hoveredPlot;
  }, [hoveredPlot]);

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
    const height = container.clientHeight || 500;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#071D16');
    scene.fog = new THREE.Fog('#071D16', 32, 72);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 150);
    const defaultCamPos = new THREE.Vector3(16, 13.5, 18.5);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2.08;
    controls.minDistance = 8;
    controls.maxDistance = 38;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.7;

    resetCameraRef.current = () => {
      camera.position.copy(defaultCamPos);
      controls.target.set(0, 0.6, 0);
      controls.update();
    };

    // Lighting
    scene.add(new THREE.AmbientLight('#ffffff', 0.8));

    const sun = new THREE.DirectionalLight('#fff5e4', 1.65);
    sun.position.set(15, 24, 14);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    scene.add(sun);

    const rimLight = new THREE.DirectionalLight('#C69C6D', 0.6);
    rimLight.position.set(-14, 9, -12);
    scene.add(rimLight);

    // 5 Architectural Groups (4 strata + 3D buildings layer)
    const landGroup = new THREE.Group();
    const roadsGroup = new THREE.Group();
    const parkSecurityGroup = new THREE.Group();
    const plotsGroup = new THREE.Group();
    const buildingsGroup = new THREE.Group();

    scene.add(landGroup, roadsGroup, parkSecurityGroup, plotsGroup, buildingsGroup);

    // --- LAYER 1: Land & Survey Base + 12-Lane Port Highway + Moving Cars ---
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

    const highway = new THREE.Mesh(
      new THREE.BoxGeometry(23, 0.14, 2.4),
      new THREE.MeshStandardMaterial({ color: '#222629', roughness: 0.7 })
    );
    highway.position.set(0, 0.07, 9.5);
    landGroup.add(highway);

    const hwDivider = new THREE.Mesh(
      new THREE.BoxGeometry(22.6, 0.18, 0.12),
      new THREE.MeshStandardMaterial({ color: '#e6b800' })
    );
    hwDivider.position.set(0, 0.09, 9.5);
    landGroup.add(hwDivider);

    // Animated Highway Cars
    const cars: { mesh: THREE.Mesh; speed: number; dir: number }[] = [];
    const carColors = ['#f8fafc', '#C69C6D', '#60a5fa', '#e2e8f0'];
    [-7, -1, 4, 8].forEach((x, idx) => {
      const dir = idx % 2 === 0 ? 1 : -1;
      const car = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.24, 0.34),
        new THREE.MeshStandardMaterial({ color: carColors[idx % carColors.length], roughness: 0.3 })
      );
      car.position.set(x, 0.25, dir > 0 ? 10.0 : 9.0);
      car.castShadow = true;
      landGroup.add(car);
      cars.push({ mesh: car, speed: 0.035 + idx * 0.008, dir });
    });

    // --- LAYER 2: 40 ft & 30 ft BT Roads + Walking Track on Both Sides ---
    const roadMat = new THREE.MeshStandardMaterial({ color: '#2b3035', roughness: 0.65 });
    const trackMat = new THREE.MeshStandardMaterial({ color: '#d4b48c', roughness: 0.8 });

    const mainRoad = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 14.4), roadMat);
    mainRoad.position.set(-0.5, 0.12, 0);
    roadsGroup.add(mainRoad);

    [-1.45, 0.45].forEach((x) => {
      const track = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, 14.4), trackMat);
      track.position.set(x, 0.12, 0);
      roadsGroup.add(track);
    });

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

    // --- LAYER 3: Compound Wall, Grand Entrance Arch, Park Gazebo, Gym & Solar Lights ---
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

    // Grand Entrance Arch & Security Cabin
    const archMat = new THREE.MeshStandardMaterial({ color: '#0F3D2E', roughness: 0.5 });
    const archGold = new THREE.MeshStandardMaterial({ color: '#C69C6D', roughness: 0.4 });
    [-1.4, 0.4].forEach((x) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.65, 0.45), archMat);
      pillar.position.set(x, 0.85, 7.8);
      pillar.castShadow = true;
      parkSecurityGroup.add(pillar);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.32, 0.55), archGold);
    beam.position.set(-0.5, 1.68, 7.8);
    beam.castShadow = true;
    parkSecurityGroup.add(beam);

    const securityCabin = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.65, 0.75),
      new THREE.MeshStandardMaterial({ color: '#f3f4f6' })
    );
    securityCabin.position.set(1.2, 0.42, 7.5);
    parkSecurityGroup.add(securityCabin);

    // Open Space Park (Ac. 0.39.5 Cts)
    const parkBase = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.14, 13.8),
      new THREE.MeshStandardMaterial({ color: '#1f7a4c', roughness: 0.8 })
    );
    parkBase.position.set(7.8, 0.15, -0.2);
    parkSecurityGroup.add(parkBase);

    // Park Circular Walking Track & Gazebo Pavilion
    const parkRing = new THREE.Mesh(
      new THREE.RingGeometry(0.7, 1.0, 24),
      new THREE.MeshStandardMaterial({ color: '#d4b48c', side: THREE.DoubleSide })
    );
    parkRing.rotation.x = -Math.PI / 2;
    parkRing.position.set(7.8, 0.24, 0.2);
    parkSecurityGroup.add(parkRing);

    const gazeboRoof = new THREE.Mesh(
      new THREE.ConeGeometry(0.72, 0.45, 6),
      archGold
    );
    gazeboRoof.position.set(7.8, 0.95, 0.2);
    gazeboRoof.castShadow = true;
    const gazeboBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.6, 0.15, 6),
      new THREE.MeshStandardMaterial({ color: '#e5e7eb' })
    );
    gazeboBase.position.set(7.8, 0.28, 0.2);
    parkSecurityGroup.add(gazeboRoof, gazeboBase);

    // Outdoor Gym & Kids Play Pad
    const gymPad = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.16, 2.2),
      new THREE.MeshStandardMaterial({ color: '#cbd5e1' })
    );
    gymPad.position.set(7.8, 0.18, -3.2);
    parkSecurityGroup.add(gymPad);

    [-3.7, -2.7].forEach((z) => {
      const equip = new THREE.Mesh(
        new THREE.BoxGeometry(0.35, 0.45, 0.35),
        new THREE.MeshStandardMaterial({ color: '#ea580c' })
      );
      equip.position.set(7.8, 0.45, z);
      parkSecurityGroup.add(equip);
    });

    // Park Trees
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#6e472b' });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#2ea05b' });
    [-5.6, -1.6, 2.2, 4.4, 5.8].forEach((z) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.55, 8), trunkMat);
      trunk.position.set(7.8, 0.48, z);
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 8), leafMat);
      canopy.position.set(7.8, 1.02, z);
      canopy.castShadow = true;
      parkSecurityGroup.add(trunk, canopy);
    });

    // Solar LED Street Lights
    const poleMat = new THREE.MeshStandardMaterial({ color: '#9aa5b1', metalness: 0.6 });
    const bulbMat = new THREE.MeshStandardMaterial({
      color: '#ffe599',
      emissive: '#ffd966',
      emissiveIntensity: 0.85,
    });
    [-5, -2, 1, 4, 6.5].forEach((z) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.2, 6), poleMat);
      pole.position.set(-1.3, 0.7, z);
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.12), bulbMat);
      bulb.position.set(-1.15, 1.3, z);
      parkSecurityGroup.add(pole, bulb);
    });

    // --- LAYER 4: 57 Interactive 3D Plots + LAYER 5: 3D Buildings & Homes ---
    const plotMeshes: { mesh: THREE.Mesh; plotNo: number; isCommercial: boolean }[] = [];

    const addCommercialBuilding = (x: number, z: number, heightFactor: number) => {
      const bGroup = new THREE.Group();
      const bodyH = 0.85 + heightFactor * 0.35;
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, bodyH, 0.95),
        new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.4 })
      );
      body.position.set(0, bodyH / 2, 0);
      body.castShadow = true;

      const glassBand = new THREE.Mesh(
        new THREE.BoxGeometry(0.98, bodyH * 0.55, 0.98),
        new THREE.MeshStandardMaterial({ color: '#1e3a4c', metalness: 0.55, roughness: 0.2 })
      );
      glassBand.position.set(0, bodyH * 0.55, 0);

      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(1.02, 0.08, 1.02),
        archGold
      );
      roof.position.set(0, bodyH + 0.04, 0);

      bGroup.add(body, glassBand, roof);
      bGroup.position.set(x, 0.57, z);
      buildingsGroup.add(bGroup);
    };

    const addModernHome = (x: number, z: number, variant: number) => {
      const hGroup = new THREE.Group();
      const bodyH = variant % 2 === 0 ? 0.55 : 0.72;
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, bodyH, 0.76),
        new THREE.MeshStandardMaterial({ color: '#faf6f0', roughness: 0.7 })
      );
      body.position.set(0, bodyH / 2, 0);
      body.castShadow = true;

      const accent = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, bodyH * 0.9, 0.8),
        new THREE.MeshStandardMaterial({ color: '#c69c6d', roughness: 0.6 })
      );
      accent.position.set(0.15, bodyH * 0.45, 0);

      const glass = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, bodyH * 0.4, 0.81),
        new THREE.MeshStandardMaterial({ color: '#1e3a4c', metalness: 0.4, roughness: 0.2 })
      );
      glass.position.set(-0.12, bodyH * 0.55, 0);

      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(0.84, 0.07, 0.84),
        archMat
      );
      roof.position.set(0, bodyH + 0.035, 0);

      hGroup.add(body, accent, glass, roof);
      hGroup.position.set(x, 0.41, z);
      buildingsGroup.add(hGroup);
    };

    // Commercial Plots 1–10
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

      // Add detailed 3D commercial building on commercial frontage
      addCommercialBuilding(x, z, (i % 3) * 0.4);
    }

    // Residential Plots 11–57
    const resPositions: [number, number][] = [];
    for (let i = 0; i < 12; i++) resPositions.push([-8.2 + i * 1.28, 2.6]);
    for (let i = 0; i < 12; i++) resPositions.push([-8.2 + i * 1.28, -1.6]);
    for (let i = 0; i < 12; i++) resPositions.push([-8.2 + i * 1.28, -2.95]);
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

      // Add sample 3D modern homes on select residential plots to visualize built community
      if (idx % 3 === 0 || idx === 1 || idx === 14 || idx === 27) {
        addModernHome(x, z, idx);
      }
    });

    // Raycaster for hover + click on 3D plots
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const getHitPlot = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(plotMeshes.map((p) => p.mesh));
      return hits.length > 0 ? (hits[0].object.userData.plotNo as number) : null;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const hit = getHitPlot(e);
      setHoveredPlot(hit);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
    };

    const handlePointerDown = (e: PointerEvent) => {
      const hit = getHitPlot(e);
      if (hit) setSelectedPlot(hit);
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.autoRotate = autoRotateRef.current;
      controls.update();

      // Move highway cars smoothly
      cars.forEach((c) => {
        c.mesh.position.x += c.speed * c.dir;
        if (c.dir > 0 && c.mesh.position.x > 11) c.mesh.position.x = -11;
        if (c.dir < 0 && c.mesh.position.x < -11) c.mesh.position.x = 11;
      });

      const exp = explodeRef.current / 100;
      const stage = stageRef.current;
      const showBldgs = buildingsRef.current;

      landGroup.position.y = THREE.MathUtils.lerp(landGroup.position.y, 0, 0.1);
      roadsGroup.position.y = THREE.MathUtils.lerp(
        roadsGroup.position.y,
        stage >= 2 ? exp * 1.5 : -3.5,
        0.1
      );
      roadsGroup.visible = stage >= 2 || roadsGroup.position.y > -3;

      parkSecurityGroup.position.y = THREE.MathUtils.lerp(
        parkSecurityGroup.position.y,
        stage >= 3 ? exp * 3.0 : -3.5,
        0.1
      );
      parkSecurityGroup.visible = stage >= 3 || parkSecurityGroup.position.y > -3;

      plotsGroup.position.y = THREE.MathUtils.lerp(
        plotsGroup.position.y,
        stage >= 4 ? exp * 4.5 : -3.5,
        0.1
      );
      plotsGroup.visible = stage >= 4 || plotsGroup.position.y > -3;

      buildingsGroup.position.y = THREE.MathUtils.lerp(
        buildingsGroup.position.y,
        stage >= 4 && showBldgs ? exp * 6.1 : -4.5,
        0.1
      );
      buildingsGroup.visible = (stage >= 4 && showBldgs) || buildingsGroup.position.y > -4;

      const activeNo = selectedPlotRef.current;
      const hoverNo = hoveredPlotRef.current;
      plotMeshes.forEach(({ mesh, plotNo, isCommercial }) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        const isSel = plotNo === activeNo;
        const isHov = plotNo === hoverNo;
        const targetY = isSel ? 0.56 : isHov ? 0.44 : isCommercial ? 0.36 : 0.28;
        mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, 0.16);
        const targetScaleY = isSel ? 1.8 : isHov ? 1.35 : 1;
        mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetScaleY, 0.16);

        if (isSel) {
          mat.color.set('#ffd166');
          mat.emissive.set('#c69c6d');
          mat.emissiveIntensity = 0.5;
        } else if (isHov) {
          mat.color.set('#fde68a');
          mat.emissive.set('#c69c6d');
          mat.emissiveIntensity = 0.25;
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
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  const selectedIsCommercial = selectedPlot <= 10;
  const selectedSqYds = PLOT_EXTENTS[selectedPlot] ?? 190.55;

  return (
    <section className="bg-[#08231A] text-white rounded-3xl overflow-hidden border border-[#1E6B52]/40 shadow-2xl">
      {/* Top Control Header */}
      <div className="p-5 sm:p-7 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C69C6D]">
            <Box className="w-4 h-4" />
            <span>Interactive 3D Explode, Plots & Build View</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
            MARINA 3D Master Plan Explorer
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-1">
            Drag to orbit 360°, scroll to zoom, toggle <strong>3D Buildings</strong>, slide{' '}
            <strong>Explode Layers</strong>, or click any of the 57 3D plots.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowBuildings((b) => !b)}
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer ${
              showBuildings
                ? 'bg-[#C69C6D] text-[#08231A]'
                : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>3D Buildings: {showBuildings ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => setExplode((e) => (e > 0 ? 0 : 75))}
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer ${
              explode > 0
                ? 'bg-[#C69C6D] text-[#08231A]'
                : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{explode > 0 ? 'Assemble' : 'Explode Layers'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setBuildStage(1);
              setIsPlayingBuild(true);
            }}
            className="inline-flex items-center gap-1.5 bg-[#1E6B52] hover:bg-[#258062] text-white text-xs font-bold px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#C69C6D]" />
            <span>Play Build</span>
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
              setShowBuildings(true);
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
      <div className="relative h-[400px] sm:h-[500px] w-full bg-[#071D16]">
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
          <div ref={containerRef} className="w-full h-full active:cursor-grabbing" />
        )}

        {/* Floating Layer Legend Overlay */}
        <div className="pointer-events-none absolute top-4 left-4 hidden sm:flex flex-col gap-1.5 bg-[#08231A]/80 backdrop-blur-md border border-white/15 rounded-xl p-3 text-[11px]">
          <span className="font-bold text-[#C69C6D] uppercase tracking-wider">
            5 Explodable 3D Strata
          </span>
          <span className="text-stone-200">5. 3D Commercial Complexes & Modern Homes</span>
          <span className="text-stone-200">4. Plots 1–10 (Gold) & 11–57 (Cream)</span>
          <span className="text-stone-200">3. Park (Ac. 0.39.5 Cts), Gazebo & Solar Lights</span>
          <span className="text-stone-200">2. 40 ft & 30 ft BT Roads + Walking Track</span>
          <span className="text-stone-200">1. R.S No. 120/2 Base & 12-Lane Highway</span>
        </div>

        {/* Live Hover HUD Badge */}
        {hoveredPlot && (
          <div className="pointer-events-none absolute top-4 right-4 bg-[#C69C6D] text-[#08231A] font-bold text-xs px-3.5 py-2 rounded-xl shadow-lg">
            Plot #{hoveredPlot} • {(PLOT_EXTENTS[hoveredPlot] ?? 190.55).toFixed(2)} Sq.Yds (
            {hoveredPlot <= 10 ? 'Commercial' : 'Residential'})
          </div>
        )}
      </div>

      {/* Interactive Controls Bar: Explode Slider + Build Stage Stepper */}
      <div className="p-5 sm:p-6 bg-[#0F3D2E] border-t border-white/10 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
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
                {selectedPlot <= 10 ? 'Commercial Frontage' : 'Residential Plot'}
              </span>
            </div>
            <div className="font-display text-lg font-bold mt-1">
              {(PLOT_EXTENTS[selectedPlot] ?? 190.55).toFixed(2)} Sq. Yards (
              {((PLOT_EXTENTS[selectedPlot] ?? 190.55) * 9).toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}{' '}
              Sq. Ft)
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              openEnquiry({
                project: `MARINA – Plot #${selectedPlot} (${selectedSqYds.toFixed(2)} Sq.Yds • ${
                  selectedIsCommercial ? 'Commercial Frontage' : 'Residential'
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

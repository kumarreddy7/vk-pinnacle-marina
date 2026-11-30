import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCcw, Box, ArrowRight } from 'lucide-react';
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
  { id: 4, label: '4. 57 Plots & Builds', desc: 'Commercial Frontage & Modern Residential Homes' },
];

export function Marina3DExplorer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { openEnquiry } = useEnquiry();

  const [buildStage, setBuildStage] = useState<number>(1);
  const [selectedPlot, setSelectedPlot] = useState<number>(1);
  const [hoveredPlot, setHoveredPlot] = useState<number | null>(null);
  const [webglError, setWebglError] = useState<boolean>(false);

  const stageRef = useRef(buildStage);
  const selectedPlotRef = useRef(selectedPlot);
  const hoveredPlotRef = useRef(hoveredPlot);
  const resetCameraRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    stageRef.current = buildStage;
  }, [buildStage]);

  useEffect(() => {
    selectedPlotRef.current = selectedPlot;
  }, [selectedPlot]);

  useEffect(() => {
    hoveredPlotRef.current = hoveredPlot;
  }, [hoveredPlot]);

  // Continuous looping build sequence (1 -> 2 -> 3 -> 4 -> 4 (hold) -> 1 ...)
  useEffect(() => {
    const sequence = [1, 2, 3, 4, 4];
    let step = 0;
    const timer = window.setInterval(() => {
      step = (step + 1) % sequence.length;
      setBuildStage(sequence[step]);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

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
    scene.fog = new THREE.Fog('#071D16', 34, 75);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 150);
    const defaultCamPos = new THREE.Vector3(16.5, 13.5, 19);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2.08;
    controls.minDistance = 8;
    controls.maxDistance = 38;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.65;

    resetCameraRef.current = () => {
      camera.position.copy(defaultCamPos);
      controls.target.set(0, 0.6, 0);
      controls.update();
    };

    // Lighting
    scene.add(new THREE.AmbientLight('#ffffff', 0.85));

    const sun = new THREE.DirectionalLight('#fff5e4', 1.7);
    sun.position.set(16, 25, 14);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    scene.add(sun);

    const rimLight = new THREE.DirectionalLight('#C69C6D', 0.65);
    rimLight.position.set(-14, 9, -12);
    scene.add(rimLight);

    // 4 Stage Groups
    const landGroup = new THREE.Group();
    const roadsGroup = new THREE.Group();
    const parkSecurityGroup = new THREE.Group();
    const plotsAndBuildsGroup = new THREE.Group();

    scene.add(landGroup, roadsGroup, parkSecurityGroup, plotsAndBuildsGroup);

    // --- STAGE 1: Land & 12-Lane Port Highway + Moving Vehicles ---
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
      new THREE.BoxGeometry(24, 0.14, 2.5),
      new THREE.MeshStandardMaterial({ color: '#222629', roughness: 0.7 })
    );
    highway.position.set(0, 0.07, 9.6);
    landGroup.add(highway);

    const hwDivider = new THREE.Mesh(
      new THREE.BoxGeometry(23.6, 0.18, 0.12),
      new THREE.MeshStandardMaterial({ color: '#e6b800' })
    );
    hwDivider.position.set(0, 0.09, 9.6);
    landGroup.add(hwDivider);

    const cars: { mesh: THREE.Group; speed: number; dir: number }[] = [];
    const carColors = ['#f8fafc', '#C69C6D', '#60a5fa', '#e2e8f0'];
    [-7, -1, 4, 8].forEach((x, idx) => {
      const dir = idx % 2 === 0 ? 1 : -1;
      const carGroup = new THREE.Group();
      const chassis = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.18, 0.34),
        new THREE.MeshStandardMaterial({ color: carColors[idx % carColors.length], roughness: 0.3 })
      );
      chassis.position.y = 0.09;
      const cabin = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.14, 0.28),
        new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.4, roughness: 0.2 })
      );
      cabin.position.set(-0.04 * dir, 0.22, 0);
      carGroup.add(chassis, cabin);
      carGroup.position.set(x, 0.14, dir > 0 ? 10.15 : 9.05);
      landGroup.add(carGroup);
      cars.push({ mesh: carGroup, speed: 0.035 + idx * 0.008, dir });
    });

    // --- STAGE 2: 40 ft & 30 ft BT Roads + Walking Track on Both Sides ---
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

    // --- STAGE 3: Compound Wall, Grand Entrance Arch, Gazebo, Gym, Kids Play & Solar Lights ---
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

    const archMat = new THREE.MeshStandardMaterial({ color: '#0F3D2E', roughness: 0.5 });
    const archGold = new THREE.MeshStandardMaterial({ color: '#C69C6D', roughness: 0.4 });
    [-1.4, 0.4].forEach((x) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.75, 0.45), archMat);
      pillar.position.set(x, 0.9, 7.8);
      pillar.castShadow = true;
      parkSecurityGroup.add(pillar);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.36, 0.6), archGold);
    beam.position.set(-0.5, 1.78, 7.8);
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

    const parkRing = new THREE.Mesh(
      new THREE.RingGeometry(0.7, 1.0, 24),
      new THREE.MeshStandardMaterial({ color: '#d4b48c', side: THREE.DoubleSide })
    );
    parkRing.rotation.x = -Math.PI / 2;
    parkRing.position.set(7.8, 0.24, 0.2);
    parkSecurityGroup.add(parkRing);

    const gazeboRoof = new THREE.Mesh(new THREE.ConeGeometry(0.75, 0.45, 6), archGold);
    gazeboRoof.position.set(7.8, 1.0, 0.2);
    gazeboRoof.castShadow = true;
    const gazeboBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.6, 0.15, 6),
      new THREE.MeshStandardMaterial({ color: '#e5e7eb' })
    );
    gazeboBase.position.set(7.8, 0.28, 0.2);
    parkSecurityGroup.add(gazeboRoof, gazeboBase);

    // Gazebo pillars
    for (let a = 0; a < 6; a++) {
      const ang = (a / 6) * Math.PI * 2;
      const p = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 0.62, 6),
        new THREE.MeshStandardMaterial({ color: '#ffffff' })
      );
      p.position.set(7.8 + Math.cos(ang) * 0.48, 0.62, 0.2 + Math.sin(ang) * 0.48);
      parkSecurityGroup.add(p);
    }

    const gymPad = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.16, 2.2),
      new THREE.MeshStandardMaterial({ color: '#cbd5e1' })
    );
    gymPad.position.set(7.8, 0.18, -3.2);
    parkSecurityGroup.add(gymPad);

    [-3.7, -2.7].forEach((z) => {
      const equip = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.45, 0.32),
        new THREE.MeshStandardMaterial({ color: '#ea580c' })
      );
      equip.position.set(7.8, 0.45, z);
      parkSecurityGroup.add(equip);
    });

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

    const poleMat = new THREE.MeshStandardMaterial({ color: '#9aa5b1', metalness: 0.6 });
    const bulbMat = new THREE.MeshStandardMaterial({
      color: '#ffe599',
      emissive: '#ffd966',
      emissiveIntensity: 0.9,
    });
    [-5, -2, 1, 4, 6.5].forEach((z) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.2, 6), poleMat);
      pole.position.set(-1.3, 0.7, z);
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.12), bulbMat);
      bulb.position.set(-1.15, 1.3, z);
      parkSecurityGroup.add(pole, bulb);
    });

    // --- STAGE 4: 57 Interactive Plots + Detailed 3D Commercial & Residential Architecture ---
    const plotMeshes: { mesh: THREE.Mesh; plotNo: number; isCommercial: boolean }[] = [];

    const addDetailedCommercialBuilding = (x: number, z: number, heightFactor: number) => {
      const bGroup = new THREE.Group();
      const bodyH = 0.95 + heightFactor * 0.4;

      // Ground-floor retail podium
      const podium = new THREE.Mesh(
        new THREE.BoxGeometry(1.04, 0.34, 1.04),
        new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.4 })
      );
      podium.position.set(0, 0.17, 0);
      podium.castShadow = true;

      // Upper glass curtain-wall tower
      const tower = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, bodyH - 0.34, 0.9),
        new THREE.MeshStandardMaterial({ color: '#16384a', metalness: 0.6, roughness: 0.18 })
      );
      tower.position.set(0, 0.34 + (bodyH - 0.34) / 2, 0);
      tower.castShadow = true;

      // Architectural fins & gold crown
      const canopy = new THREE.Mesh(
        new THREE.BoxGeometry(1.12, 0.06, 0.3),
        archGold
      );
      canopy.position.set(0, 0.36, 0.48);

      const crown = new THREE.Mesh(
        new THREE.BoxGeometry(0.98, 0.08, 0.98),
        archGold
      );
      crown.position.set(0, bodyH + 0.04, 0);

      bGroup.add(podium, tower, canopy, crown);
      bGroup.position.set(x, 0.56, z);
      plotsAndBuildsGroup.add(bGroup);
    };

    const addDetailedModernHome = (x: number, z: number, variant: number) => {
      const hGroup = new THREE.Group();
      const bodyH = variant % 2 === 0 ? 0.58 : 0.74;

      // Main white stucco volume
      const mainVol = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, bodyH, 0.72),
        new THREE.MeshStandardMaterial({ color: '#faf6f0', roughness: 0.65 })
      );
      mainVol.position.set(0, bodyH / 2, -0.04);
      mainVol.castShadow = true;

      // Warm sandstone cladding wing
      const stoneWing = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, bodyH * 0.92, 0.78),
        new THREE.MeshStandardMaterial({ color: '#c69c6d', roughness: 0.55 })
      );
      stoneWing.position.set(0.18, bodyH * 0.46, 0);

      // Glowing warm interior window
      const windowGlass = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, bodyH * 0.42, 0.76),
        new THREE.MeshStandardMaterial({
          color: '#fde68a',
          emissive: '#f59e0b',
          emissiveIntensity: 0.35,
          roughness: 0.2,
        })
      );
      windowGlass.position.set(-0.14, bodyH * 0.54, 0);

      // Cantilevered balcony slab
      const balcony = new THREE.Mesh(
        new THREE.BoxGeometry(0.84, 0.05, 0.28),
        archMat
      );
      balcony.position.set(0, bodyH * 0.52, 0.36);

      // Rooftop pergola parapet
      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(0.84, 0.07, 0.82),
        archMat
      );
      roof.position.set(0, bodyH + 0.035, 0);

      hGroup.add(mainVol, stoneWing, windowGlass, balcony, roof);
      hGroup.position.set(x, 0.41, z);
      plotsAndBuildsGroup.add(hGroup);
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
      plotsAndBuildsGroup.add(mesh);
      plotMeshes.push({ mesh, plotNo, isCommercial: true });

      addDetailedCommercialBuilding(x, z, (i % 3) * 0.35);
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
      plotsAndBuildsGroup.add(mesh);
      plotMeshes.push({ mesh, plotNo, isCommercial: false });

      // Detailed modern homes on key residential plots
      if (idx % 2 === 0) {
        addDetailedModernHome(x, z, idx);
      }
    });

    // Raycaster for hover + click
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

    // Smooth Stage Build Animation Loop
    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();

      // Move highway cars smoothly
      cars.forEach((c) => {
        c.mesh.position.x += c.speed * c.dir;
        if (c.dir > 0 && c.mesh.position.x > 11.5) c.mesh.position.x = -11.5;
        if (c.dir < 0 && c.mesh.position.x < -11.5) c.mesh.position.x = 11.5;
      });

      const stage = stageRef.current;

      // Smoothly animate each stage rising/assembling into place
      const lerpLayer = (group: THREE.Group, active: boolean) => {
        const targetY = active ? 0 : -2.6;
        const targetScale = active ? 1 : 0.01;
        group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, 0.1);
        group.scale.y = THREE.MathUtils.lerp(group.scale.y, targetScale, 0.1);
        group.visible = active || group.scale.y > 0.05;
      };

      lerpLayer(roadsGroup, stage >= 2);
      lerpLayer(parkSecurityGroup, stage >= 3);
      lerpLayer(plotsAndBuildsGroup, stage >= 4);

      const activeNo = selectedPlotRef.current;
      const hoverNo = hoveredPlotRef.current;
      plotMeshes.forEach(({ mesh, plotNo, isCommercial }) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        const isSel = plotNo === activeNo;
        const isHov = plotNo === hoverNo;
        const targetY = isSel ? 0.52 : isHov ? 0.42 : isCommercial ? 0.36 : 0.28;
        mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, 0.16);
        const targetScaleY = isSel ? 1.65 : isHov ? 1.3 : 1;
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
      {/* Top Header */}
      <div className="p-5 sm:p-7 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C69C6D]">
            <Box className="w-4 h-4" />
            <span>Live 3D Township Build Sequence</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
            MARINA 3D Master Plan Explorer
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-1">
            Watch the township build continuously in 3D from land &amp; roads to park &amp;
            buildings. Drag to orbit 360°, scroll to zoom, or click any plot.
          </p>
        </div>

        <button
          type="button"
          onClick={() => resetCameraRef.current?.()}
          title="Reset 3D Camera"
          className="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 cursor-pointer shrink-0"
        >
          <RotateCcw className="w-4 h-4 text-[#C69C6D]" />
          <span>Reset Camera</span>
        </button>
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

        {/* Clear, Buyer-Friendly Legend */}
        <div className="pointer-events-none absolute top-4 left-4 hidden sm:flex flex-col gap-1.5 bg-[#08231A]/85 backdrop-blur-md border border-white/15 rounded-xl p-3.5 text-[11px]">
          <span className="font-bold text-[#C69C6D] uppercase tracking-wider">
            Stage {buildStage} of 4 • {BUILD_STAGES[buildStage - 1]?.label.slice(3)}
          </span>
          <span className="text-stone-200">• Gold Frontage: Commercial Plots (1–10)</span>
          <span className="text-stone-200">• Cream Plots: Residential Plots (11–57)</span>
          <span className="text-stone-200">• Green Zone: Park (Ac. 0.39.5 Cts) &amp; Gazebo</span>
        </div>

        {/* Live Hover HUD Badge */}
        {hoveredPlot && (
          <div className="pointer-events-none absolute top-4 right-4 bg-[#C69C6D] text-[#08231A] font-bold text-xs px-3.5 py-2 rounded-xl shadow-lg">
            Plot #{hoveredPlot} • {(PLOT_EXTENTS[hoveredPlot] ?? 190.55).toFixed(2)} Sq.Yds (
            {hoveredPlot <= 10 ? 'Commercial' : 'Residential'})
          </div>
        )}
      </div>

      {/* Build Stage Progress & Selected Plot Bar */}
      <div className="p-5 sm:p-6 bg-[#0F3D2E] border-t border-white/10 space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {BUILD_STAGES.map((s) => {
            const active = buildStage === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setBuildStage(s.id)}
                className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#C69C6D] text-[#08231A] border-[#C69C6D] shadow-md'
                    : buildStage > s.id
                    ? 'bg-[#1E6B52]/55 text-white border-white/25'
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

        {/* Selected 3D Plot Action Bar */}
        <div className="bg-[#08231A] rounded-2xl p-4 sm:p-5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs">
              <span className="bg-[#C69C6D] text-[#08231A] font-bold px-2.5 py-0.5 rounded-full">
                3D Selected: Plot #{selectedPlot}
              </span>
              <span className="text-stone-300">
                {selectedIsCommercial ? 'Commercial Frontage' : 'Residential Plot'}
              </span>
            </div>
            <div className="font-display text-lg font-bold mt-1">
              {selectedSqYds.toFixed(2)} Sq. Yards (
              {(selectedSqYds * 9).toLocaleString(undefined, { maximumFractionDigits: 0 })} Sq. Ft)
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

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroDefenseScene3DProps {
  staticMode?: boolean;
}

const _dummy = new THREE.Object3D();
const _vec3 = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const raw = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(raw);
  } catch {
    return true;
  }
}

function createShieldShape(scale: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, 1.38 * scale);
  s.lineTo(1.06 * scale, 0.94 * scale);
  s.lineTo(1.06 * scale, 0.06 * scale);
  s.quadraticCurveTo(1.02 * scale, -0.88 * scale, 0, -1.44 * scale);
  s.quadraticCurveTo(-1.02 * scale, -0.88 * scale, -1.06 * scale, 0.06 * scale);
  s.lineTo(-1.06 * scale, 0.94 * scale);
  s.closePath();
  return s;
}

function StaticDefenseIllustration() {
  return (
    <div className="w-full h-full min-h-[380px] sm:min-h-[480px] flex items-center justify-center p-6">
      <svg
        viewBox="0 0 460 440"
        className="w-full max-w-[400px] h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Netium Digital Defense Shield Visualization"
      >
        <defs>
          <radialGradient id="hero-static-glow" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#7C3AED" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#02040A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hero-static-stroke" x1="110" y1="60" x2="350" y2="370" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <circle cx="230" cy="215" r="200" fill="url(#hero-static-glow)" />
        <ellipse cx="230" cy="365" rx="175" ry="26" stroke="#22D3EE" strokeOpacity="0.2" />
        <ellipse cx="230" cy="365" rx="120" ry="16" stroke="#7C3AED" strokeOpacity="0.25" strokeDasharray="4 4" />
        <ellipse cx="230" cy="215" rx="194" ry="76" transform="rotate(-24 230 215)" stroke="#22D3EE" strokeOpacity="0.32" />
        <ellipse cx="230" cy="215" rx="188" ry="72" transform="rotate(26 230 215)" stroke="#7C3AED" strokeOpacity="0.34" />
        <path
          d="M230 62L338 106V204C338 278 291 339 230 368C169 339 122 278 122 204V106L230 62Z"
          fill="#091124"
          stroke="url(#hero-static-stroke)"
          strokeWidth="2.6"
        />
        <path
          d="M230 98L304 128V200C304 254 272 298 230 321C188 298 156 254 156 200V128L230 98Z"
          fill="#0E1933"
          stroke="#22D3EE"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path d="M188 242V172L272 242V172" stroke="#F8FAFC" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="188" cy="172" r="5" fill="#22D3EE" />
        <circle cx="272" cy="172" r="5" fill="#7C3AED" />
        <circle cx="188" cy="242" r="5" fill="#3B82F6" />
        <circle cx="272" cy="242" r="5" fill="#22D3EE" />
      </svg>
    </div>
  );
}

export function HeroDefenseScene3D({ staticMode = false }: HeroDefenseScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const useFallback = staticMode || reducedMotion || webglFailed;

  useEffect(() => {
    if (useFallback) return;
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const isSoftware = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isSoftware,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      canvas.remove();
      return;
    }

    const initW = container.clientWidth || 640;
    const initH = container.clientHeight || 540;
    renderer.setPixelRatio(isSoftware ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#02040A', 0.045);

    const camera = new THREE.PerspectiveCamera(38, initW / initH, 0.1, 60);
    camera.position.set(0, 0.9, 9.6);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmrem.dispose();

    // Lighting rig: Electric Cyan key, Luminous Blue fill, Ultraviolet rim
    const hemiLight = new THREE.HemisphereLight('#38BDF8', '#090D1F', 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#22D3EE', 2.4);
    keyLight.position.set(4.5, 4.5, 5.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#3B82F6', 1.6);
    fillLight.position.set(-4.5, -1.5, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight('#8B5CF6', 4.0, 18);
    rimLight.position.set(-2.5, 2.8, -3.2);
    scene.add(rimLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // Ground Spatial Digital Grid for Depth & Perspective
    const gridHelper = new THREE.GridHelper(18, 28, '#22D3EE', '#1E3A8A');
    gridHelper.position.y = -2.35;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.22;
    scene.add(gridHelper);
    geometries.push(gridHelper.geometry);
    if (Array.isArray(gridHelper.material)) {
      materials.push(...gridHelper.material);
    } else {
      materials.push(gridHelper.material);
    }

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Multi-Part Composite Holographic Cybersecurity Shield (7 distinct parts)
    const shieldGroup = new THREE.Group();
    rootGroup.add(shieldGroup);

    const outerShape = createShieldShape(1.06);
    const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 2,
    });
    outerGeo.center();
    geometries.push(outerGeo);

    const outerMat = new THREE.MeshPhysicalMaterial({
      color: '#08152E',
      emissive: '#06B6D4',
      emissiveIntensity: 0.14,
      metalness: 0.82,
      roughness: 0.22,
      clearcoat: 0.92,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.92,
    });
    materials.push(outerMat);
    shieldGroup.add(new THREE.Mesh(outerGeo, outerMat));

    const outerEdgeGeo = new THREE.EdgesGeometry(outerGeo, 18);
    geometries.push(outerEdgeGeo);
    const outerEdgeMat = new THREE.LineBasicMaterial({
      color: '#22D3EE',
      transparent: true,
      opacity: 0.88,
    });
    materials.push(outerEdgeMat);
    shieldGroup.add(new THREE.LineSegments(outerEdgeGeo, outerEdgeMat));

    const midShape = createShieldShape(0.78);
    const midGeo = new THREE.ExtrudeGeometry(midShape, {
      depth: 0.25,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    midGeo.center();
    geometries.push(midGeo);

    const midMat = new THREE.MeshStandardMaterial({
      color: '#10244D',
      emissive: '#3B82F6',
      emissiveIntensity: 0.22,
      metalness: 0.88,
      roughness: 0.18,
    });
    materials.push(midMat);
    const midMesh = new THREE.Mesh(midGeo, midMat);
    midMesh.position.z = 0.04;
    shieldGroup.add(midMesh);

    const innerShape = createShieldShape(0.46);
    const innerGeo = new THREE.ExtrudeGeometry(innerShape, {
      depth: 0.3,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    innerGeo.center();
    geometries.push(innerGeo);

    const innerMat = new THREE.MeshStandardMaterial({
      color: '#1E1B4B',
      emissive: '#7C3AED',
      emissiveIntensity: 0.32,
      metalness: 0.55,
      roughness: 0.45,
    });
    materials.push(innerMat);
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    innerMesh.position.z = 0.09;
    shieldGroup.add(innerMesh);

    // Central Cryptographic Core + Gyro Ring
    const coreGeo = new THREE.OctahedronGeometry(0.28, 0);
    geometries.push(coreGeo);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#E0F2FE',
      emissive: '#22D3EE',
      emissiveIntensity: 1.0,
      metalness: 0.25,
      roughness: 0.12,
    });
    materials.push(coreMat);
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.z = 0.28;
    shieldGroup.add(coreMesh);

    const gyroGeo = new THREE.TorusGeometry(0.42, 0.015, 10, 48);
    geometries.push(gyroGeo);
    const gyroMat = new THREE.MeshStandardMaterial({
      color: '#22D3EE',
      emissive: '#22D3EE',
      emissiveIntensity: 0.75,
      metalness: 0.7,
      roughness: 0.25,
    });
    materials.push(gyroMat);
    const gyroMesh = new THREE.Mesh(gyroGeo, gyroMat);
    gyroMesh.position.z = 0.28;
    shieldGroup.add(gyroMesh);

    // 2. Network Wireframe Lattice & Animated Network Nodes
    const networkGroup = new THREE.Group();
    rootGroup.add(networkGroup);

    const icoGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const icoEdgesGeo = new THREE.EdgesGeometry(icoGeo);
    geometries.push(icoGeo, icoEdgesGeo);
    const icoEdgesMat = new THREE.LineBasicMaterial({
      color: '#3B82F6',
      transparent: true,
      opacity: 0.28,
    });
    materials.push(icoEdgesMat);
    networkGroup.add(new THREE.LineSegments(icoEdgesGeo, icoEdgesMat));

    const posAttr = icoGeo.getAttribute('position');
    const uniqueVertsMap = new Map<string, THREE.Vector3>();
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const key = `${vx.toFixed(2)}_${vy.toFixed(2)}_${vz.toFixed(2)}`;
      if (!uniqueVertsMap.has(key)) {
        uniqueVertsMap.set(key, new THREE.Vector3(vx, vy, vz));
      }
    }
    const uniqueVerts = Array.from(uniqueVertsMap.values());

    const nodeGeo = new THREE.SphereGeometry(0.055, 12, 12);
    geometries.push(nodeGeo);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: '#22D3EE',
      emissive: '#22D3EE',
      emissiveIntensity: 0.9,
      metalness: 0.2,
      roughness: 0.2,
    });
    materials.push(nodeMat);
    const nodesInstanced = new THREE.InstancedMesh(nodeGeo, nodeMat, uniqueVerts.length);
    uniqueVerts.forEach((v, idx) => {
      _dummy.position.copy(v);
      _dummy.scale.setScalar(idx % 3 === 0 ? 1.3 : 0.85);
      _dummy.updateMatrix();
      nodesInstanced.setMatrixAt(idx, _dummy.matrix);
    });
    nodesInstanced.instanceMatrix.needsUpdate = true;
    nodesInstanced.computeBoundingSphere();
    networkGroup.add(nodesInstanced);

    // 3. Holographic Interface Orbital Rings & Glowing Data Stream Tubes
    const orbitalSpecs = [
      { radius: 2.48, tube: 0.016, color: '#22D3EE', rx: 1.15, ry: 0.42 },
      { radius: 2.78, tube: 0.013, color: '#8B5CF6', rx: -0.95, ry: 0.65 },
      { radius: 1.76, tube: 0.014, color: '#3B82F6', rx: 0.58, ry: -0.82 },
    ];
    const orbitalRings: THREE.Mesh[] = [];
    orbitalSpecs.forEach((spec) => {
      const rGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 10, 96);
      geometries.push(rGeo);
      const rMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        emissive: spec.color,
        emissiveIntensity: 0.55,
        metalness: 0.6,
        roughness: 0.25,
        transparent: true,
        opacity: 0.55,
      });
      materials.push(rMat);
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.set(spec.rx, spec.ry, 0);
      rootGroup.add(ring);
      orbitalRings.push(ring);
    });

    // Data stream arcs + animated data packets
    const streamCurves: THREE.CatmullRomCurve3[] = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.6, -0.8, -0.8),
        new THREE.Vector3(-1.3, 1.4, 1.2),
        new THREE.Vector3(1.4, 1.2, 1.0),
        new THREE.Vector3(2.6, -0.6, -0.9),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.3, 1.1, -0.7),
        new THREE.Vector3(-0.9, -1.3, 1.3),
        new THREE.Vector3(1.2, -1.1, 1.1),
        new THREE.Vector3(2.4, 0.9, -0.8),
      ]),
    ];

    streamCurves.forEach((curve, idx) => {
      const tGeo = new THREE.TubeGeometry(curve, 48, 0.012, 6, false);
      geometries.push(tGeo);
      const tMat = new THREE.MeshBasicMaterial({
        color: idx === 0 ? '#22D3EE' : '#8B5CF6',
        transparent: true,
        opacity: 0.35,
      });
      materials.push(tMat);
      rootGroup.add(new THREE.Mesh(tGeo, tMat));
    });

    const packetCount = 16;
    const packetGeo = new THREE.SphereGeometry(0.045, 10, 10);
    geometries.push(packetGeo);
    const packetMat = new THREE.MeshStandardMaterial({
      color: '#F8FAFC',
      emissive: '#22D3EE',
      emissiveIntensity: 1.0,
    });
    materials.push(packetMat);
    const packetsInstanced = new THREE.InstancedMesh(packetGeo, packetMat, packetCount);
    packetsInstanced.frustumCulled = false;
    rootGroup.add(packetsInstanced);

    // 4. Floating Particle Field (InstancedMesh)
    const particleCount = isSoftware ? 36 : 72;
    const particleGeo = new THREE.OctahedronGeometry(0.028, 0);
    geometries.push(particleGeo);
    const particleMat = new THREE.MeshStandardMaterial({
      color: '#A5F3FC',
      emissive: '#22D3EE',
      emissiveIntensity: 0.85,
      metalness: 0.25,
      roughness: 0.2,
    });
    materials.push(particleMat);
    const particlesMesh = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    particlesMesh.frustumCulled = false;
    scene.add(particlesMesh);

    const particleMeta = Array.from({ length: particleCount }, (_, i) => ({
      radius: 2.1 + (i % 7) * 0.25,
      speed: 0.2 + (i % 5) * 0.08,
      phase: (i / particleCount) * Math.PI * 2,
      tilt: ((i % 9) - 4) * 0.2,
      ySpread: ((i % 11) - 5) * 0.16,
    }));

    // Subtle pointer interaction
    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const handlePointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };
    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    const handleResize = () => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let contextLost = false;
    const onContextLost = (ev: Event) => {
      ev.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const rawGl = isSoftware ? renderer.getContext() : null;
    const isWebGL2 =
      rawGl && typeof WebGL2RenderingContext !== 'undefined' && rawGl instanceof WebGL2RenderingContext;

    let rafId = 0;
    let timerId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      if (!isSoftware || !isWebGL2 || !rawGl) {
        rafId = requestAnimationFrame(cb);
        return;
      }
      const gl2 = rawGl as WebGL2RenderingContext;
      const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        rafId = requestAnimationFrame(cb);
        return;
      }
      const started = performance.now();
      const poll = () => {
        if (disposed) {
          gl2.deleteSync(sync);
          return;
        }
        const status = gl2.clientWaitSync(sync, 0, 0);
        if (
          status === gl2.ALREADY_SIGNALED ||
          status === gl2.CONDITION_SATISFIED ||
          performance.now() - started > 80
        ) {
          gl2.deleteSync(sync);
          rafId = requestAnimationFrame(cb);
        } else {
          timerId = window.setTimeout(poll, 4);
        }
      };
      timerId = window.setTimeout(poll, 4);
    };

    const startTime = performance.now();
    let lastTime = startTime;

    const tick = () => {
      if (disposed) return;
      if (contextLost) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      // Cinematic entrance camera glide into hero composition
      const targetCamZ = 7.15;
      const targetCamY = 0.16;
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 3.2, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.2, dt);
      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerX * 0.25, 3.5, dt);
      camera.lookAt(0, -0.05, 0);

      // Damped mouse-responsive rotation
      rootGroup.rotation.y = THREE.MathUtils.damp(rootGroup.rotation.y, pointerX * 0.36, 4.2, dt);
      rootGroup.rotation.x = THREE.MathUtils.damp(rootGroup.rotation.x, pointerY * 0.22, 4.2, dt);

      shieldGroup.position.y = Math.sin(elapsed * 1.45) * 0.08;
      shieldGroup.rotation.y = Math.sin(elapsed * 0.55) * 0.18;
      coreMesh.rotation.y += dt * 1.3;
      coreMesh.rotation.x += dt * 0.7;
      gyroMesh.rotation.x += dt * 0.9;
      gyroMesh.rotation.y -= dt * 0.5;

      networkGroup.rotation.y += dt * 0.15;
      networkGroup.rotation.x = Math.sin(elapsed * 0.28) * 0.1;

      orbitalRings[0].rotation.z += dt * 0.32;
      orbitalRings[1].rotation.z -= dt * 0.24;
      orbitalRings[2].rotation.y += dt * 0.28;

      // Animated data packets along tube curves (zero allocations)
      for (let i = 0; i < packetCount; i++) {
        const curve = streamCurves[i % streamCurves.length];
        const t = (elapsed * 0.36 + (i / packetCount)) % 1;
        curve.getPointAt(t, _vec3);
        _dummy.position.copy(_vec3);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.setScalar(0.85 + Math.sin(t * Math.PI) * 0.45);
        _dummy.updateMatrix();
        packetsInstanced.setMatrixAt(i, _dummy.matrix);
      }
      packetsInstanced.instanceMatrix.needsUpdate = true;

      // Orbiting particles
      for (let i = 0; i < particleCount; i++) {
        const p = particleMeta[i];
        const angle = p.phase + elapsed * p.speed;
        _dummy.position.set(
          Math.cos(angle) * p.radius,
          Math.sin(angle * 2 + p.tilt) * 0.46 + p.ySpread,
          Math.sin(angle) * p.radius
        );
        _dummy.rotation.set(elapsed + i, elapsed * 0.7, 0);
        _dummy.scale.setScalar(0.8 + 0.3 * Math.sin(elapsed * 2 + i));
        _dummy.updateMatrix();
        particlesMesh.setMatrixAt(i, _dummy.matrix);
      }
      particlesMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      afterDraw(tick);
    };

    if (!isSoftware) {
      renderer.compile(scene, camera);
    }
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTexture.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [useFallback]);

  if (useFallback) {
    return <StaticDefenseIllustration />;
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[380px] sm:min-h-[480px] lg:min-h-[560px] cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D holographic shield and digital network"
    />
  );
}

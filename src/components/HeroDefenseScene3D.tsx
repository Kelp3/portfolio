import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroDefenseScene3DProps {
  staticMode?: boolean;
}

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
  s.moveTo(0, 1.35 * scale);
  s.lineTo(1.05 * scale, 0.92 * scale);
  s.lineTo(1.05 * scale, 0.05 * scale);
  s.quadraticCurveTo(1.02 * scale, -0.88 * scale, 0, -1.42 * scale);
  s.quadraticCurveTo(-1.02 * scale, -0.88 * scale, -1.05 * scale, 0.05 * scale);
  s.lineTo(-1.05 * scale, 0.92 * scale);
  s.closePath();
  return s;
}

function StaticDefenseIllustration() {
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <svg
        viewBox="0 0 420 420"
        className="w-full max-w-[380px] h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Digital Defense Shield and Network Topology"
      >
        <defs>
          <radialGradient id="static-shield-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="static-shield-edge" x1="110" y1="60" x2="310" y2="350" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <circle cx="210" cy="210" r="190" fill="url(#static-shield-glow)" />
        <circle cx="210" cy="210" r="168" stroke="#22D3EE" strokeOpacity="0.22" strokeDasharray="4 6" />
        <ellipse
          cx="210"
          cy="210"
          rx="184"
          ry="72"
          transform="rotate(-24 210 210)"
          stroke="#3B82F6"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="178"
          ry="68"
          transform="rotate(28 210 210)"
          stroke="#7C3AED"
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
        <path
          d="M210 64L312 106V198C312 269 268 326 210 354C152 326 108 269 108 198V106L210 64Z"
          fill="#091124"
          fillOpacity="0.92"
          stroke="url(#static-shield-edge)"
          strokeWidth="2.5"
        />
        <path
          d="M210 100L280 129V194C280 245 250 286 210 307C170 286 140 245 140 194V129L210 100Z"
          fill="#0E1933"
          stroke="#22D3EE"
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />
        <path d="M168 232V162L252 232V162" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="168" cy="162" r="5" fill="#22D3EE" />
        <circle cx="252" cy="162" r="5" fill="#3B82F6" />
        <circle cx="168" cy="232" r="5" fill="#3B82F6" />
        <circle cx="252" cy="232" r="5" fill="#7C3AED" />
        <circle cx="210" cy="197" r="4" fill="#F8FAFC" />
        <circle cx="62" cy="138" r="4" fill="#22D3EE" />
        <circle cx="358" cy="144" r="4" fill="#3B82F6" />
        <circle cx="348" cy="288" r="4" fill="#7C3AED" />
        <circle cx="78" cy="284" r="4" fill="#22D3EE" />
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

    renderer.setPixelRatio(isSoftware ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 560, container.clientHeight || 520, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 560) / (container.clientHeight || 520),
      0.1,
      60
    );
    camera.position.set(0, 0.15, 7.2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmrem.dispose();

    // Lighting rig matching Midnight Navy + Electric Cyan + Luminous Blue + Subtle Purple
    const keyLight = new THREE.DirectionalLight('#22D3EE', 2.4);
    keyLight.position.set(4.5, 4.0, 5.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#3B82F6', 1.5);
    fillLight.position.set(-4.5, -2.0, 3.0);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight('#7C3AED', 3.4, 16);
    rimLight.position.set(-2.5, 2.8, -3.5);
    scene.add(rimLight);

    // Disposables registry
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Composite Holographic Shield Core
    const shieldGroup = new THREE.Group();
    rootGroup.add(shieldGroup);

    const outerShieldShape = createShieldShape(1.0);
    const outerShieldGeo = new THREE.ExtrudeGeometry(outerShieldShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.045,
      bevelSegments: 2,
    });
    outerShieldGeo.center();
    geometries.push(outerShieldGeo);

    const outerShieldMat = new THREE.MeshPhysicalMaterial({
      color: '#0A1A36',
      emissive: '#06B6D4',
      emissiveIntensity: 0.14,
      metalness: 0.72,
      roughness: 0.24,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.88,
    });
    materials.push(outerShieldMat);

    const outerShieldMesh = new THREE.Mesh(outerShieldGeo, outerShieldMat);
    shieldGroup.add(outerShieldMesh);

    // Outer holographic wireframe edge
    const shieldEdgesGeo = new THREE.EdgesGeometry(outerShieldGeo, 18);
    geometries.push(shieldEdgesGeo);
    const shieldEdgesMat = new THREE.LineBasicMaterial({
      color: '#22D3EE',
      transparent: true,
      opacity: 0.78,
    });
    materials.push(shieldEdgesMat);
    shieldGroup.add(new THREE.LineSegments(shieldEdgesGeo, shieldEdgesMat));

    // Inner recessed metallic shield plate
    const innerShieldShape = createShieldShape(0.68);
    const innerShieldGeo = new THREE.ExtrudeGeometry(innerShieldShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    innerShieldGeo.center();
    geometries.push(innerShieldGeo);

    const innerShieldMat = new THREE.MeshStandardMaterial({
      color: '#122854',
      emissive: '#3B82F6',
      emissiveIntensity: 0.24,
      metalness: 0.85,
      roughness: 0.2,
    });
    materials.push(innerShieldMat);
    const innerShieldMesh = new THREE.Mesh(innerShieldGeo, innerShieldMat);
    innerShieldMesh.position.z = 0.04;
    shieldGroup.add(innerShieldMesh);

    // Central crystalline security node
    const coreGeo = new THREE.OctahedronGeometry(0.28, 0);
    geometries.push(coreGeo);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#E0F2FE',
      emissive: '#22D3EE',
      emissiveIntensity: 0.9,
      metalness: 0.35,
      roughness: 0.12,
    });
    materials.push(coreMat);
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.z = 0.22;
    shieldGroup.add(coreMesh);

    // 2. Network Wireframe Globe & Connected Nodes
    const networkGroup = new THREE.Group();
    rootGroup.add(networkGroup);

    const globeRadius = 2.05;
    const icoGeo = new THREE.IcosahedronGeometry(globeRadius, 1);
    geometries.push(icoGeo);
    const icoEdgesGeo = new THREE.EdgesGeometry(icoGeo);
    geometries.push(icoEdgesGeo);

    const icoEdgesMat = new THREE.LineBasicMaterial({
      color: '#3B82F6',
      transparent: true,
      opacity: 0.28,
    });
    materials.push(icoEdgesMat);
    networkGroup.add(new THREE.LineSegments(icoEdgesGeo, icoEdgesMat));

    // Deduplicate vertices of IcosahedronGeometry for clean instanced network nodes
    const posAttr = icoGeo.getAttribute('position');
    const vertexMap = new Map<string, THREE.Vector3>();
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const key = `${vx.toFixed(2)}_${vy.toFixed(2)}_${vz.toFixed(2)}`;
      if (!vertexMap.has(key)) {
        vertexMap.set(key, new THREE.Vector3(vx, vy, vz));
      }
    }
    const uniqueVerts = Array.from(vertexMap.values());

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
    const scratchDummy = new THREE.Object3D();
    uniqueVerts.forEach((v, idx) => {
      scratchDummy.position.copy(v);
      scratchDummy.scale.setScalar(idx % 3 === 0 ? 1.25 : 0.9);
      scratchDummy.updateMatrix();
      nodesInstanced.setMatrixAt(idx, scratchDummy.matrix);
    });
    nodesInstanced.instanceMatrix.needsUpdate = true;
    networkGroup.add(nodesInstanced);

    // 3. Orbital Defense Rings
    const ringConfigs = [
      { radius: 2.35, tube: 0.015, color: '#22D3EE', opacity: 0.55, rx: 1.15, ry: 0.4 },
      { radius: 2.65, tube: 0.012, color: '#7C3AED', opacity: 0.42, rx: -0.95, ry: 0.7 },
      { radius: 1.72, tube: 0.014, color: '#3B82F6', opacity: 0.5, rx: 0.55, ry: -0.8 },
    ];
    const orbitalRings: THREE.Mesh[] = [];
    ringConfigs.forEach((cfg) => {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 10, 96);
      geometries.push(rGeo);
      const rMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.5,
        metalness: 0.6,
        roughness: 0.3,
        transparent: true,
        opacity: cfg.opacity,
      });
      materials.push(rMat);
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.set(cfg.rx, cfg.ry, 0);
      rootGroup.add(ring);
      orbitalRings.push(ring);
    });

    // 4. Instanced Encrypted Data Particles Orbiting Field
    const particleCount = isSoftware ? 32 : 68;
    const particleGeo = new THREE.OctahedronGeometry(0.032, 0);
    geometries.push(particleGeo);
    const particleMat = new THREE.MeshStandardMaterial({
      color: '#7DD3FC',
      emissive: '#22D3EE',
      emissiveIntensity: 0.85,
      metalness: 0.3,
      roughness: 0.25,
    });
    materials.push(particleMat);
    const particlesMesh = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    scene.add(particlesMesh);

    const particleMeta = Array.from({ length: particleCount }, (_, i) => ({
      radius: 2.0 + (i % 7) * 0.22,
      speed: 0.24 + (i % 5) * 0.09,
      phase: (i / particleCount) * Math.PI * 2,
      tilt: ((i % 9) - 4) * 0.22,
      ySpread: ((i % 11) - 5) * 0.14,
    }));

    // Pointer interaction (smooth damped tilt)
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

    // Resize handling
    const handleResize = () => {
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // WebGL context loss safety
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

    // Software WebGL GPU pacing helper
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

      // Damped mouse reaction
      const targetRotY = pointerX * 0.35;
      const targetRotX = pointerY * 0.22;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * Math.min(1, dt * 4.5);
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * Math.min(1, dt * 4.5);

      // Smooth shield hover & core spin
      shieldGroup.position.y = Math.sin(elapsed * 1.4) * 0.08;
      shieldGroup.rotation.y = Math.sin(elapsed * 0.55) * 0.18;
      coreMesh.rotation.y += dt * 1.25;
      coreMesh.rotation.x += dt * 0.6;

      // Network globe & rings rotation
      networkGroup.rotation.y += dt * 0.16;
      networkGroup.rotation.x = Math.sin(elapsed * 0.3) * 0.12;
      orbitalRings[0].rotation.z += dt * 0.32;
      orbitalRings[1].rotation.z -= dt * 0.24;
      orbitalRings[2].rotation.y += dt * 0.28;

      // Encrypted data particles (zero allocations)
      for (let i = 0; i < particleCount; i++) {
        const p = particleMeta[i];
        const angle = p.phase + elapsed * p.speed;
        const px = Math.cos(angle) * p.radius;
        const pz = Math.sin(angle) * p.radius;
        const py = Math.sin(angle * 2 + p.tilt) * 0.45 + p.ySpread;
        scratchDummy.position.set(px, py, pz);
        scratchDummy.rotation.set(elapsed + i, elapsed * 0.7, 0);
        scratchDummy.scale.setScalar(0.85 + 0.3 * Math.sin(elapsed * 2 + i));
        scratchDummy.updateMatrix();
        particlesMesh.setMatrixAt(i, scratchDummy.matrix);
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
      className="w-full h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[540px] cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D holographic shield and connected cybersecurity network"
    />
  );
}

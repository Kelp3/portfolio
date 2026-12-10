import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CyberWorldStage } from '../data/netiumData';

interface CybersecurityWorld3DProps {
  activePart: CyberWorldStage['focusPart'];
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
  s.moveTo(0, 1.0 * scale);
  s.lineTo(0.78 * scale, 0.68 * scale);
  s.lineTo(0.78 * scale, 0.05 * scale);
  s.quadraticCurveTo(0.74 * scale, -0.64 * scale, 0, -1.04 * scale);
  s.quadraticCurveTo(-0.74 * scale, -0.64 * scale, -0.78 * scale, 0.05 * scale);
  s.lineTo(-0.78 * scale, 0.68 * scale);
  s.closePath();
  return s;
}

function StaticCyberWorldIllustration({ activePart }: { activePart: CyberWorldStage['focusPart'] }) {
  return (
    <div className="w-full h-full min-h-[360px] flex items-center justify-center p-6">
      <svg
        viewBox="0 0 460 360"
        className="w-full max-w-[420px] h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Conceptual Digital Network Security Ecosystem"
      >
        {/* Outer Threat Prevention Ring */}
        <circle
          cx="230"
          cy="180"
          r="156"
          stroke={activePart === 'threat' ? '#22D3EE' : '#7C3AED'}
          strokeOpacity={activePart === 'threat' ? 0.95 : 0.35}
          strokeWidth={activePart === 'threat' ? 2.5 : 1.4}
          strokeDasharray="6 6"
        />
        {/* Protection Layer Ring */}
        <circle
          cx="230"
          cy="180"
          r="112"
          stroke={activePart === 'encryption' ? '#22D3EE' : '#3B82F6'}
          strokeOpacity={activePart === 'encryption' ? 0.9 : 0.38}
          strokeWidth="1.6"
        />
        {/* Network Connections */}
        <line x1="92" y1="112" x2="230" y2="180" stroke="#22D3EE" strokeOpacity={activePart === 'encryption' ? 0.9 : 0.4} strokeDasharray="3 4" />
        <line x1="92" y1="248" x2="230" y2="180" stroke="#22D3EE" strokeOpacity={activePart === 'encryption' ? 0.9 : 0.4} strokeDasharray="3 4" />
        <line x1="368" y1="180" x2="230" y2="180" stroke="#3B82F6" strokeOpacity={activePart === 'cloud' ? 0.95 : 0.45} strokeDasharray="3 4" />

        {/* Endpoints */}
        <rect
          x="58"
          y="92"
          width="54"
          height="38"
          rx="6"
          fill="#091124"
          stroke={activePart === 'endpoints' ? '#22D3EE' : '#60A5FA'}
          strokeWidth={activePart === 'endpoints' ? 2.4 : 1.5}
        />
        <text x="85" y="115" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="monospace">LAPTOP</text>

        <rect
          x="68"
          y="228"
          width="34"
          height="46"
          rx="6"
          fill="#091124"
          stroke={activePart === 'endpoints' ? '#22D3EE' : '#60A5FA'}
          strokeWidth={activePart === 'endpoints' ? 2.4 : 1.5}
        />
        <text x="85" y="255" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="monospace">MDM</text>

        {/* Cloud Cluster */}
        <circle
          cx="368"
          cy="180"
          r="34"
          fill="#091124"
          stroke={activePart === 'cloud' ? '#22D3EE' : '#8B5CF6'}
          strokeWidth={activePart === 'cloud' ? 2.6 : 1.6}
        />
        <text x="368" y="184" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="monospace">CLOUD</text>

        {/* Central Shield */}
        <path
          d="M230 132L272 150V188C272 216 254 238 230 249C206 238 188 216 188 188V150L230 132Z"
          fill="#0E1933"
          stroke={activePart === 'shield' ? '#22D3EE' : '#3B82F6'}
          strokeWidth={activePart === 'shield' ? 2.8 : 1.8}
        />
      </svg>
    </div>
  );
}

export function CybersecurityWorld3D({
  activePart,
  staticMode = false,
}: CybersecurityWorld3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activePartRef = useRef<CyberWorldStage['focusPart']>(activePart);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    activePartRef.current = activePart;
  }, [activePart]);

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

    const initW = container.clientWidth || 620;
    const initH = container.clientHeight || 480;
    renderer.setPixelRatio(isSoftware ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, initW / initH, 0.1, 60);
    camera.position.set(0, 2.2, 7.6);
    camera.lookAt(0, 0, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight('#38BDF8', '#090D1F', 0.65);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#22D3EE', 2.2);
    keyLight.position.set(5, 6, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#8B5CF6', 3.4, 16);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. Central 3D Digital Security Shield
    const shieldGroup = new THREE.Group();
    worldGroup.add(shieldGroup);

    const shieldGeo = new THREE.ExtrudeGeometry(createShieldShape(0.95), {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.035,
      bevelSegments: 2,
    });
    shieldGeo.center();
    geometries.push(shieldGeo);

    const shieldMat = new THREE.MeshPhysicalMaterial({
      color: '#0A1A38',
      emissive: '#06B6D4',
      emissiveIntensity: 0.3,
      metalness: 0.8,
      roughness: 0.22,
      clearcoat: 0.9,
    });
    materials.push(shieldMat);
    shieldGroup.add(new THREE.Mesh(shieldGeo, shieldMat));

    const shieldEdgeGeo = new THREE.EdgesGeometry(shieldGeo, 18);
    geometries.push(shieldEdgeGeo);
    const shieldEdgeMat = new THREE.LineBasicMaterial({ color: '#22D3EE', transparent: true, opacity: 0.9 });
    materials.push(shieldEdgeMat);
    shieldGroup.add(new THREE.LineSegments(shieldEdgeGeo, shieldEdgeMat));

    // 2. Connected Computers & Mobile Devices (Left/Front Perimeter)
    const endpointGroup = new THREE.Group();
    worldGroup.add(endpointGroup);

    const laptopBaseGeo = new THREE.BoxGeometry(0.68, 0.05, 0.46);
    const laptopScreenGeo = new THREE.BoxGeometry(0.68, 0.44, 0.04);
    const phoneBodyGeo = new THREE.BoxGeometry(0.24, 0.44, 0.04);
    geometries.push(laptopBaseGeo, laptopScreenGeo, phoneBodyGeo);

    const endpointBodyMat = new THREE.MeshStandardMaterial({
      color: '#0E1C38',
      emissive: '#3B82F6',
      emissiveIntensity: 0.28,
      metalness: 0.82,
      roughness: 0.25,
    });
    const screenGlowMat = new THREE.MeshStandardMaterial({
      color: '#22D3EE',
      emissive: '#22D3EE',
      emissiveIntensity: 0.65,
      metalness: 0.2,
      roughness: 0.2,
    });
    materials.push(endpointBodyMat, screenGlowMat);

    // Workstation Laptop 1
    const laptop1 = new THREE.Group();
    laptop1.position.set(-2.3, 0.3, 1.0);
    laptop1.rotation.y = 0.55;
    laptop1.add(new THREE.Mesh(laptopBaseGeo, endpointBodyMat));
    const l1Screen = new THREE.Mesh(laptopScreenGeo, screenGlowMat);
    l1Screen.position.set(0, 0.22, -0.22);
    l1Screen.rotation.x = -0.18;
    laptop1.add(l1Screen);
    endpointGroup.add(laptop1);

    // Workstation Laptop 2
    const laptop2 = new THREE.Group();
    laptop2.position.set(-2.0, -0.45, -1.25);
    laptop2.rotation.y = 0.95;
    laptop2.add(new THREE.Mesh(laptopBaseGeo, endpointBodyMat));
    const l2Screen = new THREE.Mesh(laptopScreenGeo, screenGlowMat);
    l2Screen.position.set(0, 0.22, -0.22);
    l2Screen.rotation.x = -0.18;
    laptop2.add(l2Screen);
    endpointGroup.add(laptop2);

    // Mobile MDM Device
    const mobileNode = new THREE.Group();
    mobileNode.position.set(-1.35, 0.95, 1.75);
    mobileNode.rotation.y = 0.35;
    mobileNode.add(new THREE.Mesh(phoneBodyGeo, screenGlowMat));
    endpointGroup.add(mobileNode);

    // 3. Cloud Infrastructure Cluster (Right Side)
    const cloudCluster = new THREE.Group();
    cloudCluster.position.set(2.35, 0.25, -0.2);
    worldGroup.add(cloudCluster);

    const cloudDiscGeo = new THREE.CylinderGeometry(0.95, 1.05, 0.14, 8);
    const bladeGeo = new THREE.BoxGeometry(0.3, 0.52, 0.22);
    geometries.push(cloudDiscGeo, bladeGeo);

    const cloudClusterMat = new THREE.MeshStandardMaterial({
      color: '#121E45',
      emissive: '#8B5CF6',
      emissiveIntensity: 0.35,
      metalness: 0.78,
      roughness: 0.24,
    });
    materials.push(cloudClusterMat);
    const cloudBase = new THREE.Mesh(cloudDiscGeo, cloudClusterMat);
    cloudBase.position.y = -0.42;
    cloudCluster.add(cloudBase);

    for (let i = 0; i < 3; i++) {
      const blade = new THREE.Mesh(bladeGeo, cloudClusterMat);
      blade.position.set((i - 1) * 0.42, 0, (i === 1 ? 0.2 : -0.15));
      cloudCluster.add(blade);
    }

    // 4. Network Connections & Data Encryption Visuals
    const networkPaths = [
      { from: new THREE.Vector3(-2.3, 0.3, 1.0), to: new THREE.Vector3(0, 0, 0) },
      { from: new THREE.Vector3(-2.0, -0.45, -1.25), to: new THREE.Vector3(0, 0, 0) },
      { from: new THREE.Vector3(-1.35, 0.95, 1.75), to: new THREE.Vector3(0, 0, 0) },
      { from: new THREE.Vector3(0, 0, 0), to: new THREE.Vector3(2.35, 0.25, -0.2) },
    ];
    const lineCoords: number[] = [];
    networkPaths.forEach((seg) => {
      lineCoords.push(seg.from.x, seg.from.y, seg.from.z, seg.to.x, seg.to.y, seg.to.z);
    });
    const netLinesGeo = new THREE.BufferGeometry();
    netLinesGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    geometries.push(netLinesGeo);
    const netLinesMat = new THREE.LineBasicMaterial({
      color: '#22D3EE',
      transparent: true,
      opacity: 0.55,
    });
    materials.push(netLinesMat);
    worldGroup.add(new THREE.LineSegments(netLinesGeo, netLinesMat));

    // Encrypted data capsules travelling along paths
    const capsuleCount = 12;
    const capsuleGeo = new THREE.OctahedronGeometry(0.065, 0);
    geometries.push(capsuleGeo);
    const capsuleMat = new THREE.MeshStandardMaterial({
      color: '#E0F2FE',
      emissive: '#22D3EE',
      emissiveIntensity: 1.0,
    });
    materials.push(capsuleMat);
    const capsulesInstanced = new THREE.InstancedMesh(capsuleGeo, capsuleMat, capsuleCount);
    capsulesInstanced.frustumCulled = false;
    worldGroup.add(capsulesInstanced);

    // 5. Security Protection Layers & Threat Prevention Rings
    const innerLayerGeo = new THREE.TorusGeometry(1.55, 0.018, 10, 72);
    const outerThreatGeo = new THREE.TorusGeometry(2.95, 0.022, 10, 96);
    geometries.push(innerLayerGeo, outerThreatGeo);

    const innerLayerMat = new THREE.MeshStandardMaterial({
      color: '#3B82F6',
      emissive: '#3B82F6',
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.6,
    });
    const outerThreatMat = new THREE.MeshStandardMaterial({
      color: '#8B5CF6',
      emissive: '#8B5CF6',
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.55,
    });
    materials.push(innerLayerMat, outerThreatMat);

    const innerLayerRing = new THREE.Mesh(innerLayerGeo, innerLayerMat);
    innerLayerRing.rotation.x = Math.PI / 2;
    worldGroup.add(innerLayerRing);

    const outerThreatRing = new THREE.Mesh(outerThreatGeo, outerThreatMat);
    outerThreatRing.rotation.set(Math.PI / 2.25, 0.12, 0);
    worldGroup.add(outerThreatRing);

    // Pointer interaction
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
      const w = container.clientWidth || 620;
      const h = container.clientHeight || 480;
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
      const part = activePartRef.current;

      // Highlight subsystems & glide camera angle to focus active conceptual stage
      shieldMat.emissiveIntensity = THREE.MathUtils.damp(shieldMat.emissiveIntensity, part === 'shield' ? 0.88 : 0.24, 5, dt);
      screenGlowMat.emissiveIntensity = THREE.MathUtils.damp(screenGlowMat.emissiveIntensity, part === 'endpoints' ? 1.35 : 0.45, 5, dt);
      cloudClusterMat.emissiveIntensity = THREE.MathUtils.damp(cloudClusterMat.emissiveIntensity, part === 'cloud' ? 1.05 : 0.28, 5, dt);
      innerLayerMat.emissiveIntensity = THREE.MathUtils.damp(innerLayerMat.emissiveIntensity, part === 'encryption' ? 1.15 : 0.35, 5, dt);
      outerThreatMat.emissiveIntensity = THREE.MathUtils.damp(outerThreatMat.emissiveIntensity, part === 'threat' ? 1.25 : 0.35, 5, dt);

      let targetCamX = 0;
      if (part === 'endpoints') targetCamX = -1.3;
      else if (part === 'cloud') targetCamX = 1.4;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX + pointerX * 0.4, 3.2, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, 2.15 + pointerY * 0.25, 3.2, dt);
      camera.lookAt(targetCamX * 0.35, 0.05, 0);

      worldGroup.rotation.y = Math.sin(elapsed * 0.25) * 0.14 + pointerX * 0.16;
      shieldGroup.position.y = Math.sin(elapsed * 1.4) * 0.08;
      innerLayerRing.rotation.z += dt * 0.32;
      outerThreatRing.rotation.z -= dt * 0.22;

      const capsuleSpeed = part === 'encryption' ? 0.72 : 0.38;
      for (let i = 0; i < capsuleCount; i++) {
        const seg = networkPaths[i % networkPaths.length];
        const t = (elapsed * capsuleSpeed + i / capsuleCount) % 1;
        _vec3.lerpVectors(seg.from, seg.to, t);
        _dummy.position.copy(_vec3);
        _dummy.rotation.set(elapsed + i, elapsed * 0.8, 0);
        _dummy.scale.setScalar(part === 'encryption' ? 1.25 : 0.85);
        _dummy.updateMatrix();
        capsulesInstanced.setMatrixAt(i, _dummy.matrix);
      }
      capsulesInstanced.instanceMatrix.needsUpdate = true;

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
    return <StaticCyberWorldIllustration activePart={activePart} />;
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[360px] sm:min-h-[460px] cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Cybersecurity World Network Visualization"
    />
  );
}

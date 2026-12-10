import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface CloudInfraScene3DProps {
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

function StaticCloudInfraIllustration() {
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <svg
        viewBox="0 0 460 360"
        className="w-full max-w-[420px] h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Cloud Infrastructure Architecture Layers"
      >
        <defs>
          <linearGradient id="cloud-tier" x1="80" y1="60" x2="380" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        {/* Top Cloud Security Mesh */}
        <ellipse cx="230" cy="84" rx="140" ry="34" fill="#091124" stroke="#22D3EE" strokeOpacity="0.6" strokeWidth="1.8" />
        <ellipse cx="230" cy="84" rx="92" ry="20" stroke="#3B82F6" strokeOpacity="0.4" strokeDasharray="4 4" />
        <text x="230" y="88" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontFamily="monospace">
          CLOUD SECURITY &amp; GOVERNANCE
        </text>

        {/* Mid Compute & Workload Tier */}
        <ellipse cx="230" cy="184" rx="164" ry="40" fill="#091124" stroke="url(#cloud-tier)" strokeWidth="1.8" />
        {[128, 196, 264, 332].map((cx, i) => (
          <g key={cx}>
            <rect
              x={cx - 18}
              y="164"
              width="36"
              height="40"
              rx="6"
              fill="#0E1933"
              stroke={i % 2 === 0 ? '#22D3EE' : '#3B82F6'}
              strokeWidth="1.4"
            />
            <line x1={cx - 10} y1="178" x2={cx + 10} y2="178" stroke="#22D3EE" strokeWidth="2" />
            <line x1={cx - 10} y1="188" x2={cx + 10} y2="188" stroke="#3B82F6" strokeWidth="2" />
            <line x1={cx} y1="118" x2={cx} y2="164" stroke="#22D3EE" strokeOpacity="0.45" strokeDasharray="3 4" />
            <line x1={cx} y1="204" x2={cx} y2="256" stroke="#7C3AED" strokeOpacity="0.45" strokeDasharray="3 4" />
          </g>
        ))}

        {/* Resilience & Continuity Foundation */}
        <ellipse cx="230" cy="284" rx="146" ry="34" fill="#091124" stroke="#7C3AED" strokeOpacity="0.55" strokeWidth="1.8" />
        <text x="230" y="288" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="monospace">
          DISASTER RECOVERY &amp; CONTINUITY
        </text>
      </svg>
    </div>
  );
}

export function CloudInfraScene3D({ staticMode = false }: CloudInfraScene3DProps) {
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
    renderer.setSize(container.clientWidth || 520, container.clientHeight || 420, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      (container.clientWidth || 520) / (container.clientHeight || 420),
      0.1,
      60
    );
    camera.position.set(0, 2.35, 6.4);
    camera.lookAt(0, 0.1, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmrem.dispose();

    const keyLight = new THREE.DirectionalLight('#22D3EE', 2.2);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#3B82F6', 1.4);
    fillLight.position.set(-4, 2, 3);
    scene.add(fillLight);

    const accentLight = new THREE.PointLight('#7C3AED', 2.6, 14);
    accentLight.position.set(0, -1.8, 2.5);
    scene.add(accentLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const clusterGroup = new THREE.Group();
    scene.add(clusterGroup);

    // 1. Multi-layer Cloud Strata Rings (Architecture, Security, Continuity)
    const layerSpecs = [
      { y: 1.28, radius: 1.45, color: '#22D3EE', opacity: 0.65 },
      { y: 0.0, radius: 2.05, color: '#3B82F6', opacity: 0.55 },
      { y: -1.18, radius: 1.68, color: '#7C3AED', opacity: 0.52 },
    ];
    const layerRings: THREE.Mesh[] = [];

    layerSpecs.forEach((spec) => {
      const ringGeo = new THREE.TorusGeometry(spec.radius, 0.022, 12, 84);
      geometries.push(ringGeo);
      const ringMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        emissive: spec.color,
        emissiveIntensity: 0.45,
        metalness: 0.65,
        roughness: 0.25,
        transparent: true,
        opacity: spec.opacity,
      });
      materials.push(ringMat);
      const mesh = new THREE.Mesh(ringGeo, ringMat);
      mesh.rotation.x = Math.PI / 2;
      mesh.position.y = spec.y;
      clusterGroup.add(mesh);
      layerRings.push(mesh);
    });

    // Translucent hexagonal cloud control plane disc at top tier
    const crownGeo = new THREE.CylinderGeometry(1.1, 1.25, 0.14, 6);
    geometries.push(crownGeo);
    const crownMat = new THREE.MeshPhysicalMaterial({
      color: '#0D2246',
      emissive: '#06B6D4',
      emissiveIntensity: 0.2,
      metalness: 0.72,
      roughness: 0.22,
      clearcoat: 0.85,
      transparent: true,
      opacity: 0.88,
    });
    materials.push(crownMat);
    const crownMesh = new THREE.Mesh(crownGeo, crownMat);
    crownMesh.position.y = 1.28;
    clusterGroup.add(crownMesh);

    const crownEdgesGeo = new THREE.EdgesGeometry(crownGeo);
    geometries.push(crownEdgesGeo);
    const crownEdgesMat = new THREE.LineBasicMaterial({ color: '#22D3EE', transparent: true, opacity: 0.75 });
    materials.push(crownEdgesMat);
    const crownEdges = new THREE.LineSegments(crownEdgesGeo, crownEdgesMat);
    crownEdges.position.y = 1.28;
    clusterGroup.add(crownEdges);

    // 2. Central Cloud Core & 6 Distributed Server Blade Nodes
    const coreHubGeo = new THREE.CylinderGeometry(0.42, 0.42, 1.05, 8);
    geometries.push(coreHubGeo);
    const coreHubMat = new THREE.MeshStandardMaterial({
      color: '#102247',
      emissive: '#3B82F6',
      emissiveIntensity: 0.28,
      metalness: 0.82,
      roughness: 0.24,
    });
    materials.push(coreHubMat);
    const coreHub = new THREE.Mesh(coreHubGeo, coreHubMat);
    clusterGroup.add(coreHub);

    const serverBodyGeo = new THREE.BoxGeometry(0.42, 0.66, 0.28);
    const serverTrimGeo = new THREE.BoxGeometry(0.32, 0.045, 0.29);
    geometries.push(serverBodyGeo, serverTrimGeo);

    const serverBodyMat = new THREE.MeshStandardMaterial({
      color: '#0A162E',
      metalness: 0.85,
      roughness: 0.28,
    });
    const serverTrimCyanMat = new THREE.MeshStandardMaterial({
      color: '#22D3EE',
      emissive: '#22D3EE',
      emissiveIntensity: 0.85,
      metalness: 0.2,
      roughness: 0.2,
    });
    const serverTrimBlueMat = new THREE.MeshStandardMaterial({
      color: '#60A5FA',
      emissive: '#3B82F6',
      emissiveIntensity: 0.85,
      metalness: 0.2,
      roughness: 0.2,
    });
    materials.push(serverBodyMat, serverTrimCyanMat, serverTrimBlueMat);

    const serverCount = 6;
    const serverRadius = 1.62;
    const serverPositions: THREE.Vector3[] = [];
    const serverNodes: THREE.Group[] = [];

    for (let i = 0; i < serverCount; i++) {
      const angle = (i / serverCount) * Math.PI * 2;
      const sx = Math.cos(angle) * serverRadius;
      const sz = Math.sin(angle) * serverRadius;
      const pos = new THREE.Vector3(sx, 0, sz);
      serverPositions.push(pos);

      const node = new THREE.Group();
      node.position.copy(pos);
      node.lookAt(0, 0, 0);

      const chassis = new THREE.Mesh(serverBodyGeo, serverBodyMat);
      node.add(chassis);

      const strip1 = new THREE.Mesh(serverTrimGeo, i % 2 === 0 ? serverTrimCyanMat : serverTrimBlueMat);
      strip1.position.y = 0.14;
      node.add(strip1);

      const strip2 = new THREE.Mesh(serverTrimGeo, i % 2 === 0 ? serverTrimBlueMat : serverTrimCyanMat);
      strip2.position.y = -0.06;
      node.add(strip2);

      clusterGroup.add(node);
      serverNodes.push(node);
    }

    // 3. Continuity Vault Base Ring (Disaster Recovery Tier)
    const vaultGeo = new THREE.CylinderGeometry(1.18, 1.32, 0.14, 12);
    geometries.push(vaultGeo);
    const vaultMat = new THREE.MeshStandardMaterial({
      color: '#0D1733',
      emissive: '#7C3AED',
      emissiveIntensity: 0.22,
      metalness: 0.8,
      roughness: 0.26,
    });
    materials.push(vaultMat);
    const vaultMesh = new THREE.Mesh(vaultGeo, vaultMat);
    vaultMesh.position.y = -1.18;
    clusterGroup.add(vaultMesh);

    // 4. Connection Conduits between Servers, Crown, and Vault
    const linkPoints: number[] = [];
    const linkSegments: { from: THREE.Vector3; to: THREE.Vector3 }[] = [];

    const crownAnchor = new THREE.Vector3(0, 1.2, 0);
    const vaultAnchor = new THREE.Vector3(0, -1.1, 0);

    serverPositions.forEach((p, idx) => {
      // Server -> Crown
      linkPoints.push(p.x, p.y + 0.33, p.z, crownAnchor.x, crownAnchor.y, crownAnchor.z);
      linkSegments.push({
        from: new THREE.Vector3(p.x, p.y + 0.33, p.z),
        to: crownAnchor,
      });
      // Server -> Vault
      linkPoints.push(p.x, p.y - 0.33, p.z, vaultAnchor.x, vaultAnchor.y, vaultAnchor.z);
      linkSegments.push({
        from: new THREE.Vector3(p.x, p.y - 0.33, p.z),
        to: vaultAnchor,
      });
      // Server -> Adjacent server ring
      const next = serverPositions[(idx + 1) % serverPositions.length];
      linkPoints.push(p.x, p.y, p.z, next.x, next.y, next.z);
      linkSegments.push({ from: p, to: next });
    });

    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute('position', new THREE.Float32BufferAttribute(linkPoints, 3));
    geometries.push(linkGeo);
    const linkMat = new THREE.LineBasicMaterial({
      color: '#38BDF8',
      transparent: true,
      opacity: 0.34,
    });
    materials.push(linkMat);
    clusterGroup.add(new THREE.LineSegments(linkGeo, linkMat));

    // 5. Data Transmission Pulses along Links (InstancedMesh, zero allocations in loop)
    const pulseCount = linkSegments.length;
    const pulseGeo = new THREE.SphereGeometry(0.042, 10, 10);
    geometries.push(pulseGeo);
    const pulseMat = new THREE.MeshStandardMaterial({
      color: '#E0F2FE',
      emissive: '#22D3EE',
      emissiveIntensity: 1.0,
      metalness: 0.1,
      roughness: 0.1,
    });
    materials.push(pulseMat);
    const pulsesInstanced = new THREE.InstancedMesh(pulseGeo, pulseMat, pulseCount);
    clusterGroup.add(pulsesInstanced);

    const scratchDummy = new THREE.Object3D();
    const scratchVec = new THREE.Vector3();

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
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 420;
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

      clusterGroup.rotation.y += dt * 0.22 + (pointerX * 0.25 - clusterGroup.rotation.x) * 0;
      const targetTiltX = pointerY * 0.16;
      const targetTiltZ = -pointerX * 0.1;
      clusterGroup.rotation.x += (targetTiltX - clusterGroup.rotation.x) * Math.min(1, dt * 4);
      clusterGroup.rotation.z += (targetTiltZ - clusterGroup.rotation.z) * Math.min(1, dt * 4);

      crownMesh.rotation.y -= dt * 0.35;
      crownEdges.rotation.y -= dt * 0.35;
      coreHub.rotation.y += dt * 0.4;
      vaultMesh.rotation.y += dt * 0.18;

      serverNodes.forEach((node, idx) => {
        node.position.y = Math.sin(elapsed * 1.6 + idx * 1.05) * 0.08;
      });

      for (let i = 0; i < pulseCount; i++) {
        const seg = linkSegments[i];
        const t = (elapsed * 0.45 + i * 0.17) % 1;
        scratchVec.lerpVectors(seg.from, seg.to, t);
        scratchDummy.position.copy(scratchVec);
        scratchDummy.scale.setScalar(0.85 + Math.sin(t * Math.PI) * 0.5);
        scratchDummy.updateMatrix();
        pulsesInstanced.setMatrixAt(i, scratchDummy.matrix);
      }
      pulsesInstanced.instanceMatrix.needsUpdate = true;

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
    return <StaticCloudInfraIllustration />;
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[360px] sm:min-h-[420px] cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D cloud infrastructure topology visualization"
    />
  );
}

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CloudFocusZone } from '../data/netiumData';

interface CloudInfraScene3DProps {
  staticMode?: boolean;
  activeZone?: CloudFocusZone;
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

function StaticCloudInfraIllustration({ activeZone }: { activeZone: CloudFocusZone }) {
  const topActive = activeZone === 'strategy' || activeZone === 'architecture' || activeZone === 'vendor';
  const midActive = activeZone === 'infrastructure' || activeZone === 'migration' || activeZone === 'performance';
  const botActive = activeZone === 'risk' || activeZone === 'cost' || activeZone === 'governance';

  return (
    <div className="w-full h-full min-h-[340px] flex items-center justify-center p-6">
      <svg
        viewBox="0 0 460 360"
        className="w-full max-w-[420px] h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Interactive Cloud Infrastructure Architecture Layers"
      >
        <ellipse
          cx="230"
          cy="80"
          rx="144"
          ry="34"
          fill={topActive ? '#0E2448' : '#091124'}
          stroke={topActive ? '#22D3EE' : '#3B82F6'}
          strokeOpacity={topActive ? 0.95 : 0.45}
          strokeWidth={topActive ? 2.4 : 1.5}
        />
        <text x="230" y="84" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="monospace">
          STRATEGY · ARCHITECTURE · VENDOR PLANE
        </text>

        <ellipse
          cx="230"
          cy="182"
          rx="168"
          ry="42"
          fill={midActive ? '#0E2448' : '#091124'}
          stroke={midActive ? '#22D3EE' : '#3B82F6'}
          strokeOpacity={midActive ? 0.95 : 0.45}
          strokeWidth={midActive ? 2.4 : 1.5}
        />
        {[124, 194, 266, 336].map((cx) => (
          <g key={cx}>
            <rect
              x={cx - 18}
              y="162"
              width="36"
              height="40"
              rx="6"
              fill="#0E1933"
              stroke={midActive ? '#22D3EE' : '#60A5FA'}
              strokeWidth="1.5"
            />
            <line x1={cx - 10} y1="176" x2={cx + 10} y2="176" stroke="#22D3EE" strokeWidth="2" />
            <line x1={cx - 10} y1="186" x2={cx + 10} y2="186" stroke="#7C3AED" strokeWidth="2" />
            <line x1={cx} y1="114" x2={cx} y2="162" stroke="#22D3EE" strokeOpacity="0.45" strokeDasharray="3 4" />
            <line x1={cx} y1="202" x2={cx} y2="252" stroke="#8B5CF6" strokeOpacity="0.45" strokeDasharray="3 4" />
          </g>
        ))}

        <ellipse
          cx="230"
          cy="284"
          rx="146"
          ry="34"
          fill={botActive ? '#1C1442' : '#091124'}
          stroke={botActive ? '#A78BFA' : '#7C3AED'}
          strokeOpacity={botActive ? 0.95 : 0.45}
          strokeWidth={botActive ? 2.4 : 1.5}
        />
        <text x="230" y="288" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="monospace">
          RISK · COST · GOVERNANCE VAULT
        </text>
      </svg>
    </div>
  );
}

export function CloudInfraScene3D({
  staticMode = false,
  activeZone = 'strategy',
}: CloudInfraScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeZoneRef = useRef<CloudFocusZone>(activeZone);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    activeZoneRef.current = activeZone;
  }, [activeZone]);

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

    const initW = container.clientWidth || 540;
    const initH = container.clientHeight || 440;
    renderer.setPixelRatio(isSoftware ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, initW / initH, 0.1, 60);
    camera.position.set(0, 2.35, 6.5);
    camera.lookAt(0, 0.05, 0);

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

    const accentLight = new THREE.PointLight('#8B5CF6', 3.0, 14);
    accentLight.position.set(0, -1.8, 2.6);
    scene.add(accentLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const clusterGroup = new THREE.Group();
    scene.add(clusterGroup);

    // Tier 1: Strategy & Architecture Control Crown
    const topRingGeo = new THREE.TorusGeometry(1.45, 0.024, 12, 84);
    geometries.push(topRingGeo);
    const topRingMat = new THREE.MeshStandardMaterial({
      color: '#22D3EE',
      emissive: '#22D3EE',
      emissiveIntensity: 0.45,
      metalness: 0.65,
      roughness: 0.25,
    });
    materials.push(topRingMat);
    const topRing = new THREE.Mesh(topRingGeo, topRingMat);
    topRing.rotation.x = Math.PI / 2;
    topRing.position.y = 1.28;
    clusterGroup.add(topRing);

    const crownGeo = new THREE.CylinderGeometry(1.1, 1.25, 0.16, 6);
    geometries.push(crownGeo);
    const crownMat = new THREE.MeshPhysicalMaterial({
      color: '#0D2246',
      emissive: '#06B6D4',
      emissiveIntensity: 0.22,
      metalness: 0.72,
      roughness: 0.22,
      clearcoat: 0.85,
      transparent: true,
      opacity: 0.9,
    });
    materials.push(crownMat);
    const crownMesh = new THREE.Mesh(crownGeo, crownMat);
    crownMesh.position.y = 1.28;
    clusterGroup.add(crownMesh);

    // Tier 2: Infrastructure Blades, Performance Ring & Core Hub
    const midRingGeo = new THREE.TorusGeometry(2.08, 0.022, 12, 84);
    geometries.push(midRingGeo);
    const midRingMat = new THREE.MeshStandardMaterial({
      color: '#3B82F6',
      emissive: '#3B82F6',
      emissiveIntensity: 0.45,
      metalness: 0.65,
      roughness: 0.25,
    });
    materials.push(midRingMat);
    const midRing = new THREE.Mesh(midRingGeo, midRingMat);
    midRing.rotation.x = Math.PI / 2;
    clusterGroup.add(midRing);

    const coreHubGeo = new THREE.CylinderGeometry(0.45, 0.45, 1.1, 8);
    geometries.push(coreHubGeo);
    const coreHubMat = new THREE.MeshStandardMaterial({
      color: '#102247',
      emissive: '#3B82F6',
      emissiveIntensity: 0.3,
      metalness: 0.82,
      roughness: 0.22,
    });
    materials.push(coreHubMat);
    const coreHub = new THREE.Mesh(coreHubGeo, coreHubMat);
    clusterGroup.add(coreHub);

    const serverBodyGeo = new THREE.BoxGeometry(0.42, 0.68, 0.28);
    const serverTrimGeo = new THREE.BoxGeometry(0.32, 0.05, 0.3);
    geometries.push(serverBodyGeo, serverTrimGeo);

    const serverBodyMat = new THREE.MeshStandardMaterial({
      color: '#0A162E',
      metalness: 0.85,
      roughness: 0.28,
    });
    const serverTrimMat = new THREE.MeshStandardMaterial({
      color: '#22D3EE',
      emissive: '#22D3EE',
      emissiveIntensity: 0.7,
      metalness: 0.2,
      roughness: 0.2,
    });
    materials.push(serverBodyMat, serverTrimMat);

    const serverCount = 6;
    const serverRadius = 1.62;
    const serverPositions: THREE.Vector3[] = [];
    const serverNodes: THREE.Group[] = [];

    for (let i = 0; i < serverCount; i++) {
      const angle = (i / serverCount) * Math.PI * 2;
      const pos = new THREE.Vector3(
        Math.cos(angle) * serverRadius,
        0,
        Math.sin(angle) * serverRadius
      );
      serverPositions.push(pos);

      const node = new THREE.Group();
      node.position.copy(pos);
      node.lookAt(0, 0, 0);
      node.add(new THREE.Mesh(serverBodyGeo, serverBodyMat));

      const strip1 = new THREE.Mesh(serverTrimGeo, serverTrimMat);
      strip1.position.y = 0.14;
      node.add(strip1);

      const strip2 = new THREE.Mesh(serverTrimGeo, serverTrimMat);
      strip2.position.y = -0.08;
      node.add(strip2);

      clusterGroup.add(node);
      serverNodes.push(node);
    }

    // Tier 3: Governance, Cost & Continuity Vault
    const botRingGeo = new THREE.TorusGeometry(1.72, 0.024, 12, 84);
    geometries.push(botRingGeo);
    const botRingMat = new THREE.MeshStandardMaterial({
      color: '#8B5CF6',
      emissive: '#7C3AED',
      emissiveIntensity: 0.45,
      metalness: 0.65,
      roughness: 0.25,
    });
    materials.push(botRingMat);
    const botRing = new THREE.Mesh(botRingGeo, botRingMat);
    botRing.rotation.x = Math.PI / 2;
    botRing.position.y = -1.18;
    clusterGroup.add(botRing);

    const vaultGeo = new THREE.CylinderGeometry(1.18, 1.32, 0.16, 12);
    geometries.push(vaultGeo);
    const vaultMat = new THREE.MeshStandardMaterial({
      color: '#11163B',
      emissive: '#7C3AED',
      emissiveIntensity: 0.28,
      metalness: 0.8,
      roughness: 0.26,
    });
    materials.push(vaultMat);
    const vaultMesh = new THREE.Mesh(vaultGeo, vaultMat);
    vaultMesh.position.y = -1.18;
    clusterGroup.add(vaultMesh);

    // Conduits & Animated Data Transmission Pulses
    const linkPoints: number[] = [];
    const linkSegments: { from: THREE.Vector3; to: THREE.Vector3 }[] = [];
    const crownAnchor = new THREE.Vector3(0, 1.2, 0);
    const vaultAnchor = new THREE.Vector3(0, -1.1, 0);

    serverPositions.forEach((p, idx) => {
      linkPoints.push(p.x, p.y + 0.34, p.z, crownAnchor.x, crownAnchor.y, crownAnchor.z);
      linkSegments.push({ from: new THREE.Vector3(p.x, p.y + 0.34, p.z), to: crownAnchor });

      linkPoints.push(p.x, p.y - 0.34, p.z, vaultAnchor.x, vaultAnchor.y, vaultAnchor.z);
      linkSegments.push({ from: new THREE.Vector3(p.x, p.y - 0.34, p.z), to: vaultAnchor });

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
      opacity: 0.36,
    });
    materials.push(linkMat);
    clusterGroup.add(new THREE.LineSegments(linkGeo, linkMat));

    const pulseCount = linkSegments.length;
    const pulseGeo = new THREE.SphereGeometry(0.044, 10, 10);
    geometries.push(pulseGeo);
    const pulseMat = new THREE.MeshStandardMaterial({
      color: '#F8FAFC',
      emissive: '#22D3EE',
      emissiveIntensity: 1.0,
    });
    materials.push(pulseMat);
    const pulsesInstanced = new THREE.InstancedMesh(pulseGeo, pulseMat, pulseCount);
    pulsesInstanced.frustumCulled = false;
    clusterGroup.add(pulsesInstanced);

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
      const w = container.clientWidth || 540;
      const h = container.clientHeight || 440;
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
      const zone = activeZoneRef.current;

      // Highlight relevant infrastructure subsystem cleanly based on selected Cloud Service
      const topFocus = zone === 'strategy' || zone === 'architecture' || zone === 'vendor';
      const midFocus = zone === 'infrastructure' || zone === 'migration' || zone === 'performance';
      const botFocus = zone === 'risk' || zone === 'cost' || zone === 'governance';

      crownMat.emissiveIntensity = THREE.MathUtils.damp(crownMat.emissiveIntensity, topFocus ? 0.85 : 0.2, 5, dt);
      topRingMat.emissiveIntensity = THREE.MathUtils.damp(topRingMat.emissiveIntensity, topFocus ? 1.25 : 0.35, 5, dt);

      serverTrimMat.emissiveIntensity = THREE.MathUtils.damp(serverTrimMat.emissiveIntensity, midFocus ? 1.45 : 0.5, 5, dt);
      midRingMat.emissiveIntensity = THREE.MathUtils.damp(midRingMat.emissiveIntensity, midFocus ? 1.25 : 0.35, 5, dt);
      coreHubMat.emissiveIntensity = THREE.MathUtils.damp(
        coreHubMat.emissiveIntensity,
        zone === 'architecture' || zone === 'infrastructure' ? 0.85 : 0.25,
        5,
        dt
      );

      vaultMat.emissiveIntensity = THREE.MathUtils.damp(vaultMat.emissiveIntensity, botFocus ? 0.95 : 0.22, 5, dt);
      botRingMat.emissiveIntensity = THREE.MathUtils.damp(botRingMat.emissiveIntensity, botFocus ? 1.35 : 0.35, 5, dt);

      // Camera elevation smoothly focuses on top, middle, or bottom tier
      const targetCamY = topFocus ? 2.75 : botFocus ? 1.55 : 2.25;
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.5, dt);
      camera.lookAt(0, topFocus ? 0.4 : botFocus ? -0.35 : 0.05, 0);

      clusterGroup.rotation.y += dt * (zone === 'performance' ? 0.42 : 0.22);
      clusterGroup.rotation.x = THREE.MathUtils.damp(clusterGroup.rotation.x, pointerY * 0.16, 4, dt);
      clusterGroup.rotation.z = THREE.MathUtils.damp(clusterGroup.rotation.z, -pointerX * 0.1, 4, dt);

      crownMesh.rotation.y -= dt * 0.35;
      coreHub.rotation.y += dt * 0.45;
      vaultMesh.rotation.y += dt * 0.2;

      const pulseSpeed = zone === 'migration' || zone === 'performance' ? 0.85 : 0.45;
      serverNodes.forEach((node, idx) => {
        node.position.y = Math.sin(elapsed * 1.6 + idx * 1.05) * (midFocus ? 0.13 : 0.06);
      });

      for (let i = 0; i < pulseCount; i++) {
        const seg = linkSegments[i];
        const t = (elapsed * pulseSpeed + i * 0.17) % 1;
        _vec3.lerpVectors(seg.from, seg.to, t);
        _dummy.position.copy(_vec3);
        _dummy.scale.setScalar((zone === 'migration' ? 1.15 : 0.85) + Math.sin(t * Math.PI) * 0.45);
        _dummy.updateMatrix();
        pulsesInstanced.setMatrixAt(i, _dummy.matrix);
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
    return <StaticCloudInfraIllustration activeZone={activeZone} />;
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[360px] sm:min-h-[430px] cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D cloud infrastructure topology visualization"
    />
  );
}

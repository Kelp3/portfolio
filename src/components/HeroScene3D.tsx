import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroScene3DProps {
  interactive?: boolean;
}

const _color = new THREE.Color();
const _dummy = new THREE.Object3D();

export function HeroScene3D({ interactive = true }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !interactive) {
      setFallbackMode(true);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL once via GPU renderer string
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const canvas = renderer.domElement;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackMode(true);
    };
    const handleContextRestored = () => {
      setFallbackMode(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06060d, 0.048);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 8.2);

    // 3-Point Warm / Cool Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x1e1038, 1.1);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xff7a45, 2.2);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x8b5cf6, 4.5, 24);
    rimLight.position.set(-5, -3, 3);
    scene.add(rimLight);

    const cyanAccentLight = new THREE.PointLight(0x00e5ff, 3.2, 20);
    cyanAccentLight.position.set(4, -4, 2);
    scene.add(cyanAccentLight);

    // Composite Kinetic Sculpture Group (7 distinct geometric parts)
    const sculpture = new THREE.Group();
    sculpture.position.set(1.85, 0.1, 0);
    scene.add(sculpture);

    const disposables: Array<{ dispose: () => void }> = [envTex];

    // Part 1: Faceted dark obsidian core
    const coreGeo = new THREE.IcosahedronGeometry(1.15, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x111122,
      metalness: 0.9,
      roughness: 0.22,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);
    disposables.push(coreGeo, coreMat);

    // Part 2: Acid-lime precision wireframe exoskeleton
    const cageGeo = new THREE.IcosahedronGeometry(1.36, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xc8ff29,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    sculpture.add(cageMesh);
    disposables.push(cageGeo, cageMat);

    // Part 3: Ultraviolet primary torus ring
    const ring1Geo = new THREE.TorusGeometry(2.05, 0.045, 16, 84);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      metalness: 0.85,
      roughness: 0.18,
      emissive: 0x2b1259,
      emissiveIntensity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.34;
    sculpture.add(ring1);
    disposables.push(ring1Geo, ring1Mat);

    // Part 4: Electric-orange gyroscopic ring
    const ring2Geo = new THREE.TorusGeometry(2.55, 0.032, 14, 90);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xff5d22,
      metalness: 0.72,
      roughness: 0.32,
      emissive: 0x5c1800,
      emissiveIntensity: 0.4,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI * 0.28;
    ring2.rotation.x = -Math.PI * 0.2;
    sculpture.add(ring2);
    disposables.push(ring2Geo, ring2Mat);

    // Part 5: Cyan outer horizon ring
    const ring3Geo = new THREE.TorusGeometry(3.05, 0.02, 12, 96);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      metalness: 0.8,
      roughness: 0.2,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.x = Math.PI * 0.45;
    ring3.rotation.y = -Math.PI * 0.15;
    sculpture.add(ring3);
    disposables.push(ring3Geo, ring3Mat);

    // Part 6: Three orbiting geometric prism satellites
    const satGeo = new THREE.OctahedronGeometry(0.18, 0);
    const satColors = [0xff5d22, 0xc8ff29, 0x00e5ff];
    const satellites: THREE.Mesh[] = [];
    satColors.forEach((hex, i) => {
      const mat = new THREE.MeshStandardMaterial({
        color: hex,
        metalness: 0.45,
        roughness: 0.35 + i * 0.12,
        emissive: hex,
        emissiveIntensity: 0.28,
      });
      const sat = new THREE.Mesh(satGeo, mat);
      sculpture.add(sat);
      satellites.push(sat);
      disposables.push(mat);
    });
    disposables.push(satGeo);

    // Part 7: Instanced ambient geometric field (96 instances)
    const particleCount = 96;
    const instGeo = new THREE.TetrahedronGeometry(0.055, 0);
    const instMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.4,
      metalness: 0.5,
    });
    const instMesh = new THREE.InstancedMesh(instGeo, instMat, particleCount);
    instMesh.frustumCulled = false;

    const palette = [0xff5d22, 0x8b5cf6, 0xc8ff29, 0x00e5ff, 0x94a3b8];
    const instMeta: Array<{ baseX: number; baseY: number; baseZ: number; speed: number; scale: number }> = [];
    for (let i = 0; i < particleCount; i++) {
      const baseX = ((i * 37) % 100) * 0.16 - 8;
      const baseY = ((i * 53) % 100) * 0.09 - 4.5;
      const baseZ = -((i * 19) % 100) * 0.08 - 1.5;
      const scale = 0.75 + ((i * 13) % 10) * 0.06;
      instMeta.push({ baseX, baseY, baseZ, speed: 0.35 + (i % 5) * 0.12, scale });

      _dummy.position.set(baseX, baseY, baseZ);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      instMesh.setMatrixAt(i, _dummy.matrix);
      _color.setHex(palette[i % palette.length]);
      instMesh.setColorAt(i, _color);
    }
    instMesh.instanceMatrix.needsUpdate = true;
    if (instMesh.instanceColor) instMesh.instanceColor.needsUpdate = true;
    instMesh.computeBoundingSphere();
    scene.add(instMesh);
    disposables.push(instGeo, instMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      // Responsive sculpture alignment (centered higher on mobile, offset right on wide desktop)
      sculpture.position.x = w >= 1024 ? 1.95 : 0;
      sculpture.position.y = w >= 1024 ? 0.05 : -0.6;
      sculpture.scale.setScalar(w >= 1024 ? 1 : 0.76);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const targetRotY = pointerRef.current.x * 0.45;
      const targetRotX = -pointerRef.current.y * 0.28;
      sculpture.rotation.y = THREE.MathUtils.damp(sculpture.rotation.y, targetRotY, 3.5, delta);
      sculpture.rotation.x = THREE.MathUtils.damp(sculpture.rotation.x, targetRotX, 3.5, delta);

      coreMesh.rotation.y += delta * 0.35;
      coreMesh.rotation.x += delta * 0.18;
      cageMesh.rotation.y -= delta * 0.22;
      ring1.rotation.z += delta * 0.32;
      ring2.rotation.z -= delta * 0.25;
      ring3.rotation.y += delta * 0.18;

      satellites.forEach((sat, idx) => {
        const radius = 2.05 + idx * 0.5;
        const angle = elapsed * (0.65 - idx * 0.14) + idx * 2.1;
        sat.position.set(
          Math.cos(angle) * radius,
          Math.sin(angle * 1.2) * (0.65 + idx * 0.2),
          Math.sin(angle) * radius
        );
        sat.rotation.x += delta * 1.1;
        sat.rotation.y += delta * 0.9;
      });

      for (let i = 0; i < particleCount; i++) {
        const m = instMeta[i];
        _dummy.position.set(
          m.baseX + Math.sin(elapsed * 0.3 + i) * 0.14,
          m.baseY + Math.cos(elapsed * m.speed + i) * 0.22,
          m.baseZ
        );
        _dummy.rotation.set(elapsed * 0.3 + i, elapsed * 0.2, 0);
        _dummy.scale.setScalar(m.scale);
        _dummy.updateMatrix();
        instMesh.setMatrixAt(i, _dummy.matrix);
      }
      instMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [interactive]);

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div
          className="absolute -top-32 right-0 w-[560px] h-[560px] rounded-full opacity-35 blur-3xl animate-organic-drift"
          style={{
            background:
              'radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(255,93,34,0.22) 45%, transparent 72%)',
          }}
        />
        <div
          className="absolute bottom-0 -left-24 w-[480px] h-[480px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(0,229,255,0.32) 0%, rgba(200,255,41,0.14) 50%, transparent 75%)',
          }}
        />
        <div className="absolute right-[10%] top-[22%] w-72 h-72 rounded-full border border-[#8B5CF6]/30 hidden md:block" />
        <div className="absolute right-[13%] top-[27%] w-52 h-52 rounded-full border border-[#FF5D22]/35 hidden md:block" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

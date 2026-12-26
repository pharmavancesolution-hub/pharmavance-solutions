import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MEDIA } from '../data/siteConfig';

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createDialTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Subtle concentric rings
  ctx.strokeStyle = 'rgba(201, 173, 112, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 232, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(85, 200, 180, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 198, 0, Math.PI * 2);
  ctx.stroke();

  // Calibration tick marks
  for (let i = 0; i < 72; i++) {
    const angle = (i / 72) * Math.PI * 2;
    const isMajor = i % 6 === 0;
    const rInner = isMajor ? 204 : 216;
    const rOuter = 230;
    ctx.strokeStyle = isMajor
      ? 'rgba(201, 173, 112, 0.78)'
      : 'rgba(85, 200, 180, 0.38)';
    ctx.lineWidth = isMajor ? 2.5 : 1.25;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * rInner, cy + Math.sin(angle) * rInner);
    ctx.lineTo(cx + Math.cos(angle) * rOuter, cy + Math.sin(angle) * rOuter);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
  grad.addColorStop(0, 'rgba(3, 10, 22, 0.72)');
  grad.addColorStop(0.55, 'rgba(3, 10, 22, 0.28)');
  grad.addColorStop(1, 'rgba(3, 10, 22, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

export default function Hero3DScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [useStaticFallback, setUseStaticFallback] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isNarrowMobile = window.innerWidth < 768;
    return prefersReduced || isNarrowMobile;
  });

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const check = () => setUseStaticFallback(mqMotion.matches || window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    mqMotion.addEventListener('change', check);
    return () => {
      window.removeEventListener('resize', check);
      mqMotion.removeEventListener('change', check);
    };
  }, []);

  useEffect(() => {
    if (useStaticFallback) return;
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 560;
    const height = container.clientHeight || 520;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseStaticFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x06172d, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06172d, 0.045);

    // Studio environment map for authentic gold, steel, and glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(0, 1.55, 8.6);
    camera.lookAt(0, 0.1, 0);

    // Balanced 3-point warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x8ee6d8, 0x091d38, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(5, 8, 6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 24;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x55c8b4, 1.5);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    const tealGlow = new THREE.PointLight(0x55c8b4, 3.2, 12, 2);
    tealGlow.position.set(0, 0.25, 1.2);
    scene.add(tealGlow);

    // Shared materials (varied roughness/metalness per skill guidelines)
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xc9ad70,
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.35,
    });
    const steelMat = new THREE.MeshPhysicalMaterial({
      color: 0xbac7d4,
      metalness: 0.88,
      roughness: 0.28,
    });
    const navyAnodizedMat = new THREE.MeshStandardMaterial({
      color: 0x0c2342,
      metalness: 0.45,
      roughness: 0.62,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdffaf6,
      metalness: 0.0,
      roughness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 1,
      ior: 1.52,
      thickness: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      depthWrite: false,
    });
    const reagentMat = new THREE.MeshPhysicalMaterial({
      color: 0x117f75,
      emissive: 0x1d9b8f,
      emissiveIntensity: 0.55,
      metalness: 0.05,
      roughness: 0.18,
      transparent: true,
      opacity: 0.86,
      clearcoat: 0.8,
    });
    const tealNodeMat = new THREE.MeshPhysicalMaterial({
      color: 0x55c8b4,
      emissive: 0x117f75,
      emissiveIntensity: 0.4,
      metalness: 0.25,
      roughness: 0.24,
      clearcoat: 0.6,
    });

    const disposables: { dispose: () => void }[] = [
      goldMat,
      steelMat,
      navyAnodizedMat,
      glassMat,
      reagentMat,
      tealNodeMat,
    ];

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Contact shadow + calibrated dial base plate
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const dialTex = createDialTexture(maxAniso);
    const shadowTex = createContactShadowTexture();
    disposables.push(dialTex, shadowTex);

    const shadowGeo = new THREE.PlaneGeometry(5.6, 5.6);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.78;
    rootGroup.add(shadowPlane);
    disposables.push(shadowGeo, shadowMat);

    const baseGroup = new THREE.Group();
    baseGroup.position.y = -1.7;
    rootGroup.add(baseGroup);

    const plinthGeo = new THREE.CylinderGeometry(1.75, 2.02, 0.18, 64);
    const plinth = new THREE.Mesh(plinthGeo, navyAnodizedMat);
    plinth.receiveShadow = true;
    plinth.castShadow = !isSoftwareGl;
    baseGroup.add(plinth);
    disposables.push(plinthGeo);

    const trimRingGeo = new THREE.TorusGeometry(1.86, 0.032, 16, 80);
    const trimRing = new THREE.Mesh(trimRingGeo, goldMat);
    trimRing.rotation.x = Math.PI / 2;
    trimRing.position.y = 0.085;
    baseGroup.add(trimRing);
    disposables.push(trimRingGeo);

    const dialGeo = new THREE.CircleGeometry(1.72, 64);
    const dialMat = new THREE.MeshBasicMaterial({
      map: dialTex,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const dialDisc = new THREE.Mesh(dialGeo, dialMat);
    dialDisc.rotation.x = -Math.PI / 2;
    dialDisc.position.y = 0.095;
    baseGroup.add(dialDisc);
    disposables.push(dialGeo, dialMat);

    // 2. Hero Pharmaceutical Sterile Vial / Analytical Chamber Assembly (multi-part composite)
    const vialGroup = new THREE.Group();
    vialGroup.position.y = -0.1;
    rootGroup.add(vialGroup);

    // Machined stainless flange seat
    const seatGeo = new THREE.CylinderGeometry(0.86, 0.96, 0.22, 48);
    const seat = new THREE.Mesh(seatGeo, steelMat);
    seat.position.y = -1.16;
    seat.castShadow = !isSoftwareGl;
    seat.receiveShadow = true;
    vialGroup.add(seat);
    disposables.push(seatGeo);

    // Inner precision reagent liquid column
    const reagentGeo = new THREE.CylinderGeometry(0.69, 0.69, 1.38, 40);
    const reagent = new THREE.Mesh(reagentGeo, reagentMat);
    reagent.position.y = -0.34;
    vialGroup.add(reagent);
    disposables.push(reagentGeo);

    // Liquid surface meniscus highlight ring
    const meniscusGeo = new THREE.TorusGeometry(0.68, 0.02, 16, 48);
    const meniscus = new THREE.Mesh(meniscusGeo, tealNodeMat);
    meniscus.rotation.x = Math.PI / 2;
    meniscus.position.y = 0.35;
    vialGroup.add(meniscus);
    disposables.push(meniscusGeo);

    // Central internal DNA / analytical helix spine inside the vessel
    const helixGroup = new THREE.Group();
    vialGroup.add(helixGroup);
    const beadGeo = new THREE.SphereGeometry(0.052, 16, 16);
    const rungGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.56, 8);
    disposables.push(beadGeo, rungGeo);

    for (let i = 0; i < 11; i++) {
      const t = i / 10;
      const y = -0.92 + t * 1.95;
      const angle = t * Math.PI * 3.1;
      const r = 0.28;

      const b1 = new THREE.Mesh(beadGeo, goldMat);
      b1.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      helixGroup.add(b1);

      const b2 = new THREE.Mesh(beadGeo, tealNodeMat);
      b2.position.set(-Math.cos(angle) * r, y, -Math.sin(angle) * r);
      helixGroup.add(b2);

      const rung = new THREE.Mesh(rungGeo, steelMat);
      rung.position.set(0, y, 0);
      rung.rotation.z = Math.PI / 2;
      rung.rotation.y = -angle;
      helixGroup.add(rung);
    }

    // Borosilicate glass vessel profile via LatheGeometry
    const lathePoints = [
      new THREE.Vector2(0.0, -1.06),
      new THREE.Vector2(0.76, -1.06),
      new THREE.Vector2(0.84, -0.96),
      new THREE.Vector2(0.84, 0.88),
      new THREE.Vector2(0.76, 1.08),
      new THREE.Vector2(0.46, 1.24),
      new THREE.Vector2(0.46, 1.48),
      new THREE.Vector2(0.54, 1.54),
      new THREE.Vector2(0.54, 1.62),
      new THREE.Vector2(0.42, 1.62),
    ];
    const glassGeo = new THREE.LatheGeometry(lathePoints, 56);
    const glassVessel = new THREE.Mesh(glassGeo, glassMat);
    glassVessel.renderOrder = 2;
    vialGroup.add(glassVessel);
    disposables.push(glassGeo);

    // Brushed gold crimp collar + elastomer stopper
    const crimpGeo = new THREE.CylinderGeometry(0.58, 0.58, 0.22, 48);
    const crimp = new THREE.Mesh(crimpGeo, goldMat);
    crimp.position.y = 1.6;
    crimp.castShadow = !isSoftwareGl;
    vialGroup.add(crimp);
    disposables.push(crimpGeo);

    const capTopGeo = new THREE.CylinderGeometry(0.46, 0.49, 0.09, 40);
    const capTop = new THREE.Mesh(capTopGeo, navyAnodizedMat);
    capTop.position.y = 1.73;
    vialGroup.add(capTop);
    disposables.push(capTopGeo);

    // Vertical graduation ribs around glass vessel
    const bandGeo = new THREE.TorusGeometry(0.855, 0.012, 12, 64);
    disposables.push(bandGeo);
    [-0.5, 0.0, 0.5].forEach((by) => {
      const band = new THREE.Mesh(bandGeo, steelMat);
      band.rotation.x = Math.PI / 2;
      band.position.y = by;
      vialGroup.add(band);
    });

    // 3. Orbital containment rings & satellite molecular verification nodes
    const orbitGroupA = new THREE.Group();
    orbitGroupA.rotation.set(Math.PI * 0.36, 0.25, 0.15);
    rootGroup.add(orbitGroupA);

    const ringAGeo = new THREE.TorusGeometry(2.15, 0.022, 16, 96);
    const ringA = new THREE.Mesh(ringAGeo, goldMat);
    orbitGroupA.add(ringA);
    disposables.push(ringAGeo);

    const nodeGeo = new THREE.OctahedronGeometry(0.14, 1);
    disposables.push(nodeGeo);
    for (let i = 0; i < 3; i++) {
      const theta = (i / 3) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, i === 0 ? goldMat : tealNodeMat);
      node.position.set(Math.cos(theta) * 2.15, Math.sin(theta) * 2.15, 0);
      orbitGroupA.add(node);
    }

    const orbitGroupB = new THREE.Group();
    orbitGroupB.rotation.set(-Math.PI * 0.32, -0.35, -0.2);
    rootGroup.add(orbitGroupB);

    const ringBGeo = new THREE.TorusGeometry(2.48, 0.016, 16, 96);
    const ringB = new THREE.Mesh(ringBGeo, steelMat);
    orbitGroupB.add(ringB);
    disposables.push(ringBGeo);

    const miniNodeGeo = new THREE.SphereGeometry(0.085, 16, 16);
    disposables.push(miniNodeGeo);
    for (let i = 0; i < 4; i++) {
      const theta = (i / 4) * Math.PI * 2 + 0.4;
      const mNode = new THREE.Mesh(miniNodeGeo, i % 2 === 0 ? tealNodeMat : goldMat);
      mNode.position.set(Math.cos(theta) * 2.48, Math.sin(theta) * 2.48, 0);
      orbitGroupB.add(mNode);
    }

    // 4. Subtle ambient cleanroom micro-particles
    const particleCount = 72;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.6 + (i % 7) * 0.42;
      const theta = (i / particleCount) * Math.PI * 2 * 3.1;
      const y = -2.2 + ((i * 0.618) % 1) * 4.6;
      pPositions[i * 3] = Math.cos(theta) * radius;
      pPositions[i * 3 + 1] = y;
      pPositions[i * 3 + 2] = Math.sin(theta) * radius;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x55c8b4,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);
    disposables.push(pGeo, pMat);

    // Pre-compile shaders on GPU devices
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax target (no GC inside loop)
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.65;
      pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      pointer.x = THREE.MathUtils.damp(pointer.x, pointer.targetX, 3.2, dt);
      pointer.y = THREE.MathUtils.damp(pointer.y, pointer.targetY, 3.2, dt);

      rootGroup.rotation.y = pointer.x * 0.55 + Math.sin(elapsed * 0.25) * 0.14;
      rootGroup.rotation.x = pointer.y * 0.35;

      vialGroup.position.y = -0.1 + Math.sin(elapsed * 0.95) * 0.09;
      helixGroup.rotation.y = elapsed * 0.55;
      orbitGroupA.rotation.z += dt * 0.28;
      orbitGroupB.rotation.z -= dt * 0.2;
      dialDisc.rotation.z = elapsed * 0.08;
      particles.rotation.y = elapsed * 0.06;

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
      disposables.forEach((d) => d.dispose());
      envRT.dispose();
      renderer.dispose();
    };
  }, [useStaticFallback]);

  if (useStaticFallback) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#0C2342]">
        <img
          src={MEDIA.heroCleanroom}
          alt="Modern pharmaceutical sterile laboratory and cleanroom facility"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06172D]/85 via-[#06172D]/25 to-transparent" />
      </div>
    );
  }

  return (
    <div
      className="relative h-full w-full min-h-[380px] lg:min-h-[500px]"
      role="img"
      aria-label="Interactive 3D pharmaceutical sterile vessel and molecular containment model"
    >
      {/* Dedicated isolated WebGL canvas container with no backdrop-blur overlay */}
      <div ref={mountRef} className="h-full w-full" />
    </div>
  );
}

import * as THREE from "three";
import {
  coreVertexShader,
  coreFragmentShader,
  particleVertexShader,
  particleFragmentShader,
} from "./shaders";

export interface SpatialScrollState {
  progress: number; // 0..1 across document
  camX: number;
  camY: number;
  camZ: number;
  lookY: number;
  monolithSpread: number;
  coreScale: number;
}

export interface SpatialEngineOptions {
  canvas: HTMLCanvasElement;
  isMobile: boolean;
  reducedMotion: boolean;
  onContextLost?: () => void;
}

export class SpatialEngine {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private clock = new THREE.Clock();
  private rafId: number | null = null;
  private isDisposed = false;
  private isPaused = false;

  private isMobile: boolean;
  private reducedMotion: boolean;

  // Scene objects
  private coreMesh!: THREE.Mesh;
  private coreWireframe!: THREE.LineSegments;
  private monolithGroup = new THREE.Group();
  private monolithSlabs: THREE.Mesh[] = [];
  private instancedPillars!: THREE.InstancedMesh;
  private particlePoints!: THREE.Points;
  private warmLight!: THREE.PointLight;

  // Materials / Uniforms for disposal and animation
  private coreMaterial!: THREE.ShaderMaterial;
  private particleMaterial!: THREE.ShaderMaterial;
  private disposableGeometries: THREE.BufferGeometry[] = [];
  private disposableMaterials: THREE.Material[] = [];

  // Interactive pointer & scroll state
  private targetPointer = new THREE.Vector2(0, 0);
  private smoothPointer = new THREE.Vector2(0, 0);
  private currentLookAt = new THREE.Vector3(0, 0, 0);

  public scrollState: SpatialScrollState = {
    progress: 0,
    camX: 0.6,
    camY: 0.2,
    camZ: 7.4,
    lookY: 0,
    monolithSpread: 0,
    coreScale: 1,
  };

  constructor(options: SpatialEngineOptions) {
    this.isMobile = options.isMobile;
    this.reducedMotion = options.reducedMotion;

    this.renderer = new THREE.WebGLRenderer({
      canvas: options.canvas,
      antialias: !this.isMobile,
      powerPreference: "high-performance",
      alpha: false,
    });

    const maxDpr = this.isMobile ? 1.5 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.setClearColor(0x020403, 1);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x020403);
    this.scene.fog = new THREE.FogExp2(0x020403, 0.062);

    this.camera = new THREE.PerspectiveCamera(
      this.isMobile ? 48 : 42,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    this.camera.position.set(this.scrollState.camX, this.scrollState.camY, this.scrollState.camZ);

    this.buildLights();
    this.buildArchitecturalCore();
    this.buildMonolithFrames();
    this.buildInstancedPillars();
    this.buildParticles();

    options.canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.pause();
      options.onContextLost?.();
    });

    this.bindEvents();
    this.animate();
  }

  private buildLights() {
    // Atmospheric dark teal ambient bounce
    const ambient = new THREE.AmbientLight(0x1a2324, 1.4);
    this.scene.add(ambient);

    // Subtle cool alabaster architectural rim
    const keyLight = new THREE.DirectionalLight(0xf4f2ed, 0.9);
    keyLight.position.set(-5, 6, 4);
    this.scene.add(keyLight);

    // Muted teal architectural fill
    const tealFill = new THREE.DirectionalLight(0x1a2324, 1.6);
    tealFill.position.set(6, -3, -4);
    this.scene.add(tealFill);

    // Warm copper / brown dynamic accent light (#5F2E1B -> richer light intensity)
    this.warmLight = new THREE.PointLight(0xb85c38, 6.5, 18, 1.6);
    this.warmLight.position.set(2.2, 1.2, 3.2);
    this.scene.add(this.warmLight);
  }

  private buildArchitecturalCore() {
    const detail = this.isMobile ? 2 : 4;
    const coreGeo = new THREE.IcosahedronGeometry(1.15, detail);
    this.disposableGeometries.push(coreGeo);

    this.coreMaterial = new THREE.ShaderMaterial({
      vertexShader: coreVertexShader,
      fragmentShader: coreFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uColorObsidian: { value: new THREE.Color(0x020403) },
        uColorTeal: { value: new THREE.Color(0x1a2324) },
        uColorCopper: { value: new THREE.Color(0x5f2e1b) },
        uColorAlabaster: { value: new THREE.Color(0xf4f2ed) },
      },
      transparent: true,
    });
    this.disposableMaterials.push(this.coreMaterial);

    this.coreMesh = new THREE.Mesh(coreGeo, this.coreMaterial);
    this.coreMesh.position.set(1.35, 0.1, -0.4);
    this.scene.add(this.coreMesh);

    // Outer technical wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(1.48, 1);
    const edgesGeo = new THREE.EdgesGeometry(cageGeo);
    cageGeo.dispose();
    this.disposableGeometries.push(edgesGeo);

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x5f2e1b,
      transparent: true,
      opacity: 0.42,
    });
    this.disposableMaterials.push(lineMat);

    this.coreWireframe = new THREE.LineSegments(edgesGeo, lineMat);
    this.coreMesh.add(this.coreWireframe);
  }

  private buildMonolithFrames() {
    // Monumental floating brutalist slabs in dark charcoal & muted teal
    const slabMatDark = new THREE.MeshStandardMaterial({
      color: 0x141413,
      roughness: 0.55,
      metalness: 0.38,
    });
    const slabMatTeal = new THREE.MeshStandardMaterial({
      color: 0x1a2324,
      roughness: 0.45,
      metalness: 0.52,
    });
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x5f2e1b,
      transparent: true,
      opacity: 0.25,
    });
    this.disposableMaterials.push(slabMatDark, slabMatTeal, edgeMat);

    const specs = [
      { w: 0.35, h: 4.4, d: 1.5, x: -2.4, y: 0.2, z: -2.5, ry: 0.35, mat: slabMatDark },
      { w: 0.22, h: 3.6, d: 1.1, x: 3.1, y: -0.4, z: -1.8, ry: -0.45, mat: slabMatTeal },
      { w: 1.8, h: 0.14, d: 2.2, x: 1.35, y: -1.85, z: -0.6, ry: 0.15, mat: slabMatDark },
      { w: 0.18, h: 5.0, d: 0.9, x: -3.9, y: -0.3, z: -4.2, ry: 0.2, mat: slabMatTeal },
    ];

    specs.forEach((s) => {
      const geo = new THREE.BoxGeometry(s.w, s.h, s.d);
      const edges = new THREE.EdgesGeometry(geo);
      this.disposableGeometries.push(geo, edges);

      const mesh = new THREE.Mesh(geo, s.mat);
      mesh.position.set(s.x, s.y, s.z);
      mesh.rotation.y = s.ry;
      mesh.userData.baseX = s.x;
      mesh.userData.baseY = s.y;
      mesh.userData.baseRy = s.ry;

      const wire = new THREE.LineSegments(edges, edgeMat);
      mesh.add(wire);

      this.monolithSlabs.push(mesh);
      this.monolithGroup.add(mesh);
    });

    this.scene.add(this.monolithGroup);
  }

  private buildInstancedPillars() {
    const count = this.isMobile ? 10 : 18;
    const geo = new THREE.BoxGeometry(0.16, 6.5, 0.16);
    this.disposableGeometries.push(geo);

    const mat = new THREE.MeshStandardMaterial({
      color: 0x141413,
      roughness: 0.65,
      metalness: 0.3,
    });
    this.disposableMaterials.push(mat);

    this.instancedPillars = new THREE.InstancedMesh(geo, mat, count);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 6.5 + (i % 3) * 2.4;
      dummy.position.set(
        Math.cos(angle) * radius,
        ((i % 4) - 1.5) * 1.1,
        Math.sin(angle) * radius - 5.5
      );
      dummy.rotation.y = angle * 0.5;
      dummy.scale.set(1, 0.6 + (i % 3) * 0.35, 1);
      dummy.updateMatrix();
      this.instancedPillars.setMatrixAt(i, dummy.matrix);
    }

    this.instancedPillars.instanceMatrix.needsUpdate = true;
    this.scene.add(this.instancedPillars);
  }

  private buildParticles() {
    const count = this.isMobile ? 120 : 280;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const mixes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 2;
      scales[i] = 0.4 + Math.random() * 1.1;
      mixes[i] = Math.random() > 0.72 ? 1.0 : 0.0; // Sparse warm copper nodes
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aMix", new THREE.BufferAttribute(mixes, 1));
    this.disposableGeometries.push(geo);

    this.particleMaterial = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: this.renderer.getPixelRatio() },
        uSize: { value: this.isMobile ? 22 : 26 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uColorPrimary: { value: new THREE.Color(0xf4f2ed) },
        uColorAccent: { value: new THREE.Color(0xb85c38) },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.disposableMaterials.push(this.particleMaterial);

    this.particlePoints = new THREE.Points(geo, this.particleMaterial);
    this.scene.add(this.particlePoints);
  }

  private onPointerMove = (e: PointerEvent) => {
    if (this.isMobile || this.reducedMotion) return;
    this.targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.targetPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
  };

  private onResize = () => {
    if (this.isDisposed) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();

    const maxDpr = this.isMobile ? 1.5 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.particleMaterial.uniforms.uPixelRatio.value = dpr;
  };

  private onVisibilityChange = () => {
    if (document.hidden) {
      this.pause();
    } else {
      this.resume();
    }
  };

  private bindEvents() {
    window.addEventListener("pointermove", this.onPointerMove, { passive: true });
    window.addEventListener("resize", this.onResize, { passive: true });
    document.addEventListener("visibilitychange", this.onVisibilityChange);
  }

  public pause() {
    this.isPaused = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  public resume() {
    if (!this.isPaused || this.isDisposed) return;
    this.isPaused = false;
    this.clock.getDelta();
    this.animate();
  }

  private animate = () => {
    if (this.isDisposed || this.isPaused) return;
    this.rafId = requestAnimationFrame(this.animate);

    const elapsed = this.reducedMotion ? 0 : this.clock.getElapsedTime();

    // Smooth pointer damping
    this.smoothPointer.lerp(this.targetPointer, 0.055);

    // Update shader uniforms
    this.coreMaterial.uniforms.uTime.value = elapsed;
    this.coreMaterial.uniforms.uScroll.value = this.scrollState.progress;
    this.coreMaterial.uniforms.uPointer.value.copy(this.smoothPointer);

    this.particleMaterial.uniforms.uTime.value = elapsed;
    this.particleMaterial.uniforms.uPointer.value.copy(this.smoothPointer);

    // Rotate core & outer cage gracefully
    if (!this.reducedMotion) {
      this.coreMesh.rotation.y = elapsed * 0.14 + this.scrollState.progress * 2.4;
      this.coreMesh.rotation.x = Math.sin(elapsed * 0.18) * 0.12 + this.smoothPointer.y * 0.18;
      this.coreWireframe.rotation.z = -elapsed * 0.08;
    }
    const targetScale = this.scrollState.coreScale;
    this.coreMesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);

    // Expand architectural monoliths based on scroll choreography
    this.monolithSlabs.forEach((slab, idx) => {
      const dir = idx % 2 === 0 ? -1 : 1;
      const spread = this.scrollState.monolithSpread;
      slab.position.x = THREE.MathUtils.lerp(
        slab.position.x,
        slab.userData.baseX + dir * spread + this.smoothPointer.x * 0.18,
        0.06
      );
      slab.rotation.y = THREE.MathUtils.lerp(
        slab.rotation.y,
        slab.userData.baseRy + spread * 0.12 * dir + this.smoothPointer.x * 0.08,
        0.06
      );
    });

    // Subtle instanced pillar drift
    this.instancedPillars.rotation.y = this.scrollState.progress * 0.35;

    // Warm copper accent light tracks pointer depth
    this.warmLight.position.x = THREE.MathUtils.lerp(
      this.warmLight.position.x,
      2.2 + this.smoothPointer.x * 2.4,
      0.06
    );
    this.warmLight.position.y = THREE.MathUtils.lerp(
      this.warmLight.position.y,
      1.2 + this.smoothPointer.y * 1.8,
      0.06
    );

    // Camera interpolation combining scroll timeline + subtle pointer parallax
    const targetCamX = this.scrollState.camX + this.smoothPointer.x * (this.isMobile ? 0 : 0.45);
    const targetCamY = this.scrollState.camY + this.smoothPointer.y * (this.isMobile ? 0 : 0.32);
    const targetCamZ = this.scrollState.camZ;

    this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, targetCamX, 0.065);
    this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, targetCamY, 0.065);
    this.camera.position.z = THREE.MathUtils.lerp(this.camera.position.z, targetCamZ, 0.065);

    this.currentLookAt.y = THREE.MathUtils.lerp(this.currentLookAt.y, this.scrollState.lookY, 0.065);
    this.currentLookAt.x = THREE.MathUtils.lerp(this.currentLookAt.x, 0.45 + this.smoothPointer.x * 0.12, 0.065);
    this.camera.lookAt(this.currentLookAt);

    this.renderer.render(this.scene, this.camera);
  };

  public dispose() {
    this.isDisposed = true;
    this.pause();

    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("resize", this.onResize);
    document.removeEventListener("visibilitychange", this.onVisibilityChange);

    this.disposableGeometries.forEach((g) => g.dispose());
    this.disposableMaterials.forEach((m) => m.dispose());
    this.renderer.dispose();
  }
}

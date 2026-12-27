import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  HemisphereLight,
  LinearFilter,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import type { Locale } from "@/i18n";
import { clampDivider } from "@/spike/three/divider";
import { paintLegacyPortal, paintRenovatedPlatform } from "@/spike/three/websiteTextures";

export interface SpikePerfSnapshot {
  drawCalls: number;
  triangles: number;
  textures: number;
  geometries: number;
  fps: number;
  frames: number;
  idle: boolean;
  dpr: number;
  textureMemoryBytes: number;
  rendering: boolean;
}

export interface ExperienceOptions {
  canvas: HTMLCanvasElement;
  locale: Locale;
  reducedMotion: boolean;
  onContextLost: () => void;
}

export interface ExperienceHandle {
  setDivider: (value: number, animate?: boolean) => void;
  setLocale: (locale: Locale) => void;
  setReducedMotion: (value: boolean) => void;
  setPaused: (paused: boolean) => void;
  resize: () => void;
  dispose: () => void;
  getPerf: () => SpikePerfSnapshot;
  loseContext: () => void;
}

const SHEET_WIDTH = 3.2;
const SHEET_HEIGHT = 2.0;
const SHEET_DEPTH = 0.045;

export function createRenovationExperience(options: ExperienceOptions): ExperienceHandle {
  const renderer = new WebGLRenderer({
    canvas: options.canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
    failIfMajorPerformanceCaveat: false,
    preserveDrawingBuffer: true,
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.localClippingEnabled = true;
  renderer.setClearColor(new Color("#efe6d2"), 1);

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 40);
  const cameraTarget = new Vector3(0, 0.08, 0);
  const cameraGoal = new Vector3();
  const lookGoal = new Vector3();

  scene.add(new AmbientLight("#f8f3e6", 0.72));
  scene.add(new HemisphereLight("#f8f3e6", "#084f42", 0.55));
  const key = new DirectionalLight("#fff6e4", 1.15);
  key.position.set(2.4, 3.6, 3.2);
  scene.add(key);
  const fill = new DirectionalLight("#7fd8c2", 0.22);
  fill.position.set(-2.8, 1.2, 1.4);
  scene.add(fill);

  const ground = new Mesh(
    new PlaneGeometry(12, 12),
    new MeshStandardMaterial({ color: "#e7dcc4", roughness: 0.92, metalness: 0.02 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.18;
  scene.add(ground);

  const clipLegacy = new Plane(new Vector3(-1, 0, 0), 0);
  const clipRenovated = new Plane(new Vector3(1, 0, 0), 0);

  const legacyMaps = makeSheetMaterials(paintLegacyPortal(options.locale), [clipLegacy], "#c5c2b8");
  const renovatedMaps = makeSheetMaterials(paintRenovatedPlatform(options.locale), [clipRenovated], "#0b6655");

  const legacySheet = makeSheet(legacyMaps.all);
  const renovatedSheet = makeSheet(renovatedMaps.all);
  renovatedSheet.position.z = 0.012;
  scene.add(legacySheet);
  scene.add(renovatedSheet);

  const divider = new Mesh(
    new BoxGeometry(0.018, SHEET_HEIGHT + 0.18, 0.08),
    new MeshStandardMaterial({
      color: "#c9a227",
      roughness: 0.38,
      metalness: 0.28,
    }),
  );
  scene.add(divider);

  const handle = new Mesh(
    new BoxGeometry(0.12, 0.12, 0.12),
    new MeshStandardMaterial({ color: "#f8f3e6", roughness: 0.45, metalness: 0.08 }),
  );
  scene.add(handle);

  let locale = options.locale;
  let reducedMotion = options.reducedMotion;
  let paused = false;
  let disposed = false;
  let dividerValue = 0.5;
  let dividerDisplay = 0.5;
  let raf = 0;
  let frames = 0;
  let fps = 0;
  let lastFpsTime = performance.now();
  let fpsFrames = 0;
  let rendering = false;
  let idle = true;

  const onLost = (event: Event) => {
    event.preventDefault();
    options.onContextLost();
  };
  options.canvas.addEventListener("webglcontextlost", onLost, false);

  const resize = () => {
    const parent = options.canvas.parentElement;
    const width = parent?.clientWidth || options.canvas.clientWidth || 960;
    const height = parent?.clientHeight || options.canvas.clientHeight || 540;
    const mobile =
      window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.75 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
    invalidate();
  };

  const applyDividerVisuals = () => {
    // 0 = all legacy, 1 = all renovated. Left of the crease stays legacy.
    const x = (0.5 - dividerDisplay) * SHEET_WIDTH;
    clipLegacy.constant = x;
    clipRenovated.constant = -x;
    divider.position.set(x, 0.02, 0.06);
    handle.position.set(x, 0.02, 0.12);
    updateCameraGoals();
  };

  const updateCameraGoals = () => {
    const yaw = -0.42 + dividerDisplay * 0.18;
    const pitch = 0.34;
    const radius = 5.55;
    cameraGoal.set(
      Math.sin(yaw) * radius,
      1.55 + pitch,
      Math.cos(yaw) * radius,
    );
    lookGoal.set((dividerDisplay - 0.5) * 0.35, 0.06, 0);
  };

  const tick = (now: number) => {
    raf = 0;
    if (disposed || paused) {
      rendering = false;
      idle = true;
      return;
    }

    rendering = true;
    const dividerEase = reducedMotion ? 1 : 0.18;
    const cameraEase = reducedMotion ? 1 : 0.08;
    dividerDisplay += (dividerValue - dividerDisplay) * dividerEase;
    if (Math.abs(dividerValue - dividerDisplay) < 0.0008) {
      dividerDisplay = dividerValue;
    }
    applyDividerVisuals();

    camera.position.lerp(cameraGoal, cameraEase);
    cameraTarget.lerp(lookGoal, cameraEase);
    camera.lookAt(cameraTarget);

    renderer.render(scene, camera);
    frames += 1;
    fpsFrames += 1;
    if (now - lastFpsTime >= 500) {
      fps = Math.round((fpsFrames * 1000) / (now - lastFpsTime));
      fpsFrames = 0;
      lastFpsTime = now;
    }

    const stillMoving =
      Math.abs(dividerValue - dividerDisplay) >= 0.0008 ||
      camera.position.distanceTo(cameraGoal) > 0.002 ||
      cameraTarget.distanceTo(lookGoal) > 0.002;

    idle = !stillMoving;
    if (stillMoving) {
      raf = window.requestAnimationFrame(tick);
    } else {
      rendering = false;
    }
  };

  const invalidate = () => {
    if (disposed || paused || raf) return;
    idle = false;
    raf = window.requestAnimationFrame(tick);
  };

  const rebuildTextures = () => {
    replaceMap(legacyMaps.front, paintLegacyPortal(locale));
    replaceMap(renovatedMaps.front, paintRenovatedPlatform(locale));
    invalidate();
  };

  resize();
  applyDividerVisuals();
  camera.position.copy(cameraGoal);
  cameraTarget.copy(lookGoal);
  camera.lookAt(cameraTarget);
  renderer.render(scene, camera);

  return {
    setDivider(value, animate = true) {
      dividerValue = clampDivider(value);
      if (!animate || reducedMotion) {
        dividerDisplay = dividerValue;
      }
      invalidate();
    },
    setLocale(next) {
      if (next === locale) return;
      locale = next;
      rebuildTextures();
    },
    setReducedMotion(value) {
      reducedMotion = value;
      invalidate();
    },
    setPaused(next) {
      paused = next;
      if (paused && raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
        rendering = false;
        idle = true;
      } else if (!paused) {
        invalidate();
      }
    },
    resize,
    dispose() {
      disposed = true;
      if (raf) window.cancelAnimationFrame(raf);
      options.canvas.removeEventListener("webglcontextlost", onLost);
      scene.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          for (const material of materials) {
            const std = material as MeshStandardMaterial;
            std.map?.dispose();
            material.dispose();
          }
        }
      });
      renderer.dispose();
    },
    getPerf() {
      const info = renderer.info;
      return {
        drawCalls: info.render.calls,
        triangles: info.render.triangles,
        textures: info.memory.textures,
        geometries: info.memory.geometries,
        fps,
        frames,
        idle,
        dpr: renderer.getPixelRatio(),
        textureMemoryBytes: estimateTextureMemory(),
        rendering,
      };
    },
    loseContext() {
      renderer.forceContextLoss();
    },
  };
}

function makeSheetMaterials(
  canvas: HTMLCanvasElement,
  clippingPlanes: Plane[],
  edge: string,
): { front: MeshStandardMaterial; all: MeshStandardMaterial[] } {
  const map = makeTexture(canvas);
  const front = new MeshStandardMaterial({
    map,
    roughness: 0.62,
    metalness: 0.04,
    clippingPlanes,
    clipShadows: true,
  });
  const side = new MeshStandardMaterial({
    color: edge,
    roughness: 0.7,
    metalness: 0.04,
    clippingPlanes,
  });
  const back = new MeshStandardMaterial({
    color: "#f0e9d6",
    roughness: 0.8,
    metalness: 0.02,
    clippingPlanes,
    side: DoubleSide,
  });
  return { front, all: [side, side, side, side, front, back] };
}

function makeSheet(materials: MeshStandardMaterial[]): Mesh {
  return new Mesh(new BoxGeometry(SHEET_WIDTH, SHEET_HEIGHT, SHEET_DEPTH), materials);
}

function makeTexture(canvas: HTMLCanvasElement): CanvasTexture {
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearFilter;
  texture.magFilter = LinearFilter;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function replaceMap(material: MeshStandardMaterial, canvas: HTMLCanvasElement): void {
  material.map?.dispose();
  material.map = makeTexture(canvas);
  material.needsUpdate = true;
}

function estimateTextureMemory(): number {
  // Two 1280×800 RGBA canvases, no mipmaps.
  return 1280 * 800 * 4 * 2;
}

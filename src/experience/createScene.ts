import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  LinearFilter,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import type { Locale } from "@/i18n";
import { paintFactCard, paintLegacyFace, paintPdfBadge, paintRenovatedFace } from "@/experience/paint";
import type { SceneState } from "@/experience/machine";
import { loadSpikeFonts } from "@/spike/three/fonts";

export interface ExperiencePerf {
  drawCalls: number;
  fps: number;
  frames: number;
  idle: boolean;
  dpr: number;
  rendering: boolean;
}

export interface SceneHandle {
  setState: (state: SceneState) => void;
  setPointer: (x: number, y: number) => void;
  setPaused: (paused: boolean) => void;
  resize: () => void;
  dispose: () => void;
  getPerf: () => ExperiencePerf;
  loseContext: () => void;
}

export async function createExperienceScene(options: {
  canvas: HTMLCanvasElement;
  locale: Locale;
  onContextLost: () => void;
}): Promise<SceneHandle> {
  await loadSpikeFonts();

  const renderer = new WebGLRenderer({
    canvas: options.canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
    preserveDrawingBuffer: true,
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(new Color("#e9dfc8"), 1);

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 50);
  const cameraPos = new Vector3(0, 1.8, 8.4);
  const cameraGoal = new Vector3();
  const look = new Vector3(0, 0.1, 0);
  const lookGoal = new Vector3();

  const hemi = new HemisphereLight("#f8f3e6", "#6d675c", 0.45);
  const key = new DirectionalLight("#d9d3c4", 0.7);
  key.position.set(2.2, 3.4, 3.6);
  const fill = new DirectionalLight("#7fd8c2", 0.08);
  fill.position.set(-2.4, 1.2, 1.6);
  scene.add(new AmbientLight("#cfc6b4", 0.35), hemi, key, fill);

  const ground = new Mesh(
    new PlaneGeometry(16, 16),
    new MeshStandardMaterial({ color: "#ddd2ba", roughness: 0.94 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.35;
  scene.add(ground);

  const world = new Group();
  scene.add(world);

  let locale = options.locale;
  const legacyMap = makeTexture(paintLegacyFace(locale));
  const renovatedMap = makeTexture(paintRenovatedFace(locale));
  const factMap = makeTexture(paintFactCard(locale));

  const legacy = makeSheet(legacyMap, "#b7b3aa");
  legacy.position.set(-1.55, 0.05, 0);
  const renovated = makeSheet(renovatedMap, "#0b6655");
  renovated.position.set(1.55, 0.05, 0);
  world.add(legacy, renovated);

  const panels = Array.from({ length: 5 }, (_, i) => {
    const panel = new Mesh(
      new BoxGeometry(0.72, 0.42, 0.03),
      new MeshStandardMaterial({
        color: i % 2 ? "#9aa0a6" : "#8b9198",
        roughness: 0.7,
        transparent: true,
      }),
    );
    panel.position.set(-1.55, 0.55 - i * 0.08, 0.08 + i * 0.03);
    world.add(panel);
    return panel;
  });

  const pdfMap = makeTexture(paintPdfBadge());
  const pdf = new Mesh(
    new BoxGeometry(0.28, 0.36, 0.02),
    new MeshStandardMaterial({ map: pdfMap, color: "#ffffff", roughness: 0.55 }),
  );
  pdf.position.set(-1.95, -0.55, 0.1);
  world.add(pdf);

  const deadline = new Mesh(
    new BoxGeometry(0.7, 0.38, 0.03),
    new MeshStandardMaterial({ color: "#fbf8f0", roughness: 0.5 }),
  );
  deadline.position.set(1.7, -0.15, 0.12);
  world.add(deadline);

  const spinner = new Mesh(
    new TorusGeometry(0.09, 0.018, 10, 28),
    new MeshStandardMaterial({ color: "#6d7680", roughness: 0.4 }),
  );
  spinner.position.set(-1.15, -0.72, 0.12);
  world.add(spinner);

  const perfBar = new Mesh(
    new BoxGeometry(0.52, 0.045, 0.02),
    new MeshStandardMaterial({ color: "#0b6655", roughness: 0.45 }),
  );
  perfBar.position.set(-1.15, -0.72, 0.12);
  world.add(perfBar);

  const divider = new Mesh(
    new BoxGeometry(0.025, 2.15, 0.08),
    new MeshStandardMaterial({ color: "#c9a227", roughness: 0.32, metalness: 0.35, emissive: "#c9a227", emissiveIntensity: 0.18 }),
  );
  const handle = new Mesh(
    new SphereGeometry(0.09, 16, 16),
    new MeshStandardMaterial({ color: "#f8f3e6", roughness: 0.4 }),
  );
  world.add(divider, handle);

  const seam = new Mesh(
    new PlaneGeometry(0.04, 2.2),
    new MeshStandardMaterial({ color: "#f8f3e6", emissive: "#f3e2a0", emissiveIntensity: 0.8, transparent: true, opacity: 0.55 }),
  );
  world.add(seam);

  const orbs = ["#0b6655", "#c9a227", "#084f42"].map((color, i) => {
    const orb = new Mesh(
      new SphereGeometry(0.11, 18, 18),
      new MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.12, emissive: color, emissiveIntensity: 0.22 }),
    );
    orb.position.set(-0.4 + i * 0.4, -1.05, 0.7);
    world.add(orb);
    return orb;
  });

  const factCard = new Mesh(
    new PlaneGeometry(0.95, 0.54),
    new MeshStandardMaterial({ map: factMap, roughness: 0.55 }),
  );
  factCard.position.set(0.15, 0.15, 0.55);
  factCard.visible = false;
  world.add(factCard);

  let state: SceneState | null = null;
  let paused = false;
  let disposed = false;
  let raf = 0;
  let frames = 0;
  let fps = 0;
  let fpsFrames = 0;
  let lastFps = performance.now();
  let rendering = false;
  let pointerX = 0;
  let pointerY = 0;
  let last = performance.now();

  const onLost = (event: Event) => {
    event.preventDefault();
    options.onContextLost();
  };
  options.canvas.addEventListener("webglcontextlost", onLost);

  const resize = () => {
    const parent = options.canvas.parentElement;
    const width = parent?.clientWidth || 960;
    const height = parent?.clientHeight || 540;
    const mobile = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.75 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
    invalidate();
  };

  const applyState = (now: number) => {
    if (!state) return;
    const d = state.divider;
    const mobile = window.innerWidth < 768;
    const arrival = state.phase === "arrival" ? Math.min(1, state.arrivalMs / 3200) : 1;
    const turn = state.languageProgress;
    const yawTurn = turn < 1 ? Math.sin(turn * Math.PI) * 0.55 : 0;

    hemi.intensity = 0.38 + d * 0.28;
    key.intensity = 0.55 + d * 0.7;
    key.color.set(d > 0.5 ? "#fff6e4" : "#d9d3c4");
    fill.intensity = 0.06 + d * 0.2;

    panels.forEach((panel, i) => {
      const unfold = d;
      panel.position.x = -1.55 + unfold * 0.18;
      panel.position.y = 0.55 - i * (0.08 + unfold * 0.16);
      panel.position.z = 0.08 + i * 0.03 * (1 - unfold);
      panel.rotation.z = (1 - unfold) * (i - 2) * 0.04;
      panel.material.opacity = 1 - unfold * 0.85;
      panel.material.transparent = unfold > 0.05;
    });

    pdf.position.set(-1.95 + d * 3.4, -0.55 + d * 0.4, 0.1);
    pdf.scale.setScalar(1 - d * 0.55);
    pdf.visible = d < 0.92;
    deadline.position.set(1.15 + d * 0.55, -0.15, 0.12);
    deadline.visible = d > 0.2;
    spinner.rotation.z = state.reducedMotion ? 0.4 : now / 280;
    spinner.scale.setScalar(Math.max(0.15, 1 - d * 0.85));
    spinner.visible = d < 0.88;
    (spinner.material as MeshStandardMaterial).color.set(d > 0.7 ? "#0b6655" : "#6d7680");
    perfBar.scale.set(0.25 + d * 0.75, 1, 1);
    perfBar.visible = d > 0.35;
    perfBar.position.set(-1.15 + d * 2.4, -0.72 + d * 0.18, 0.14);

    const dividerX = (d - 0.5) * 2.4;
    divider.position.set(dividerX, 0.05, 0.2);
    handle.position.set(dividerX, 0.05, 0.28);
    seam.position.set(dividerX, 0.05, 0.18);
    seam.material.opacity = 0.25 + d * 0.45;

    const parked = state.reducedMotion || state.act2Beat === 0 || state.phase === "act2-paused";
    orbs.forEach((orb, i) => {
      const active = !parked && state!.act2Beat > 0;
      const beat = state!.act2Beat;
      const targetX = active
        ? beat === 1
          ? -1.35 + i * 0.18
          : beat === 2
            ? -0.15 + i * 0.22
            : beat === 3
              ? 0.85 + i * 0.16
              : 1.35 + i * 0.14
        : -0.55 + i * 0.38;
      orb.position.set(
        targetX,
        active ? 0.72 + Math.sin(now / 500 + i) * 0.04 : -1.08,
        active ? 0.92 : 0.7,
      );
      orb.visible = true;
      orb.scale.setScalar(active && i === Math.min(2, Math.max(0, beat - 1)) ? 1.18 : 1);
    });
    factCard.visible = state.act2Beat >= 2;
    factCard.position.set(0.2, 0.28, 0.62);

    world.rotation.y = yawTurn * (state.locale === "ar" ? -1 : 1);

    const halfFov = Math.tan((camera.fov * Math.PI) / 360);
    const fitZ = 3.12 / Math.max(0.18, halfFov * camera.aspect);
    const dolly = Math.max(mobile ? 8.8 : 6.5, fitZ) + (1 - arrival) * 1.8;
    const drift =
      !state.reducedMotion && state.idleMs >= 8000 && state.phase !== "dragging"
        ? Math.sin(now / 4200) * 0.1
        : 0;
    cameraGoal.set(
      Math.sin(-0.38 + d * 0.16 + yawTurn) * (dolly * 0.55) + pointerX * 0.12 + drift,
      (mobile ? 1.85 : 1.42) + pointerY * 0.08,
      Math.cos(-0.38 + d * 0.16) * dolly,
    );
    lookGoal.set((d - 0.5) * 0.25, mobile ? -0.08 : 0.02, 0);
  };

  const tick = (now: number) => {
    raf = 0;
    if (disposed || paused) {
      rendering = false;
      return;
    }
    rendering = true;
    const dt = now - last;
    last = now;
    applyState(now);
    const ease = state?.reducedMotion ? 1 : 0.08;
    cameraPos.lerp(cameraGoal, ease);
    look.lerp(lookGoal, ease);
    camera.position.copy(cameraPos);
    camera.lookAt(look);
    renderer.render(scene, camera);
    frames += 1;
    fpsFrames += 1;
    if (now - lastFps >= 500) {
      fps = Math.round((fpsFrames * 1000) / (now - lastFps));
      fpsFrames = 0;
      lastFps = now;
    }
    const moving =
      cameraPos.distanceTo(cameraGoal) > 0.01 ||
      look.distanceTo(lookGoal) > 0.01 ||
      (state != null &&
        (state.phase === "arrival" ||
          state.phase === "attract" ||
          state.phase === "act2" ||
          state.phase === "dragging" ||
          state.phase === "snapping" ||
          state.phase === "language-switch" ||
          (!state.reducedMotion && state.idleMs >= 8000)));
    if (moving) raf = requestAnimationFrame(tick);
    else rendering = false;
    void dt;
  };

  const invalidate = () => {
    if (disposed || paused || raf) return;
    raf = requestAnimationFrame(tick);
  };

  const rebuild = () => {
    replaceMap(legacy, paintLegacyFace(locale));
    replaceMap(renovated, paintRenovatedFace(locale));
    const mat = factCard.material as MeshStandardMaterial;
    mat.map?.dispose();
    mat.map = makeTexture(paintFactCard(locale));
    mat.needsUpdate = true;
  };

  resize();
  camera.position.copy(cameraPos);
  camera.lookAt(look);
  renderer.render(scene, camera);

  return {
    setState(next) {
      state = next;
      const readyToSwap = next.reducedMotion || next.languageProgress >= 0.5;
      if (next.locale !== locale && readyToSwap) {
        locale = next.locale;
        rebuild();
      }
      invalidate();
    },
    setPointer(x, y) {
      pointerX = x;
      pointerY = y;
      if (state && !state.reducedMotion) invalidate();
    },
    setPaused(next) {
      paused = next;
      if (paused && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
        rendering = false;
      } else if (!paused) invalidate();
    },
    resize,
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      options.canvas.removeEventListener("webglcontextlost", onLost);
      scene.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            const std = material as MeshStandardMaterial;
            std.map?.dispose();
            material.dispose();
          });
        }
      });
      renderer.dispose();
    },
    getPerf() {
      return {
        drawCalls: renderer.info.render.calls,
        fps,
        frames,
        idle: !rendering,
        dpr: renderer.getPixelRatio(),
        rendering,
      };
    },
    loseContext() {
      renderer.forceContextLoss();
    },
  };
}

function makeSheet(map: CanvasTexture, edge: string): Mesh {
  const front = new MeshStandardMaterial({ map, roughness: 0.58, metalness: 0.04 });
  const side = new MeshStandardMaterial({ color: edge, roughness: 0.7 });
  return new Mesh(new BoxGeometry(2.35, 1.56, 0.05), [side, side, side, side, front, side]);
}

function makeTexture(canvas: HTMLCanvasElement): CanvasTexture {
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearFilter;
  texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function replaceMap(mesh: Mesh, canvas: HTMLCanvasElement): void {
  const materials = mesh.material as MeshStandardMaterial[];
  const front = materials[4];
  if (!front) return;
  front.map?.dispose();
  front.map = makeTexture(canvas);
  front.needsUpdate = true;
}

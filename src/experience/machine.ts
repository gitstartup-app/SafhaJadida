import type { Locale } from "@/i18n";
import { clampDivider, nearestSnapPoint, snapDivider } from "@/spike/three/divider";

export type ScenePhase =
  | "arrival"
  | "attract"
  | "idle"
  | "dragging"
  | "snapping"
  | "act2"
  | "act2-paused"
  | "completed"
  | "language-switch"
  | "reduced"
  | "fallback";

export interface SceneState {
  phase: ScenePhase;
  divider: number;
  dividerTarget: number;
  locale: Locale;
  languageFrom: Locale;
  languageProgress: number;
  act2Beat: 0 | 1 | 2 | 3 | 4;
  act2Elapsed: number;
  reducedMotion: boolean;
  userControlled: boolean;
  idleMs: number;
  hintVisible: boolean;
  arrivalMs: number;
  attractMs: number;
}

export const ARRIVAL_MS = 3200;
export const ATTRACT_DIVIDER_MS = 7800;
export const ACT2_BEAT_MS = 3200;
export const HINT_MS = 6000;
export const DRIFT_MS = 8000;

export function createSceneState(locale: Locale, reducedMotion: boolean): SceneState {
  return {
    phase: reducedMotion ? "reduced" : "arrival",
    divider: reducedMotion ? 0.5 : 0.08,
    dividerTarget: reducedMotion ? 0.5 : 0.08,
    locale,
    languageFrom: locale,
    languageProgress: 1,
    act2Beat: 0,
    act2Elapsed: 0,
    reducedMotion,
    userControlled: false,
    idleMs: 0,
    hintVisible: false,
    arrivalMs: 0,
    attractMs: 0,
  };
}

export function interrupt(state: SceneState): SceneState {
  if (state.phase === "fallback") return state;
  return {
    ...state,
    userControlled: true,
    hintVisible: false,
    idleMs: 0,
    phase:
      state.phase === "act2"
        ? "act2-paused"
        : state.reducedMotion
          ? "reduced"
          : state.phase === "language-switch"
            ? "language-switch"
            : "idle",
  };
}

export function startDrag(state: SceneState): SceneState {
  if (state.phase === "fallback") return state;
  return {
    ...interrupt(state),
    phase: "dragging",
  };
}

export function moveDivider(state: SceneState, value: number): SceneState {
  if (state.phase === "fallback") return state;
  const divider = clampDivider(value);
  return {
    ...state,
    divider,
    dividerTarget: divider,
    phase: "dragging",
    userControlled: true,
    hintVisible: false,
    idleMs: 0,
  };
}

export function endDrag(state: SceneState): SceneState {
  if (state.phase !== "dragging") return state;
  const snapped = snapDivider(state.divider, 0.1);
  const magnetic = nearestSnapPoint(state.divider);
  const target = Math.abs(state.divider - magnetic) <= 0.1 ? magnetic : snapped;
  return {
    ...state,
    dividerTarget: target,
    phase: state.reducedMotion ? "reduced" : "snapping",
  };
}

export function watchAgents(state: SceneState): SceneState {
  if (state.phase === "fallback") return state;
  if (state.reducedMotion) {
    const nextBeat = Math.min(4, Math.max(1, state.act2Beat + 1)) as 1 | 2 | 3 | 4;
    return {
      ...state,
      divider: 1,
      dividerTarget: 1,
      phase: nextBeat >= 4 ? "completed" : "reduced",
      act2Beat: nextBeat,
      act2Elapsed: 0,
      userControlled: true,
      hintVisible: false,
    };
  }
  if (state.phase === "act2-paused") {
    return {
      ...state,
      phase: "act2",
      userControlled: true,
      hintVisible: false,
      idleMs: 0,
    };
  }
  return {
    ...state,
    dividerTarget: Math.max(state.divider, 0.92),
    phase: "act2",
    act2Beat: state.phase === "completed" || state.act2Beat === 0 ? 1 : state.act2Beat,
    act2Elapsed: 0,
    userControlled: true,
    hintVisible: false,
  };
}

export function resumeAct2(state: SceneState): SceneState {
  if (state.phase !== "act2-paused" || state.reducedMotion) return state;
  return {
    ...state,
    phase: "act2",
    idleMs: 0,
    hintVisible: false,
  };
}

export function replayAct2(state: SceneState): SceneState {
  return watchAgents({
    ...state,
    phase: state.reducedMotion ? "reduced" : "idle",
    act2Beat: 0,
    act2Elapsed: 0,
  });
}

export function setLocale(state: SceneState, locale: Locale): SceneState {
  if (locale === state.locale && state.languageProgress >= 1) return state;
  return {
    ...state,
    languageFrom: state.locale,
    locale,
    languageProgress: state.reducedMotion ? 1 : 0,
    phase: state.reducedMotion ? state.phase : "language-switch",
    idleMs: 0,
  };
}

export function setReducedMotion(state: SceneState, reducedMotion: boolean): SceneState {
  return {
    ...state,
    reducedMotion,
    phase: reducedMotion ? "reduced" : state.phase === "reduced" ? "idle" : state.phase,
    languageProgress: reducedMotion ? 1 : state.languageProgress,
  };
}

export function tick(state: SceneState, dtMs: number): SceneState {
  if (state.phase === "fallback") return state;

  const next = { ...state };
  const ease = next.reducedMotion ? 1 : 1 - Math.pow(0.001, dtMs / 180);

  if (next.phase !== "dragging") {
    next.divider += (next.dividerTarget - next.divider) * ease;
    if (Math.abs(next.dividerTarget - next.divider) < 0.002) {
      next.divider = next.dividerTarget;
    }
  }

  if (next.languageProgress < 1) {
    next.languageProgress = Math.min(1, next.languageProgress + dtMs / (next.reducedMotion ? 1 : 900));
    if (next.languageProgress >= 1 && next.phase === "language-switch") {
      if (next.act2Beat > 0 && next.act2Beat < 4 && !next.reducedMotion) next.phase = "act2";
      else if (next.act2Beat >= 4) next.phase = "completed";
      else next.phase = next.userControlled ? "idle" : next.reducedMotion ? "reduced" : "idle";
    }
  }

  if (next.phase === "arrival") {
    next.arrivalMs += dtMs;
    next.dividerTarget = 0.08;
    if (next.arrivalMs >= ARRIVAL_MS) {
      next.phase = next.userControlled ? "idle" : "attract";
    }
    return next;
  }

  if (next.phase === "attract" && !next.userControlled && !next.reducedMotion) {
    next.attractMs += dtMs;
    const t = Math.min(1, next.attractMs / ATTRACT_DIVIDER_MS);
    next.dividerTarget = 0.08 + t * 0.92;
    if (t >= 1) {
      next.phase = "act2";
      next.act2Beat = 1;
      next.act2Elapsed = 0;
    }
    return next;
  }

  if (next.phase === "snapping" && next.divider === next.dividerTarget) {
    next.phase = next.divider >= 0.85 && !next.reducedMotion ? "act2" : "idle";
    if (next.phase === "act2" && next.act2Beat === 0) {
      next.act2Beat = 1;
      next.act2Elapsed = 0;
    }
  }

  if (next.phase === "act2") {
    next.act2Elapsed += dtMs;
    if (next.act2Elapsed >= ACT2_BEAT_MS) {
      next.act2Elapsed = 0;
      if (next.act2Beat >= 4) {
        next.phase = "completed";
        next.act2Beat = 4;
      } else {
        next.act2Beat = (next.act2Beat + 1) as 1 | 2 | 3 | 4;
      }
    }
    return next;
  }

  if (next.phase === "idle" || next.phase === "completed" || next.phase === "reduced" || next.phase === "act2-paused") {
    next.idleMs += dtMs;
    next.hintVisible =
      !next.reducedMotion &&
      next.divider >= 0.5 &&
      next.divider < 0.85 &&
      next.idleMs >= HINT_MS &&
      next.phase !== "act2-paused";
  }

  if (
    next.phase === "idle" &&
    next.divider >= 0.85 &&
    !next.userControlled &&
    !next.reducedMotion
  ) {
    next.phase = "act2";
    next.act2Beat = 1;
    next.act2Elapsed = 0;
  }

  return next;
}

export function needsAnimation(state: SceneState, drifting: boolean): boolean {
  if (state.phase === "fallback") return false;
  if (state.reducedMotion && state.phase !== "language-switch") {
    return state.divider !== state.dividerTarget;
  }
  if (state.phase === "arrival" || state.phase === "attract" || state.phase === "act2") return true;
  if (state.phase === "snapping" || state.phase === "language-switch" || state.phase === "dragging") {
    return true;
  }
  if (Math.abs(state.dividerTarget - state.divider) > 0.002) return true;
  return drifting;
}

export function interpolateMetric(before: number, after: number, divider: number): number {
  return before + (after - before) * clampDivider(divider);
}

"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { useLocale } from "@/context/LocaleContext";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { TransformationPreviewSection } from "@/components/sections/TransformationPreviewSection";
import { MBA_SPECIMEN } from "@/experience/facts";
import { isThreeHeroEnabled } from "@/experience/flag";
import { ar } from "@/i18n/ar";
import { en } from "@/i18n/en";
import {
  ACT2_BEAT_MS,
  createSceneState,
  DRIFT_MS,
  endDrag,
  interrupt,
  moveDivider,
  needsAnimation,
  replayAct2,
  resumeAct2,
  setLocale as setSceneLocale,
  setReducedMotion as setSceneReducedMotion,
  startDrag,
  tick,
  watchAgents,
  type SceneState,
} from "@/experience/machine";
import { dividerFromClientX } from "@/spike/three/divider";
import type { ExperiencePerf, SceneHandle } from "@/experience/ExperienceCanvas";
import type { Locale } from "@/i18n";

const ExperienceCanvas = dynamic(
  () => import("@/experience/ExperienceCanvas").then((mod) => mod.ExperienceCanvas),
  { ssr: false, loading: () => null },
);

type FallbackReason = "webgl" | "context-lost" | null;

declare global {
  interface Window {
    __SAFHA_EXPERIENCE__?: {
      getState: () => SceneState;
      getPerf: () => ExperiencePerf | null;
      loseContext: () => void;
      setDivider: (value: number) => void;
    };
  }
}

function isolated(text: string) {
  return <IsolateLatin text={text} enabled={/[\u0600-\u06FF]/.test(text)} />;
}

function webglAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

export function HeroExperience() {
  const { locale } = useLocale();
  const [sceneLocale, setSceneLocaleState] = useState<Locale>(locale);
  const copy = sceneLocale === "ar" ? ar.experience : en.experience;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const handleRef = useRef<SceneHandle | null>(null);
  const [enabled, setEnabled] = useState(true);
  const [state, setState] = useState<SceneState>(() => createSceneState(locale, false));
  const stateRef = useRef(state);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const [fallback, setFallback] = useState<FallbackReason>(null);
  const [manualReduced, setManualReduced] = useState(false);
  const [systemReduced, setSystemReduced] = useState(false);
  const [showSlider, setShowSlider] = useState(false);
  const draggingRef = useRef(false);
  const reduced = manualReduced || systemReduced;
  stateRef.current = state;

  useEffect(() => {
    setEnabled(isThreeHeroEnabled(window.location.search));
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setSystemReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    setState((current) => setSceneReducedMotion(current, reduced));
  }, [reduced]);

  useEffect(() => {
    setSceneLocaleState(locale);
    setState((current) => setSceneLocale(current, locale));
  }, [locale]);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        setInView(visible);
        if (visible) setShouldLoad(true);
      },
      { rootMargin: "200px 0px", threshold: 0.05 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!webglAvailable()) setFallback("webgl");
  }, []);

  const paused = !inView || tabHidden || fallback !== null;
  const showScene = enabled && shouldLoad && fallback === null;

  useEffect(() => {
    if (!showScene || paused) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      setState((current) => tick(current, dt));
      raf = requestAnimationFrame(loop);
    };
    const idleTimer = window.setInterval(() => {
      setState((current) => {
        if (needsAnimation(current, !current.reducedMotion && current.idleMs >= DRIFT_MS) || draggingRef.current) {
          return current;
        }
        return tick(current, 250);
      });
    }, 250);
    raf = requestAnimationFrame(loop);
    const stopper = window.setInterval(() => {
      const current = stateRef.current;
      const drifting = !current.reducedMotion && current.idleMs >= DRIFT_MS;
      if (!needsAnimation(current, drifting) && !draggingRef.current && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if ((needsAnimation(current, drifting) || draggingRef.current) && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    }, 250);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(idleTimer);
      window.clearInterval(stopper);
    };
  }, [paused, showScene]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (fallback) return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Synthetic pointers may not be capturable.
    }
    draggingRef.current = true;
    const rect = event.currentTarget.getBoundingClientRect();
    setState((current) => moveDivider(startDrag(current), dividerFromClientX(event.clientX, rect)));
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    handleRef.current?.setPointer(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -(((event.clientY - rect.top) / rect.height) * 2 - 1),
    );
    if (!draggingRef.current) return;
    setState((current) => moveDivider(current, dividerFromClientX(event.clientX, rect)));
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore capture release failures.
    }
    draggingRef.current = false;
    setState((current) => endDrag(current));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.5 : 0.05;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      setState((current) => nudgeDivider(current, current.divider - step, event.shiftKey));
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      setState((current) => nudgeDivider(current, current.divider + step, event.shiftKey));
    } else if (event.key === "Home") {
      event.preventDefault();
      setState((current) => endDrag(moveDivider(startDrag(current), 0)));
    } else if (event.key === "End") {
      event.preventDefault();
      setState((current) => endDrag(moveDivider(startDrag(current), 1)));
    }
  };

  const onReady = useCallback((handle: SceneHandle) => {
    handleRef.current = handle;
  }, []);

  useEffect(() => {
    window.__SAFHA_EXPERIENCE__ = {
      getState: () => stateRef.current,
      getPerf: () => handleRef.current?.getPerf() ?? null,
      loseContext: () => handleRef.current?.loseContext(),
      setDivider: (value) => setState((current) => endDrag(moveDivider(startDrag(current), value))),
    };
    return () => {
      delete window.__SAFHA_EXPERIENCE__;
    };
  }, []);

  const percent = Math.round(state.divider * 100);
  const caption = useMemo(() => {
    if (state.languageProgress < 1 || state.phase === "language-switch" || state.languageFrom !== state.locale) {
      if (state.act2Beat === 0 || state.phase === "language-switch" || state.languageProgress < 1) {
        return copy.parityCaption;
      }
    }
    if (state.act2Beat === 2) return copy.factsCaption;
    if (state.act2Beat === 3) return copy.tourCaption;
    if (state.act2Beat === 4) return copy.teacherCaption;
    return copy.specimenNote;
  }, [copy, state.act2Beat, state.languageFrom, state.languageProgress, state.locale, state.phase]);

  if (!enabled || fallback) {
    return (
      <div className="mt-10">
        {fallback ? (
          <p className="mb-4 text-[0.9rem] text-[var(--color-ink-secondary)]">
            {copy.fallbackTitle} {copy.fallbackBody}
          </p>
        ) : null}
        <TransformationPreviewSection embedded />
      </div>
    );
  }

  return (
    <div className="mt-10">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <p className="max-w-[46ch] text-[1.05rem] font-medium text-[var(--color-ink)]">
          {isolated(copy.overlayHeadline)}
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="min-h-11 border border-[var(--color-rule-strong)] px-3 text-[0.8rem]" onClick={() => setState((current) => watchAgents(current))}>
            {copy.watchAgents}
          </button>
          <button type="button" className="min-h-11 border border-[var(--color-rule-strong)] px-3 text-[0.8rem]" onClick={() => setState((current) => replayAct2(current))}>
            {copy.replay}
          </button>
          <button
            type="button"
            className="min-h-11 border border-[var(--color-rule-strong)] px-3 text-[0.8rem]"
            onClick={() =>
              setState((current) => (current.phase === "act2-paused" ? resumeAct2(current) : interrupt(current)))
            }
          >
            {state.phase === "act2-paused" ? copy.resume : copy.pause}
          </button>
          <button
            type="button"
            className="min-h-11 border border-[var(--color-rule-strong)] px-3 text-[0.8rem]"
            onClick={() => {
              const next = sceneLocale === "ar" ? "en" : "ar";
              setSceneLocaleState(next);
              setState((current) => setSceneLocale(current, next));
            }}
          >
            {sceneLocale === "ar" ? "English" : "العربية"}
          </button>
          <button
            type="button"
            aria-pressed={reduced}
            className="min-h-11 border border-[var(--color-rule-strong)] px-3 text-[0.8rem]"
            onClick={() => setManualReduced((value) => !value)}
          >
            {copy.reducedMotion}
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative aspect-[4/5] w-full overflow-hidden border border-[var(--color-rule-strong)] bg-[#e9dfc8] sm:aspect-[16/10]"
        style={{ minHeight: 420 }}
      >
        {showScene ? (
          <ExperienceCanvas
            state={{ ...state, locale: sceneLocale }}
            paused={paused}
            onContextLost={() => setFallback("context-lost")}
            onReady={onReady}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[0.9rem] text-[var(--color-ink-muted)]">
            {copy.loading}
          </div>
        )}

        <div
          role="slider"
          tabIndex={0}
          aria-label={copy.sliderAria}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-valuetext={`${percent}%`}
          className="absolute inset-0 z-10 cursor-ew-resize touch-none outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[rgba(20,32,43,0.55)] to-transparent p-4 text-[var(--color-paper)]">
          <p className="text-[0.78rem] opacity-80">{isolated(copy.specimenNote)}</p>
          <p className="mt-1 max-w-[52ch] text-[0.95rem]">{isolated(caption)}</p>
          {state.hintVisible ? <p className="mt-2 text-[0.85rem] text-[var(--color-gold)]">{copy.dragHint}</p> : null}
          {state.languageProgress >= 1 && state.languageFrom !== state.locale ? (
            <p className="mt-2 text-[0.8rem] text-[var(--color-mint)]">{copy.parityBadge}</p>
          ) : null}
        </div>

        {state.act2Beat >= 1 ? (
          <div
            className="pointer-events-none absolute inset-x-4 top-4 z-20 max-w-md border border-[var(--color-rule-strong)] bg-[rgba(248,243,230,0.94)] p-3 text-[var(--color-ink)] shadow-sm"
            dir={sceneLocale === "ar" ? "rtl" : "ltr"}
            lang={sceneLocale}
          >
            <p className="text-[0.7rem] text-[var(--color-ink-muted)]">{isolated(copy.specimenNote)}</p>
            {state.act2Beat === 1 ? (
              <p className="mt-2 text-[1.02rem]">
                {typedQuestion(copy.studentQuestion, state, reduced)}
              </p>
            ) : null}
            {state.act2Beat === 2 ? (
              <div className="mt-2 grid gap-1 text-[0.86rem]">
                <p>{sceneLocale === "ar" ? MBA_SPECIMEN.institutionAr : MBA_SPECIMEN.institutionEn}</p>
                <p>{sceneLocale === "ar" ? MBA_SPECIMEN.amountAr : MBA_SPECIMEN.amountEn}</p>
                <p>{sceneLocale === "ar" ? MBA_SPECIMEN.vatAr : MBA_SPECIMEN.vatEn}</p>
                <p>{sceneLocale === "ar" ? MBA_SPECIMEN.yearAr : MBA_SPECIMEN.yearEn}</p>
                <p>{sceneLocale === "ar" ? MBA_SPECIMEN.sourceAr : MBA_SPECIMEN.sourceEn}</p>
                <p>{sceneLocale === "ar" ? MBA_SPECIMEN.verifiedAr : MBA_SPECIMEN.verifiedEn}</p>
                <p className="text-[var(--color-teal)]">{isolated(copy.inventLine)}</p>
              </div>
            ) : null}
            {state.act2Beat === 3 ? (
              <div className="mt-2 text-[0.86rem]">
                <p className="font-medium">{isolated(copy.tourCta)}</p>
                <p className="mt-1 text-[var(--color-ink-muted)]">{isolated(copy.calendarTitle)}</p>
                <p className="mt-2 border border-[var(--color-gold)] px-2 py-1">{isolated(copy.slotAvailable)}</p>
                <p className="mt-2 text-[var(--color-teal)]">{isolated(copy.confirmation)}</p>
              </div>
            ) : null}
            {state.act2Beat === 4 ? (
              <div className="mt-2 text-[0.86rem]">
                <p className="font-medium">{isolated(copy.approvedFolder)}</p>
                <p className="mt-1">{isolated(copy.draftLine)}</p>
                <p className="mt-1 underline decoration-[var(--color-gold)]">{isolated(copy.editedLine)}</p>
                <p className="mt-2 font-medium text-[var(--color-teal)]">{copy.approve}</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {copy.metrics.map((metric) => (
          <div key={metric.label} className="border border-[var(--color-rule-light)] bg-[var(--color-paper-elevated)] p-3">
            <dt className="text-[0.75rem] text-[var(--color-ink-muted)]">{isolated(metric.label)}</dt>
            <dd className="mt-1 text-[0.95rem] font-medium">
              <bdi>{metric.before}</bdi>
              <span aria-hidden="true" className="mx-2 text-[var(--color-gold)]">→</span>
              <bdi>{interpolateLabel(metric.before, metric.after, state.divider)}</bdi>
            </dd>
          </div>
        ))}
      </dl>

      {state.act2Beat >= 1 ? (
        <div className="mt-4 border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] p-4">
          <p className="text-[0.75rem] text-[var(--color-ink-muted)]">{isolated(copy.specimenNote)}</p>
          {state.act2Beat >= 1 ? (
            <p className="mt-2 text-[1.05rem]" dir={sceneLocale === "ar" ? "rtl" : "ltr"} lang={sceneLocale}>
              {copy.studentQuestion}
            </p>
          ) : null}
          {state.act2Beat >= 2 ? (
            <div className="mt-3 grid gap-2 text-[0.9rem]">
              <p>{sceneLocale === "ar" ? MBA_SPECIMEN.institutionAr : MBA_SPECIMEN.institutionEn}</p>
              <p>{sceneLocale === "ar" ? MBA_SPECIMEN.amountAr : MBA_SPECIMEN.amountEn}</p>
              <p>{sceneLocale === "ar" ? MBA_SPECIMEN.vatAr : MBA_SPECIMEN.vatEn}</p>
              <p>{sceneLocale === "ar" ? MBA_SPECIMEN.yearAr : MBA_SPECIMEN.yearEn}</p>
              <p>{sceneLocale === "ar" ? MBA_SPECIMEN.sourceAr : MBA_SPECIMEN.sourceEn}</p>
              <p>{sceneLocale === "ar" ? MBA_SPECIMEN.verifiedAr : MBA_SPECIMEN.verifiedEn}</p>
              <p className="text-[var(--color-teal)]">{isolated(copy.inventLine)}</p>
            </div>
          ) : null}
          {state.act2Beat >= 3 ? <p className="mt-3">{isolated(copy.confirmation)}</p> : null}
          {state.act2Beat >= 4 ? (
            <div className="mt-3 text-[0.9rem]">
              <p>{isolated(copy.approvedFolder)}</p>
              <p className="mt-1">{isolated(copy.draftLine)}</p>
              <p className="mt-1">{isolated(copy.editedLine)}</p>
              <p className="mt-1 font-medium text-[var(--color-teal)]">{copy.approve}</p>
            </div>
          ) : null}
        </div>
      ) : null}

      <p className="sr-only">
        {copy.sliderAria}. {percent}%. {caption}
      </p>
      <details className="mt-6 border border-[var(--color-rule-light)] bg-[var(--color-paper-elevated)] p-4" open={showSlider} onToggle={(event) => setShowSlider(event.currentTarget.open)}>
        <summary className="cursor-pointer text-[0.9rem] font-medium">{copy.sliderFallback}</summary>
        <div className="mt-4">
          <TransformationPreviewSection embedded />
        </div>
      </details>
    </div>
  );
}

function interpolateLabel(before: string, after: string, divider: number): string {
  const start = Number.parseFloat(before);
  const end = Number.parseFloat(after);
  if (Number.isNaN(start) || Number.isNaN(end)) return divider >= 0.5 ? after : before;
  const value = start + (end - start) * divider;
  const decimals = after.includes(".") || before.includes(".") ? 1 : 0;
  const unit = after.replace(/[0-9.\s]/g, "");
  return `${value.toFixed(decimals)}${unit ? ` ${unit}` : ""}`.trim();
}

function nudgeDivider(state: SceneState, value: number, snap: boolean): SceneState {
  const moved = moveDivider(startDrag(state), value);
  if (!snap) {
    return {
      ...moved,
      phase: moved.reducedMotion ? "reduced" : "idle",
      dividerTarget: moved.divider,
    };
  }
  return endDrag(moved);
}

function typedQuestion(text: string, state: SceneState, reduced: boolean): string {
  if (reduced || state.phase !== "act2") return text;
  const count = Math.max(1, Math.ceil((state.act2Elapsed / ACT2_BEAT_MS) * text.length));
  return text.slice(0, count);
}

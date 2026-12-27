"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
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
import { ArabicProofPanel } from "@/spike/three/ArabicProofPanel";
import {
  clampDivider,
  dividerFromClientX,
  snapDivider,
} from "@/spike/three/divider";
import type { ExperienceHandle, SpikePerfSnapshot } from "@/spike/three/RenovationExperience";

const RenovationExperience = dynamic(
  () => import("@/spike/three/RenovationExperience").then((mod) => mod.RenovationExperience),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center text-[0.9rem] text-[var(--color-ink-muted)]">
        Loading renovation scene…
      </div>
    ),
  },
);

type FallbackReason = "webgl" | "context-lost" | "reduced-motion" | null;

declare global {
  interface Window {
    __SAFHA_SPIKE__?: {
      getDivider: () => number;
      setDivider: (value: number) => void;
      getPerf: () => SpikePerfSnapshot | null;
      loseContext: () => void;
      getFallback: () => FallbackReason;
    };
  }
}

export function SpikeHost() {
  const { locale, dict } = useLocale();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const handleRef = useRef<ExperienceHandle | null>(null);
  const [divider, setDivider] = useState(0.5);
  const [specimenLocale, setSpecimenLocale] = useState(locale);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [fallback, setFallback] = useState<FallbackReason>(null);
  const draggingRef = useRef(false);
  const [perf, setPerf] = useState<SpikePerfSnapshot | null>(null);

  useEffect(() => {
    setSpecimenLocale(locale);
  }, [locale]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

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
      { rootMargin: "240px 0px", threshold: 0.01 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!webglAvailable()) {
      setFallback("webgl");
    }
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPerf(handleRef.current?.getPerf() ?? null);
    }, 500);
    return () => window.clearInterval(timer);
  }, []);

  const paused = !inView || tabHidden || fallback !== null;
  const showCanvas = shouldLoad && fallback !== "webgl" && fallback !== "context-lost";

  const commitDivider = useCallback((value: number, snap = false) => {
    setDivider(snap ? snapDivider(value) : clampDivider(value));
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (fallback) return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Synthetic or already-released pointers cannot be captured.
    }
    draggingRef.current = true;
    const rect = event.currentTarget.getBoundingClientRect();
    commitDivider(dividerFromClientX(event.clientX, rect));
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || fallback) return;
    const rect = event.currentTarget.getBoundingClientRect();
    commitDivider(dividerFromClientX(event.clientX, rect));
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore capture release failures from synthetic pointer events.
    }
    draggingRef.current = false;
    setDivider((current) => snapDivider(current));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 0.5 : 0.05;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      commitDivider(divider - step, event.shiftKey);
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      commitDivider(divider + step, event.shiftKey);
    } else if (event.key === "Home") {
      event.preventDefault();
      commitDivider(0);
    } else if (event.key === "End") {
      event.preventDefault();
      commitDivider(1);
    } else if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      commitDivider(0.5);
    }
  };

  const onReady = useCallback((handle: ExperienceHandle) => {
    handleRef.current = handle;
  }, []);

  useEffect(() => {
    window.__SAFHA_SPIKE__ = {
      getDivider: () => divider,
      setDivider: (value) => commitDivider(value, true),
      getPerf: () => handleRef.current?.getPerf() ?? null,
      loseContext: () => handleRef.current?.loseContext(),
      getFallback: () => fallback,
    };
    return () => {
      delete window.__SAFHA_SPIKE__;
    };
  }, [commitDivider, divider, fallback]);

  const percent = Math.round(divider * 100);
  const fallbackCopy = useMemo(() => {
    if (fallback === "webgl") {
      return "WebGL is unavailable. The DOM comparison remains the accessible experience.";
    }
    if (fallback === "context-lost") {
      return "The WebGL context was lost. The DOM comparison remains available.";
    }
    return null;
  }, [fallback]);

  return (
    <div className="folio-container py-10">
      <p className="type-micro text-[var(--color-gold)]">Phase 3 technical spike</p>
      <h1 className="type-display-lg mt-3 max-w-[18em] text-[var(--color-ink)]">
        Old-to-new renovation scene
      </h1>
      <p className="type-lead mt-4 max-w-[62ch] text-[var(--color-ink-secondary)]">
        Isolated proof of the Three.js renovation divider, Arabic canvas shaping, loading strategy
        and fallback. The homepage still uses the DOM slider. This route is not the full narrative.
      </p>
      <p className="mt-3 text-[0.9rem]">
        <Link className="text-[var(--color-teal)] underline" href="/#hero-specimen">
          Open the existing DOM slider fallback
        </Link>
      </p>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="type-micro text-[var(--color-teal)]">Renovation divider</p>
            <p className="mt-2 max-w-[52ch] text-[0.92rem] text-[var(--color-ink-secondary)]">
              Drag, touch or use arrow keys. Snap points sit at 0%, 50% and 100%. One divider value
              drives the crease, clipping and camera.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="h-9 border border-[var(--color-rule-strong)] px-3 text-[0.8rem]"
              onClick={() => commitDivider(0)}
            >
              0% legacy
            </button>
            <button
              type="button"
              className="h-9 border border-[var(--color-rule-strong)] px-3 text-[0.8rem]"
              onClick={() => commitDivider(0.5)}
            >
              50% split
            </button>
            <button
              type="button"
              className="h-9 border border-[var(--color-rule-strong)] px-3 text-[0.8rem]"
              onClick={() => commitDivider(1)}
            >
              100% renovated
            </button>
            <button
              type="button"
              className="h-9 border border-[var(--color-rule-strong)] px-3 text-[0.8rem]"
              onClick={() => setSpecimenLocale((current) => (current === "ar" ? "en" : "ar"))}
            >
              {specimenLocale === "ar" ? "English specimen" : "Arabic specimen"}
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          className="relative mt-6 h-[420px] overflow-hidden border border-[var(--color-rule-strong)] bg-[#efe6d2] sm:h-[540px]"
          style={{ minHeight: 420 }}
        >
          {showCanvas ? (
            <RenovationExperience
              locale={specimenLocale}
              divider={divider}
              reducedMotion={reducedMotion}
              paused={paused}
              onContextLost={() => setFallback("context-lost")}
              onReady={onReady}
            />
          ) : (
            <FallbackStage reason={fallback} />
          )}

          <div
            role="slider"
            tabIndex={0}
            aria-label={dict.transformation.sliderAriaLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-valuetext={`${percent}% renovated`}
            aria-orientation="horizontal"
            className="absolute inset-0 z-10 cursor-ew-resize touch-none outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={onKeyDown}
          />
        </div>

        <div className="mt-4 border border-[var(--color-rule-light)] bg-[var(--color-paper-elevated)] p-4">
          <p className="text-[0.8rem] font-medium text-[var(--color-ink)]">
            Screen-reader and no-canvas summary
          </p>
          <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-secondary)]">
            The left or starting side is the legacy institutional portal: crowded menus, buried
            admissions links and slow files. The renovated side is the Safha Jadida website door with
            programmes, fees, deadlines and scholarships in Arabic and English. Divider position:{" "}
            {percent}%. Reduced motion is {reducedMotion ? "on" : "off"}.
          </p>
          {fallbackCopy ? (
            <p className="mt-2 text-[0.9rem] text-[var(--color-signal-critical)]">{fallbackCopy}</p>
          ) : null}
        </div>
      </section>

      <ArabicProofPanel />

      <section className="mt-10 border border-[var(--color-rule-strong)] bg-[var(--color-teal-dark)] p-5 text-[var(--color-paper)]">
        <p className="type-micro text-[var(--color-mint)]">Spike telemetry</p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-[0.85rem] sm:grid-cols-4">
          <PerfItem label="Draw calls" value={perf ? String(perf.drawCalls) : "—"} />
          <PerfItem label="FPS" value={perf ? String(perf.fps) : "—"} />
          <PerfItem label="Idle" value={perf ? (perf.idle ? "yes" : "no") : "—"} />
          <PerfItem label="DPR" value={perf ? perf.dpr.toFixed(2) : "—"} />
          <PerfItem label="Frames" value={perf ? String(perf.frames) : "—"} />
          <PerfItem
            label="Texture memory"
            value={perf ? `${Math.round(perf.textureMemoryBytes / 1024 / 1024)} MB` : "—"}
          />
          <PerfItem label="Paused" value={paused ? "yes" : "no"} />
          <PerfItem label="Divider" value={`${percent}%`} />
        </dl>
        <button
          type="button"
          className="mt-4 h-9 border border-[var(--color-rule-dark-strong)] px-3 text-[0.8rem]"
          onClick={() => handleRef.current?.loseContext()}
        >
          Simulate WebGL context loss
        </button>
      </section>

      <noscript>
        <p>
          JavaScript is required for the Three.js spike. Use the homepage DOM slider for the
          old-to-new comparison.
        </p>
      </noscript>
    </div>
  );
}

function FallbackStage({ reason }: { reason: FallbackReason }) {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-6">
      <p className="text-[1.05rem] font-medium text-[var(--color-ink)]">DOM fallback active</p>
      <p className="max-w-[52ch] text-[0.92rem] text-[var(--color-ink-secondary)]">
        {reason === "webgl"
          ? "This browser did not provide WebGL."
          : reason === "context-lost"
            ? "The graphics context was lost."
            : "The 3D scene loads when this stage approaches the viewport."}{" "}
        The institutional comparison remains available as text and on the homepage slider.
      </p>
      <Link className="text-[var(--color-teal)] underline" href="/#hero-specimen">
        Open the DOM slider
      </Link>
    </div>
  );
}

function PerfItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[var(--color-paper-on-dark-subtle)]">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}

function webglAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

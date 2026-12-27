"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/i18n";
import {
  createRenovationExperience,
  type ExperienceHandle,
  type SpikePerfSnapshot,
} from "@/spike/three/createExperience";
import { loadSpikeFonts } from "@/spike/three/fonts";

export interface RenovationExperienceProps {
  locale: Locale;
  divider: number;
  reducedMotion: boolean;
  paused: boolean;
  onContextLost: () => void;
  onReady: (handle: ExperienceHandle) => void;
}

export function RenovationExperience({
  locale,
  divider,
  reducedMotion,
  paused,
  onContextLost,
  onReady,
}: RenovationExperienceProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handleRef = useRef<ExperienceHandle | null>(null);
  const localeRef = useRef(locale);
  const reducedMotionRef = useRef(reducedMotion);
  const onContextLostRef = useRef(onContextLost);
  const onReadyRef = useRef(onReady);
  localeRef.current = locale;
  reducedMotionRef.current = reducedMotion;
  onContextLostRef.current = onContextLost;
  onReadyRef.current = onReady;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    let handle: ExperienceHandle | null = null;

    const start = async () => {
      await loadSpikeFonts();
      if (cancelled || !canvasRef.current) return;
      try {
        handle = createRenovationExperience({
          canvas: canvasRef.current,
          locale: localeRef.current,
          reducedMotion: reducedMotionRef.current,
          onContextLost: () => onContextLostRef.current(),
        });
      } catch {
        onContextLostRef.current();
        return;
      }
      handleRef.current = handle;
      onReadyRef.current(handle);
    };

    void start();

    return () => {
      cancelled = true;
      handle?.dispose();
      handleRef.current = null;
    };
  }, []);

  useEffect(() => {
    handleRef.current?.setDivider(divider, !reducedMotion);
  }, [divider, reducedMotion]);

  useEffect(() => {
    handleRef.current?.setLocale(locale);
  }, [locale]);

  useEffect(() => {
    handleRef.current?.setReducedMotion(reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    handleRef.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => {
      handleRef.current?.resize();
    });
    observer.observe(canvas.parentElement ?? canvas);
    return () => observer.disconnect();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="block h-full w-full"
      aria-hidden="true"
    />
  );
}

export type { ExperienceHandle, SpikePerfSnapshot };

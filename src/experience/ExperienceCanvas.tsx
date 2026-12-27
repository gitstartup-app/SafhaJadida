"use client";

import { useEffect, useRef } from "react";
import type { SceneState } from "@/experience/machine";
import {
  createExperienceScene,
  type ExperiencePerf,
  type SceneHandle,
} from "@/experience/createScene";

export function ExperienceCanvas({
  state,
  paused,
  onContextLost,
  onReady,
}: {
  state: SceneState;
  paused: boolean;
  onContextLost: () => void;
  onReady: (handle: SceneHandle) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handleRef = useRef<SceneHandle | null>(null);
  const stateRef = useRef(state);
  const onLostRef = useRef(onContextLost);
  const onReadyRef = useRef(onReady);
  stateRef.current = state;
  onLostRef.current = onContextLost;
  onReadyRef.current = onReady;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    let handle: SceneHandle | null = null;

    const start = async () => {
      try {
        handle = await createExperienceScene({
          canvas,
          locale: stateRef.current.locale,
          onContextLost: () => onLostRef.current(),
        });
      } catch {
        onLostRef.current();
        return;
      }
      if (cancelled) {
        handle.dispose();
        return;
      }
      handleRef.current = handle;
      handle.setState(stateRef.current);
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
    handleRef.current?.setState(state);
  }, [state]);

  useEffect(() => {
    handleRef.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => handleRef.current?.resize());
    observer.observe(canvas.parentElement ?? canvas);
    return () => observer.disconnect();
  }, []);

  return <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />;
}

export type { ExperiencePerf, SceneHandle };

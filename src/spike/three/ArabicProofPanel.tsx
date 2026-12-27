"use client";

import { useEffect, useRef, useState } from "react";
import { ARABIC_PROOF_SAMPLES, paintArabicProofCanvas } from "@/spike/three/arabicProof";
import { loadSpikeFonts } from "@/spike/three/fonts";

export function ArabicProofPanel() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        await loadSpikeFonts();
        if (cancelled || !canvasRef.current) return;
        paintArabicProofCanvas(canvasRef.current);
        setReady(true);
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : "Arabic fonts failed to load.");
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="mt-12 border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] p-5 sm:p-6">
      <p className="type-micro text-[var(--color-teal)]">Arabic rendering proof</p>
      <h2 className="mt-2 text-[1.35rem] font-medium text-[var(--color-ink)]">
        Canvas shaping with the website Arabic fonts
      </h2>
      <p className="mt-3 max-w-[68ch] text-[0.95rem] leading-relaxed text-[var(--color-ink-secondary)]">
        The canvases below are painted with IBM Plex Sans Arabic and Amiri, the same families the
        website loads. Browser text shaping is used for joining, right-to-left order, punctuation and
        mixed Latin. The DOM samples underneath use the same strings so the canvas output can be
        compared directly.
      </p>

      {error ? (
        <p className="mt-4 text-[0.9rem] text-[var(--color-signal-critical)]">{error}</p>
      ) : null}

      <div className="mt-6 overflow-x-auto">
        <canvas
          ref={canvasRef}
          id="arabic-proof-canvas"
          className="max-w-full border border-[var(--color-rule-light)] bg-[var(--color-paper)]"
          aria-label="Arabic canvas rendering proof"
        />
      </div>
      <p className="mt-2 text-[0.75rem] text-[var(--color-ink-muted)]">
        {ready ? "Canvas painted from live font shaping." : "Waiting for Arabic fonts…"}
      </p>

      <div className="mt-8 grid gap-4">
        <DomSample label="DOM reference · joining" text={ARABIC_PROOF_SAMPLES.joining} />
        <DomSample label="DOM reference · lam-alef" text={ARABIC_PROOF_SAMPLES.lamAlef} />
        <DomSample label="DOM reference · punctuation" text={ARABIC_PROOF_SAMPLES.punctuation} />
        <DomSample label="DOM reference · mixed Latin and Arabic" text={ARABIC_PROOF_SAMPLES.mixed} />
        <DomSample
          label="DOM reference · Amiri"
          text={ARABIC_PROOF_SAMPLES.rtlSentence}
          display
        />
      </div>
    </section>
  );
}

function DomSample({
  label,
  text,
  display = false,
}: {
  label: string;
  text: string;
  display?: boolean;
}) {
  return (
    <div className="border border-[var(--color-rule-light)] bg-[var(--color-paper)] p-4">
      <p className="text-[0.75rem] text-[var(--color-ink-muted)]">{label}</p>
      <p
        dir="rtl"
        lang="ar"
        className="mt-2 text-[1.35rem] leading-relaxed text-[var(--color-ink)]"
        style={{
          fontFamily: display ? "var(--font-ar-display)" : "var(--font-ar-sans)",
          fontWeight: display ? 700 : 500,
        }}
      >
        {text}
      </p>
    </div>
  );
}

import type { Metadata } from "next";
import { SpikeHost } from "@/spike/three/SpikeHost";

export const metadata: Metadata = {
  title: "Three.js technical spike",
  description:
    "Isolated Safha Jadida Phase 3 spike for the renovation scene, Arabic canvas rendering and fallback behaviour.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThreeSpikePage() {
  return (
    <main id="main-content" className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
      <SpikeHost />
    </main>
  );
}

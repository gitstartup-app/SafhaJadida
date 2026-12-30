"use client";

import { useState } from "react";
import { DEMO_COPY } from "@/content/demoAlNoor";
import type { Locale } from "@/i18n/types";
import { demoJsonLd, demoLlmsTxt, type ProgrammeRecord } from "@/lib/demo/alNoor";
import { Segmented } from "./shared";

const FORMATS = [
  { value: "llms", label: "llms.txt" },
  { value: "json", label: "JSON-LD" },
] as const;

export function AiDataPreview({
  records,
  locale,
}: {
  records: readonly ProgrammeRecord[];
  locale: Locale;
}) {
  const copy = DEMO_COPY[locale].data;
  const [format, setFormat] = useState<"llms" | "json">("llms");
  const content =
    format === "json" ? JSON.stringify(demoJsonLd(records), null, 2) : demoLlmsTxt(records).trimEnd();
  const label = FORMATS.find(({ value }) => value === format)?.label;

  return (
    <div className="mt-8">
      <Segmented
        label={copy.formatLabel}
        value={format}
        options={FORMATS}
        onChange={setFormat}
        dir="ltr"
      />
      <pre
        dir="ltr"
        tabIndex={0}
        role="region"
        aria-label={`${copy.previewLabel}: ${label}`}
        data-preview={format}
        style={{
          fontFamily:
            "ui-monospace, SFMono-Regular, Menlo, Consolas, var(--font-ibm-plex-arabic), monospace",
        }}
        className="mt-3 max-h-[26rem] overflow-y-auto whitespace-pre-wrap break-words rounded-[var(--radius-arch)] bg-[var(--color-teal-dark)] p-4 text-[0.84rem] leading-relaxed text-[var(--color-paper)] sm:p-6"
      >
        {content.split("\n").map((line, index) => (
          // Each line takes its own direction, so Arabic facts read right to left.
          <span key={index} dir="auto" className="block min-h-[1lh]">
            {line}
          </span>
        ))}
      </pre>
    </div>
  );
}

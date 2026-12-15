"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useLocale } from "@/context/LocaleContext";
import { FolioSection } from "@/components/ui/FolioSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowForward, CreaseGrip } from "@/components/ui/Icons";
import type { Locale, SpecimenCopy } from "@/i18n/types";

function BeforeSpecimen({
  copy,
  specimenDir,
}: {
  copy: SpecimenCopy["before"];
  specimenDir: "ltr" | "rtl";
}) {
  return (
    <div
      dir={specimenDir}
      className="flex h-full w-full flex-col bg-[#e7e6e1] text-[#2b3036] select-none"
      style={{
        fontFamily:
          specimenDir === "rtl"
            ? "var(--font-ar-sans)"
            : "Arial, Helvetica, sans-serif",
      }}
    >
      {/* Cramped legacy top utility bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#233142] px-3 py-1.5 text-[10px] text-[#c7d0d9]">
        <span className="font-bold tracking-wide truncate">
          {copy.institutionName}
        </span>
        <div className="hidden sm:flex items-center gap-2.5">
          {copy.topUtility.map((item) => (
            <span key={item} className="underline opacity-80">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Dense 2-row legacy portal menu */}
      <div className="border-b border-[#b9bec4] bg-[#d6d9dd] px-3 py-1.5 text-[10px] text-[#1f2933]">
        <div className="flex flex-wrap gap-x-2.5 gap-y-1 border-b border-[#c2c7cc] pb-1 font-semibold">
          {copy.navRow1.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="mt-1 flex flex-wrap gap-x-2.5 gap-y-1 text-[#4a5562]">
          {copy.navRow2.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      {/* Cluttered scrolling ticker bar */}
      <div className="flex items-center gap-2 border-b border-[#c8ccd1] bg-[#f4f1c8] px-3 py-1 text-[10px] text-[#4c4213]">
        <span className="shrink-0 bg-[#9e2a2b] px-1.5 py-0.5 text-[9px] font-bold text-white">
          {copy.tickerLabel}
        </span>
        <span className="truncate">{copy.tickerText}</span>
      </div>

      {/* Dense, poorly structured legacy content grid */}
      <div className="grid flex-1 grid-cols-12 gap-3 p-3.5 sm:p-5">
        {/* Generic heavy banner + cluttered prose */}
        <div className="col-span-12 sm:col-span-8 flex flex-col gap-3">
          <div className="border border-[#a8b0b8] bg-[#36495c] p-4 text-white">
            <p className="text-[10px] uppercase tracking-wider text-[#b7c4d1]">
              {copy.badge}
            </p>
            <h3 className="mt-1.5 text-[15px] sm:text-[17px] font-bold leading-snug">
              {copy.headline}
            </h3>
            <p className="mt-2 text-[11px] leading-relaxed text-[#d7dfe7]">
              {copy.subtext}
            </p>
            <span className="mt-3 inline-block border border-[#8da0b3] bg-[#293847] px-2.5 py-1 text-[10px] text-[#e2e8ee]">
              {copy.buriedCta}
            </span>
          </div>

          <div className="border border-[#c5c9ce] bg-[#f3f3f0] p-3">
            <p className="border-b border-[#d5d8dc] pb-1 text-[10px] font-bold text-[#3a4654]">
              {copy.announcementTitle}
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-[#4f5964]">
              {copy.announcementBody}
            </p>
          </div>
        </div>

        {/* Legacy PDF dump sidebar */}
        <div className="hidden sm:flex sm:col-span-4 flex-col border border-[#c5c9ce] bg-[#efefe9] p-3">
          <p className="border-b border-[#cfd3d8] pb-1.5 text-[10px] font-bold text-[#2b3947]">
            {copy.sidebarTitle}
          </p>
          <ul className="mt-2 flex flex-col gap-2 text-[10px] text-[#28507a]">
            {copy.sidebarLinks.map((link) => (
              <li
                key={link}
                dir="ltr"
                className="truncate border-b border-dotted border-[#cfd3d8] pb-1.5 underline"
              >
                {link}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-2 text-[9px] text-[#6d7680]">
            {copy.footerNote}
          </div>
        </div>
      </div>
    </div>
  );
}

function AfterSpecimen({
  copy,
  specimenDir,
}: {
  copy: SpecimenCopy["after"];
  specimenDir: "ltr" | "rtl";
}) {
  return (
    <div
      dir={specimenDir}
      className="flex h-full w-full flex-col bg-[var(--color-paper)] text-[var(--color-ink)] select-none"
      style={{
        fontFamily:
          specimenDir === "rtl"
            ? "var(--font-ar-sans)"
            : "var(--font-en-sans)",
      }}
    >
      {/* Calm, focused single-row admissions masthead */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--color-rule-light)] bg-[var(--color-paper-elevated)] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="h-3.5 w-3.5 bg-[var(--color-teal)] inline-block relative">
            <span className="absolute inset-y-0 start-1 w-[1.5px] bg-[var(--color-gold)]" />
          </span>
          <span
            className="text-[13px] font-semibold text-[var(--color-ink)]"
            style={{
              fontFamily:
                specimenDir === "rtl"
                  ? "var(--font-ar-display)"
                  : "var(--font-en-sans)",
            }}
          >
            {copy.institutionName}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-5 text-[11px] font-medium text-[var(--color-ink-secondary)]">
          {copy.navLinks.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[var(--color-teal)] px-3 py-1.5 text-[11px] font-semibold text-[var(--color-paper)]">
          <span>{copy.navCta}</span>
          <ArrowForward size={11} />
        </span>
      </div>

      {/* Serene Asymmetric Admissions Hero + Instant Key Facts */}
      <div className="grid flex-1 grid-cols-12 gap-4 p-4 sm:p-6">
        {/* Admissions Thesis (7 Cols) */}
        <div className="col-span-12 sm:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-[1px] w-5 bg-[var(--color-gold)]" />
              <span className="text-[10px] font-semibold tracking-[0.08em] text-[var(--color-teal)]">
                {copy.eyebrow}
              </span>
            </div>

            <h3
              className="mt-2.5 text-[21px] sm:text-[26px] leading-[1.15] text-[var(--color-ink)]"
              style={{
                fontFamily:
                  specimenDir === "rtl"
                    ? "var(--font-ar-display)"
                    : "var(--font-en-sans)",
              }}
            >
              {copy.headlineStart}
              <span
                className="text-[var(--color-teal)]"
                style={
                  specimenDir === "rtl"
                    ? {
                        fontFamily: "var(--font-ar-display)",
                        fontWeight: 700,
                      }
                    : {
                        fontFamily: "var(--font-en-serif)",
                        fontStyle: "italic",
                      }
                }
              >
                {copy.headlineAccent}
              </span>
            </h3>

            <p className="mt-2.5 max-w-[46ch] text-[12px] leading-relaxed text-[var(--color-ink-secondary)]">
              {copy.subtext}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-[2px] bg-[var(--color-teal)] px-3.5 py-2 text-[11.5px] font-semibold text-[var(--color-paper)]">
              <span>{copy.primaryCta}</span>
              <ArrowForward size={12} />
            </span>
            <span className="inline-flex items-center rounded-[2px] border border-[var(--color-rule-strong)] px-3 py-2 text-[11.5px] font-medium text-[var(--color-ink)]">
              {copy.secondaryCta}
            </span>
          </div>
        </div>

        {/* Deadlines, Scholarships & Programme Discovery Panel (5 Cols) */}
        <div className="col-span-12 sm:col-span-5 flex flex-col gap-2.5">
          {/* Deadline & Scholarship Architectural Split */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-[2px] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] p-2.5">
              <p className="text-[9px] font-semibold tracking-[0.06em] text-[var(--color-ink-muted)]">
                {copy.deadlineLabel}
              </p>
              <p className="mt-1 text-[13.5px] font-semibold text-[var(--color-teal-dark)]">
                {copy.deadlineValue}
              </p>
              <p className="mt-0.5 text-[9.5px] text-[var(--color-ink-secondary)]">
                {copy.deadlineSub}
              </p>
            </div>

            <div className="rounded-[2px] border border-[var(--color-teal)] bg-[var(--color-teal-dark)] p-2.5 text-[var(--color-paper)]">
              <p className="text-[9px] font-semibold tracking-[0.06em] text-[var(--color-mint)]">
                {copy.scholarshipLabel}
              </p>
              <p className="mt-1 text-[13.5px] font-semibold text-[var(--color-paper)]">
                {copy.scholarshipValue}
              </p>
              <p className="mt-0.5 text-[9.5px] text-[var(--color-paper-on-dark-muted)]">
                {copy.scholarshipSub}
              </p>
            </div>
          </div>

          {/* Programme Discovery Ledger */}
          <div className="flex-1 rounded-[2px] border border-[var(--color-rule-light)] bg-[var(--color-paper-elevated)] p-2.5">
            <p className="text-[9px] font-semibold tracking-[0.06em] text-[var(--color-gold)]">
              {copy.programmesLabel}
            </p>
            <ul className="mt-1.5 divide-y divide-[var(--color-rule-light)]">
              {copy.programmes.map((prog) => (
                <li
                  key={prog.title}
                  className="flex items-center justify-between gap-2 py-1.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-[var(--color-ink)]">
                      {prog.title}
                    </p>
                    <p className="text-[9.5px] text-[var(--color-ink-muted)]">
                      {prog.degree}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-[2px] border border-[var(--color-rule-light)] bg-[var(--color-paper)] px-1.5 py-0.5 text-[9.5px] font-semibold text-[var(--color-teal)]">
                    {prog.code}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function isPureLtrToken(value: string): boolean {
  return !/[\u0600-\u06FF]/.test(value);
}

export function TransformationPreviewSection() {
  const { locale, dir, dict } = useLocale();
  const isRtl = dir === "rtl";
  // sliderPos represents the physical X position of the Gold crease from the left edge (5..95%)
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [specimenOverride, setSpecimenOverride] = useState<Locale | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const specimenLocale = specimenOverride ?? locale;
  const prevRtl = useRef(isRtl);

  // A page-language change returns the specimen to that language
  // and keeps the same before/after balance on the reading axis.
  useEffect(() => {
    setSpecimenOverride(null);
  }, [locale]);

  useEffect(() => {
    if (prevRtl.current === isRtl) return;
    prevRtl.current = isRtl;
    setSliderPos((pos) => Math.min(95, Math.max(5, 100 - pos)));
  }, [isRtl]);

  const updatePositionFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(95, Math.max(5, rawPct));
    setSliderPos(Math.round(clamped));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const activeSpecimen = dict.transformation.specimens[specimenLocale];
  const specimenDir: "ltr" | "rtl" = specimenLocale === "ar" ? "rtl" : "ltr";

  // In LTR: Before is on LEFT (0..sliderPos), After is on RIGHT (sliderPos..100).
  // In RTL: Before is on RIGHT (sliderPos..100), After is on LEFT (0..sliderPos) — natural Arabic reading flow.
  const renewedShare = isRtl ? sliderPos : 100 - sliderPos;
  const showingRenewedDominant = renewedShare >= 50;
  const beforeClipPath = isRtl
    ? `inset(0 0 0 ${sliderPos}%)`
    : `inset(0 ${100 - sliderPos}% 0 0)`;

  const presetBeforeVal = isRtl ? 14 : 86;
  const presetAfterVal = isRtl ? 86 : 14;
  const isBeforePreset = renewedShare <= 25;
  const isAfterPreset = renewedShare >= 75;
  const isSplitPreset = !isBeforePreset && !isAfterPreset;

  return (
    <FolioSection
      id="transformation"
      folio={dict.transformation.folio}
      surface="paper"
    >
      {/* Asymmetric Editorial Header + Specimen Language Switcher */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          folio={dict.transformation.folio}
          eyebrow={dict.transformation.eyebrow}
          headlineBefore={dict.transformation.headlineBefore}
          headlineAccent={dict.transformation.headlineAccent}
          headlineAfter={dict.transformation.headlineAfter}
          description={dict.transformation.description}
        />

        {/* Independent Specimen Language Toggle & Presets */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-[0.75rem] font-medium text-[var(--color-ink-muted)]">
              {dict.transformation.specimenToggleLabel}:
            </span>
            <div
              dir="ltr"
              role="group"
              aria-label={dict.transformation.specimenToggleLabel}
              className="inline-flex h-9 items-center rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] p-0.5"
            >
              <button
                type="button"
                onClick={() => setSpecimenOverride("en")}
                aria-pressed={specimenLocale === "en"}
                className={`h-full px-2.5 text-[0.75rem] font-semibold cursor-pointer rounded-[1px] transition-colors ${
                  specimenLocale === "en"
                    ? "bg-[var(--color-teal)] text-[var(--color-paper)]"
                    : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setSpecimenOverride("ar")}
                aria-pressed={specimenLocale === "ar"}
                lang="ar"
                className={`h-full px-2.5 text-[0.8125rem] font-semibold cursor-pointer rounded-[1px] transition-colors ${
                  specimenLocale === "ar"
                    ? "bg-[var(--color-teal)] text-[var(--color-paper)]"
                    : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
                }`}
              >
                عربي
              </button>
            </div>
          </div>

          {/* Preset Quick-Jump Controls */}
          <div className="inline-flex h-9 items-center rounded-[var(--radius-arch)] border border-[var(--color-rule-light)] bg-[var(--color-paper-elevated)] p-0.5 text-[0.75rem]">
            <button
              type="button"
              onClick={() => setSliderPos(presetBeforeVal)}
              className={`h-full px-2.5 font-medium cursor-pointer rounded-[1px] transition-colors ${
                isBeforePreset
                  ? "bg-[var(--color-ink)] text-[var(--color-paper)]"
                  : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
              }`}
            >
              {dict.transformation.presets.before}
            </button>
            <button
              type="button"
              onClick={() => setSliderPos(50)}
              className={`h-full px-2.5 font-medium cursor-pointer rounded-[1px] transition-colors ${
                isSplitPreset
                  ? "bg-[var(--color-ink)] text-[var(--color-paper)]"
                  : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
              }`}
            >
              {dict.transformation.presets.split}
            </button>
            <button
              type="button"
              onClick={() => setSliderPos(presetAfterVal)}
              className={`h-full px-2.5 font-medium cursor-pointer rounded-[1px] transition-colors ${
                isAfterPreset
                  ? "bg-[var(--color-teal)] text-[var(--color-paper)]"
                  : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
              }`}
            >
              {dict.transformation.presets.after}
            </button>
          </div>
        </div>
      </div>

      {/* The Scored Reveal Architectural Comparison Frame */}
      <div className="mt-9 rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] shadow-[var(--shadow-sheet)] overflow-hidden">
        {/* Top Stage Labeling Bar — Flows Naturally With Page Reading Direction (EN: Before Left -> After Right | AR: Before Right -> After Left) */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--color-rule-light)] bg-[var(--color-paper-recessed)] px-4 py-2.5 text-[0.75rem] font-semibold ltr:tracking-[0.06em]">
          <span className="inline-flex items-center gap-2 text-[var(--color-ink-secondary)]">
            <span className="h-2 w-2 bg-[var(--color-signal-critical)]" />
            <span>{dict.transformation.beforeLabel}</span>
          </span>
          <span className="hidden sm:inline-block text-[var(--color-ink-muted)] font-normal tracking-normal">
            {dict.transformation.dragHint}
          </span>
          <span className="inline-flex items-center gap-2 text-[var(--color-teal-dark)]">
            <span>{dict.transformation.afterLabel}</span>
            <span className="h-2 w-2 bg-[var(--color-teal)]" />
          </span>
        </div>

        {/* Interactive Dual-Layer Comparison Stage */}
        <div
          ref={stageRef}
          dir="ltr"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative h-[640px] w-full overflow-hidden touch-none cursor-ew-resize sm:h-[480px] lg:h-[520px]"
        >
          {/* Base Layer: Renewed Safha Jadida Experience */}
          <div className="absolute inset-0">
            <AfterSpecimen
              copy={activeSpecimen.after}
              specimenDir={specimenDir}
            />
          </div>

          {/* Top Clipped Layer: Outdated Legacy Portal (Left in LTR, Right in RTL) */}
          <div
            className={`absolute inset-0 ${isDragging ? "" : "comparison-glide"}`}
            style={{ clipPath: beforeClipPath }}
          >
            <BeforeSpecimen
              copy={activeSpecimen.before}
              specimenDir={specimenDir}
            />
          </div>

          {/* Architectural Gold-Scored Vertical Crease & Engraved Handle */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-[var(--color-gold)] shadow-[var(--shadow-crease)] ${isDragging ? "" : "comparison-glide"}`}
            style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
          >
            {/* Subtle Sheet Edge Shadow facing the revealed layer */}
            <div
              className={`absolute inset-y-0 w-5 ${
                isRtl
                  ? "-left-5 bg-gradient-to-l from-[rgba(20,32,43,0.16)] to-transparent"
                  : "-right-5 bg-gradient-to-r from-[rgba(20,32,43,0.16)] to-transparent"
              }`}
            />

            {/* Tactile Architectural Grip Handle */}
            <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2px] border border-[var(--color-gold)] bg-[var(--color-teal-dark)] text-[var(--color-paper)] shadow-[var(--shadow-slip)]">
              <CreaseGrip size={18} />
            </div>
          </div>

          {/* Accessible Keyboard & Screen-Reader Native Range Input */}
          <input
            type="range"
            min={5}
            max={95}
            step={1}
            value={sliderPos}
            aria-label={dict.transformation.sliderAriaLabel}
            aria-valuetext={`${renewedShare}%`}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            onPointerDown={(e) => e.stopPropagation()}
            className="scored-range-input absolute inset-0 z-30 h-full w-full opacity-0 focus-visible:opacity-100"
          />
        </div>

        {/* Synchronized Dark Teal Live Telemetry Ledger */}
        <div className="border-t border-[var(--color-rule-dark)] bg-[var(--color-teal-dark)] px-4 py-4 sm:px-6 text-[var(--color-paper)]">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {dict.transformation.telemetry.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 border-s border-[var(--color-rule-dark)] ps-3 first:border-s-0 first:ps-0"
              >
                <span className="text-[0.75rem] text-[var(--color-paper-on-dark-subtle)]">
                  {item.label}
                </span>
                <div className="tabular-nums-strict flex flex-wrap items-baseline gap-2">
                  <span
                    className={`text-[0.82rem] transition-opacity ${
                      showingRenewedDominant
                        ? "line-through text-[var(--color-paper-on-dark-subtle)] opacity-65"
                        : "font-semibold text-[#ffd2cc]"
                    }`}
                  >
                    <bdi dir={isPureLtrToken(item.before) ? "ltr" : "auto"}>
                      {item.before}
                    </bdi>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[0.75rem] text-[var(--color-gold)]"
                  >
                    {isRtl ? "←" : "→"}
                  </span>
                  <span
                    className={`text-[0.95rem] font-semibold transition-colors ${
                      showingRenewedDominant
                        ? "text-[var(--color-mint)]"
                        : "text-[var(--color-paper-on-dark-muted)]"
                    }`}
                  >
                    <bdi dir={isPureLtrToken(item.after) ? "ltr" : "auto"}>
                      {item.after}
                    </bdi>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </FolioSection>
  );
}

interface BrandMarkProps {
  variant?: "light" | "dark";
  compact?: boolean;
  "aria-hidden"?: boolean;
}

/**
 * Custom Safha Jadida (صفحة جديدة) Architectural Emblem & Bilingual Wordmark
 * - Emblem geometry: two offset architectural sheets separated by a precision Gold scored crease.
 * - Direction-aware: in Arabic RTL, the emblem binds on the right (rtl:-scale-x-100) and
 *   "صفحة جديدة" leads at the reading start before "Safha Jadida".
 */
export function BrandMark({
  variant = "light",
  compact = false,
  "aria-hidden": ariaHidden,
}: BrandMarkProps) {
  const isDark = variant === "dark";
  const primaryText = isDark
    ? "text-[var(--color-paper)]"
    : "text-[var(--color-ink)]";
  const secondaryText = isDark
    ? "text-[var(--color-mint)]"
    : "text-[var(--color-teal)]";
  const backSheetFill = isDark ? "#0b6655" : "#084f42";
  const frontSheetFill = isDark ? "#f8f3e6" : "#fbf8f0";
  const frontSheetStroke = isDark ? "#f8f3e6" : "#14202b";

  return (
    <span className="inline-flex items-center gap-3 select-none" aria-hidden={ariaHidden || undefined}>
      <svg
        width={compact ? 28 : 32}
        height={compact ? 28 : 32}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0 rtl:-scale-x-100"
      >
        {/* Underside architectural dark teal plate */}
        <rect
          x="8"
          y="6"
          width="20"
          height="23"
          rx="1"
          fill={backSheetFill}
        />
        {/* Fresh foreground cream sheet */}
        <rect
          x="4"
          y="3"
          width="20"
          height="23"
          rx="1"
          fill={frontSheetFill}
          stroke={frontSheetStroke}
          strokeWidth="1.25"
        />
        {/* Scored gold folio spine */}
        <line
          x1="9.5"
          y1="3.5"
          x2="9.5"
          y2="25.5"
          stroke="#c9a227"
          strokeWidth="1.5"
        />
        {/* Subtle editorial text proportion rules */}
        <line
          x1="13"
          y1="10.5"
          x2="20.5"
          y2="10.5"
          stroke={isDark ? "#084f42" : "#0b6655"}
          strokeWidth="1.4"
        />
        <line
          x1="13"
          y1="14.5"
          x2="19"
          y2="14.5"
          stroke="#14202b"
          strokeWidth="1.1"
          opacity="0.55"
        />
        <line
          x1="13"
          y1="18.2"
          x2="17.5"
          y2="18.2"
          stroke="#14202b"
          strokeWidth="1.1"
          opacity="0.35"
        />
      </svg>

      {/* Reading-start primary wordmark: EN leads in LTR; AR leads in RTL */}
      <span className="flex items-baseline gap-2 sm:gap-2.5 leading-none whitespace-nowrap rtl:flex-row-reverse">
        <span
          dir="ltr"
          className={`font-semibold tracking-[-0.02em] ${primaryText} rtl:font-medium rtl:opacity-85 rtl:hidden ${compact ? "sm:rtl:inline" : "min-[380px]:rtl:inline"}`}
          style={{
            fontFamily: "var(--font-en-sans)",
            fontSize: compact ? "0.9rem" : "1rem",
          }}
        >
          Safha Jadida
        </span>
        {" "}
        <span
          aria-hidden="true"
          className={`hidden h-3.5 w-[1px] self-center ${compact ? "sm:inline-block" : "min-[380px]:inline-block"} ${
            isDark
              ? "bg-[var(--color-rule-dark-strong)]"
              : "bg-[var(--color-rule-strong)]"
          }`}
        />
        <span
          lang="ar"
          dir="rtl"
          className={`font-bold ${secondaryText} rtl:text-[var(--color-ink)] ${
            isDark ? "rtl:text-[var(--color-paper)]" : ""
          } ltr:hidden ${compact ? "sm:ltr:inline" : "min-[380px]:ltr:inline"}`}
          style={{
            fontFamily: "var(--font-ar-display)",
            fontSize: compact ? "1.08rem" : "1.2rem",
          }}
        >
          صفحة جديدة
        </span>
      </span>
    </span>
  );
}

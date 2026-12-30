import type { ProgrammeId, SourceKind } from "@/lib/demo/alNoor";

/** Source chips link to this element, which highlights through :target. */
export function recordAnchor(id: ProgrammeId, kind: SourceKind): string {
  return `record-${id}-${kind}`;
}

export const demoInputClasses =
  "h-12 w-full min-w-0 rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper)] px-3.5 text-[1rem] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-teal)]";

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: ReadonlyArray<{ value: T; label: string; lang?: string }>;
  onChange: (value: T) => void;
  dir?: "ltr";
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  dir,
}: SegmentedProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      dir={dir}
      className="inline-flex min-h-11 items-stretch rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] p-0.5"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.lang}
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={`min-h-11 min-w-11 cursor-pointer rounded-[1px] px-3 text-[0.84rem] font-semibold transition-colors ${
            value === option.value
              ? "bg-[var(--color-teal)] text-[var(--color-paper)]"
              : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

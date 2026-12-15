interface SectionHeaderProps {
  folio: string;
  eyebrow: string;
  headlineBefore: string;
  headlineAccent: string;
  headlineAfter: string;
  description?: string;
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  folio,
  eyebrow,
  headlineBefore,
  headlineAccent,
  headlineAfter,
  description,
  dark = false,
  className = "",
}: SectionHeaderProps) {
  const kickerColor = dark
    ? "text-[var(--color-mint)]"
    : "text-[var(--color-teal)]";
  const accentColor = dark
    ? "text-[var(--color-mint)]"
    : "text-[var(--color-teal)]";
  const descColor = dark
    ? "text-[var(--color-paper-on-dark-muted)]"
    : "text-[var(--color-ink-secondary)]";

  return (
    <header className={className}>
      <div className="mb-4 flex items-center gap-3">
        <span
          className={`tabular-nums-strict type-micro ${
            dark ? "text-[var(--color-gold)]" : "text-[var(--color-gold)]"
          }`}
        >
          {folio}
        </span>
        <span
          aria-hidden="true"
          className="h-[1px] w-7 bg-[var(--color-gold)]"
        />
        <span className={`type-micro ${kickerColor}`}>{eyebrow}</span>
      </div>

      <h2 className="type-display-lg max-w-[16em] text-pretty">
        {headlineBefore}
        <span
          className={`editorial-emphasis md:whitespace-nowrap ${accentColor}`}
        >
          {headlineAccent}
        </span>
        {headlineAfter}
      </h2>

      {description ? (
        <p className={`type-lead mt-5 max-w-[58ch] ${descColor}`}>
          {description}
        </p>
      ) : null}
    </header>
  );
}

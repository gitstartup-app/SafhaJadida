import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { SplitHeading, splitHeadingName } from "@/components/ui/SplitHeading";

function isolated(text: string) {
  return <IsolateLatin text={text} enabled={/[\u0600-\u06FF]/.test(text)} />;
}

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
    ? "text-[var(--color-paper)]"
    : "text-[var(--color-teal)]";
  const accentColor = dark
    ? "text-[var(--color-mint)]"
    : "text-[var(--color-teal)]";
  const descColor = dark
    ? "text-[var(--color-paper)]"
    : "text-[var(--color-ink-secondary)]";

  return (
    <header className={className}>
      <div className="mb-4 flex items-center gap-3">
        <span className={`type-micro tabular-nums-strict ${kickerColor}`}>{folio}</span>
        {" "}
        <span
          aria-hidden="true"
          className="h-[1px] w-7 bg-[var(--color-gold)]"
        />
        {" "}
        <span className={`type-micro ${kickerColor}`}>{isolated(eyebrow)}</span>
      </div>

      <h2
        className="type-display-lg max-w-[16em] text-pretty"
        aria-label={splitHeadingName(headlineBefore, headlineAccent, headlineAfter)}
      >
        <span aria-hidden="true">
          <SplitHeading
            before={headlineBefore}
            accent={headlineAccent}
            after={headlineAfter}
            accentClassName={`editorial-emphasis ${accentColor}`}
          />
        </span>
      </h2>

      {description ? (
        <p className={`type-lead mt-5 max-w-[58ch] ${descColor}`}>
          {isolated(description)}
        </p>
      ) : null}
    </header>
  );
}

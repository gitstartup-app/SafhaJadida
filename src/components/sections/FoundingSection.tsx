"use client";

import { useLocale } from "@/context/LocaleContext";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { FolioSection } from "@/components/ui/FolioSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

function isolated(text: string) {
  return <IsolateLatin text={text} enabled={/[\u0600-\u06FF]/.test(text)} />;
}

interface FoundingSectionProps {
  onFoundingInterest: () => void;
}

export function FoundingSection({ onFoundingInterest }: FoundingSectionProps) {
  const { dict } = useLocale();
  const copy = dict.founding;

  return (
    <FolioSection id="founding" folio={copy.folio} surface="paper">
      <SectionHeader
        folio={copy.folio}
        eyebrow={copy.eyebrow}
        headlineBefore={copy.headlineBefore}
        headlineAccent={copy.headlineAccent}
        headlineAfter={copy.headlineAfter}
        description={copy.description}
      />
      <p className="mt-6 max-w-[68ch] text-[0.95rem] leading-relaxed text-[var(--color-ink-secondary)]">
        {isolated(copy.capacityNote)}
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        {copy.points.map((point) => (
          <li key={point} className="border-s-2 border-[var(--color-gold)] ps-4 text-[0.95rem]">
            {isolated(point)}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[0.84rem] text-[var(--color-ink-muted)]">{isolated(copy.emptyNote)}</p>
      <div className="mt-8">
        <Button variant="primary" size="lg" withArrow onClick={onFoundingInterest}>
          {copy.cta}
        </Button>
      </div>
    </FolioSection>
  );
}

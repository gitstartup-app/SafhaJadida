"use client";

import { useLocale } from "@/context/LocaleContext";
import { IsolateLatin } from "@/components/blog/IsolateLatin";
import { FolioSection } from "@/components/ui/FolioSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  AgentDoorIcon,
  AssistanceDoorIcon,
  WebsiteDoorIcon,
} from "@/components/ui/Icons";

const ICONS = {
  website: WebsiteDoorIcon,
  agent: AgentDoorIcon,
  assistance: AssistanceDoorIcon,
} as const;

function isolated(text: string) {
  return <IsolateLatin text={text} enabled={/[\u0600-\u06FF]/.test(text)} />;
}

export function DoorsSection() {
  const { dict } = useLocale();
  const copy = dict.doors;

  return (
    <FolioSection id="platform" folio={copy.folio} surface="recessed">
      <SectionHeader
        folio={copy.folio}
        eyebrow={copy.eyebrow}
        headlineBefore={copy.headlineBefore}
        headlineAccent={copy.headlineAccent}
        headlineAfter={copy.headlineAfter}
        description={copy.description}
      />

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {copy.items.map((door) => {
          const Icon = ICONS[door.id];
          return (
            <article
              key={door.id}
              className="flex flex-col bg-[var(--color-paper)] p-6"
            >
              <span className="text-[var(--color-teal)]">
                <Icon />
              </span>
              <h3 className="mt-4 text-[1.25rem] font-medium">{isolated(door.title)}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--color-ink-secondary)]">
                {isolated(door.description)}
              </p>
              <ul className="mt-5 flex flex-col gap-2 text-[0.88rem] text-[var(--color-ink)]">
                {door.bullets.map((bullet) => (
                  <li key={bullet}>{isolated(bullet)}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </FolioSection>
  );
}

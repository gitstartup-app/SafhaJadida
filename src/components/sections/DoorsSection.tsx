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
import { goToHomeSection } from "@/components/sections/homeSection";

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

      <div className="mt-10 border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] p-5 sm:p-7">
        <p className="type-micro text-[var(--color-gold)]">{copy.foundationLabel}</p>
        <p className="mt-2 text-[1.05rem] font-medium text-[var(--color-ink)]">
          {isolated(copy.foundation)}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {copy.items.map((door) => {
          const Icon = ICONS[door.id];
          const targetId = door.href.replace(/^#/, "");
          return (
            <article
              key={door.id}
              className="flex flex-col border border-[var(--color-rule-strong)] bg-[var(--color-paper)] p-5"
            >
              <span className="text-[var(--color-teal)]">
                <Icon />
              </span>
              <h3 className="mt-4 text-[1.25rem] font-medium">{isolated(door.title)}</h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-[var(--color-ink-secondary)]">
                {isolated(door.description)}
              </p>
              <p className="mt-4 text-[0.82rem] font-medium text-[var(--color-teal)]">
                {isolated(door.proof)}
              </p>
              <a
                href={door.href}
                onClick={(event) => goToHomeSection(event, targetId, true)}
                className="editorial-link mt-5 text-[0.9rem] font-medium text-[var(--color-teal)]"
              >
                {door.linkLabel}
              </a>
            </article>
          );
        })}
      </div>
    </FolioSection>
  );
}

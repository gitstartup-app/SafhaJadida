"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { DEMO_COPY } from "@/content/demoAlNoor";
import type { Locale } from "@/i18n/types";
import {
  answerQuestion,
  getRecord,
  questionLocale,
  type ProgrammeRecord,
} from "@/lib/demo/alNoor";
import { demoInputClasses, recordAnchor } from "./shared";

/** Only the question is stored. Answers are computed from the current records on render. */
type Exchange = { id: number } & ({ preset: number } | { text: string });

const VISIBLE_EXCHANGES = 3;
/** Opens with one published answer and one refusal. */
const OPENING: Exchange[] = [
  { id: 0, preset: 0 },
  { id: 1, preset: 5 },
];

export function DemoAssistant({
  records,
  locale,
}: {
  records: readonly ProgrammeRecord[];
  locale: Locale;
}) {
  const copy = DEMO_COPY[locale].assistant;
  const [exchanges, setExchanges] = useState(OPENING);
  const [draft, setDraft] = useState("");
  const nextId = useRef(OPENING.length);
  const latestRef = useRef<HTMLLIElement>(null);
  const latestId = exchanges[exchanges.length - 1]?.id ?? 0;

  useEffect(() => {
    if (latestId >= OPENING.length) latestRef.current?.scrollIntoView({ block: "nearest" });
  }, [latestId]);

  const ask = (question: { preset: number } | { text: string }) => {
    const id = nextId.current++;
    setExchanges((current) => [...current, { id, ...question }].slice(-VISIBLE_EXCHANGES));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    ask({ text });
    setDraft("");
  };

  return (
    <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <h3 className="text-[1.0625rem] font-semibold">{copy.presetsLabel}</h3>
        <ul className="mt-3 flex flex-col gap-2">
          {copy.presets.map((preset, index) => (
            <li key={preset}>
              <button
                type="button"
                onClick={() => ask({ preset: index })}
                className="min-h-11 w-full cursor-pointer rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] px-4 py-2.5 text-start text-[0.9375rem] font-medium leading-snug transition-colors hover:border-[var(--color-teal)] hover:bg-[var(--color-teal-tint)]"
              >
                {preset}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="min-w-0 rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] shadow-[var(--shadow-sheet)] lg:col-span-7">
        <div role="log" aria-label={copy.logLabel} className="p-4 sm:p-6">
          <ol className="flex flex-col gap-6">
            {exchanges.map((exchange, index) => {
              const question = "preset" in exchange ? (copy.presets[exchange.preset] ?? "") : exchange.text;
              const language = "preset" in exchange ? locale : questionLocale(question, locale);
              const answer = answerQuestion(question, records, language);
              const labels = DEMO_COPY[language].assistant;

              return (
                <li
                  key={exchange.id}
                  ref={index === exchanges.length - 1 ? latestRef : undefined}
                  lang={language}
                  dir={language === "ar" ? "rtl" : "ltr"}
                  data-answer={answer.status}
                  className="flex flex-col gap-3"
                  style={{ scrollMarginBlock: "calc(var(--header-height) + 12px) 24px" }}
                >
                  <div className="ms-8 rounded-[var(--radius-arch)] bg-[var(--color-paper-recessed)] p-3.5 sm:ms-16">
                    <p className="text-[0.8125rem] font-semibold text-[var(--color-ink-muted)]">
                      {labels.visitor}
                    </p>
                    <p className="mt-1 break-words">{question}</p>
                  </div>
                  <div
                    className={`me-4 rounded-[var(--radius-arch)] border border-[var(--color-rule-light)] border-s-2 bg-[var(--color-paper)] p-3.5 sm:me-12 ${
                      answer.status === "published"
                        ? "border-s-[var(--color-teal)]"
                        : "border-s-[var(--color-gold)]"
                    }`}
                  >
                    <p className="text-[0.8125rem] font-semibold text-[var(--color-teal)]">
                      {labels.name}
                    </p>
                    <div className="mt-1 flex flex-col gap-1.5">
                      {answer.lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                    {answer.chips.length > 0 ? (
                      <div className="mt-3 border-t border-[var(--color-rule-light)] pt-3">
                        <p className="text-[0.8125rem] text-[var(--color-ink-muted)]">
                          {labels.sources}
                        </p>
                        <ul className="mt-1.5 flex flex-wrap gap-2">
                          {answer.chips.map(({ programmeId, kind }) => (
                            <li key={`${programmeId}-${kind}`}>
                              <a
                                href={`#${recordAnchor(programmeId, kind)}`}
                                className="inline-flex min-h-11 items-center border border-[var(--color-teal)] px-3 text-[0.84rem] font-semibold text-[var(--color-teal-dark)] hover:bg-[var(--color-teal-tint)]"
                              >
                                {labels.chips[kind]}:{" "}
                                {getRecord(records, programmeId).name[language]}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <a
                        href="#enquiry"
                        className="mt-2 inline-flex min-h-11 items-center font-semibold text-[var(--color-teal-dark)] underline underline-offset-4"
                      >
                        {labels.contact}
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <form
          onSubmit={submit}
          className="border-t border-[var(--color-rule-light)] bg-[var(--color-paper-recessed)] p-4 sm:px-6"
        >
          <label htmlFor="demo-question" className="text-[0.875rem] font-medium">
            {copy.inputLabel}
          </label>
          <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
            <input
              id="demo-question"
              type="text"
              dir={draft ? "auto" : undefined}
              value={draft}
              maxLength={160}
              autoComplete="off"
              enterKeyHint="send"
              placeholder={copy.inputPlaceholder}
              onChange={(event) => setDraft(event.target.value)}
              aria-describedby="demo-question-note"
              className={demoInputClasses}
            />
            <Button type="submit">{copy.send}</Button>
          </div>
          <p id="demo-question-note" className="mt-2 text-[0.8125rem] text-[var(--color-ink-muted)]">
            {copy.privacy}
          </p>
        </form>
      </div>
    </div>
  );
}

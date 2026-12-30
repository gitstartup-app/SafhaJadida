import type { ReactNode } from "react";
import { DEMO_COPY } from "@/content/demoAlNoor";
import type { Locale } from "@/i18n/types";
import {
  formatAges,
  formatDate,
  formatFee,
  type ProgrammeId,
  type ProgrammeRecord,
} from "@/lib/demo/alNoor";
import { recordAnchor } from "./shared";

interface ProgrammeCardsProps {
  records: readonly ProgrammeRecord[];
  editedIds: readonly ProgrammeId[];
  locale: Locale;
}

const targetClasses =
  "transition-colors target:bg-[var(--color-gold-tint)] target:outline-2 target:outline-offset-4 target:outline-[var(--color-gold)]";

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[0.8125rem] text-[var(--color-ink-muted)]">{label}</dt>
      <dd className="mt-0.5 text-[0.9375rem] font-medium leading-snug">{children}</dd>
    </div>
  );
}

export function ProgrammeCards({ records, editedIds, locale }: ProgrammeCardsProps) {
  const copy = DEMO_COPY[locale];
  const { fields } = copy;

  return (
    <ul className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
      {records.map((record) => (
        <li
          key={record.id}
          data-programme={record.id}
          className="flex flex-col rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] border-t-2 border-t-[var(--color-gold)] bg-[var(--color-paper-elevated)] p-5 shadow-[var(--shadow-sheet)] sm:p-6"
        >
          <div id={recordAnchor(record.id, "programme")} className={targetClasses}>
            <h3 className="type-heading-md">{record.name[locale]}</h3>
            <p className="mt-1.5 text-[0.9375rem] text-[var(--color-ink-secondary)]">
              {record.summary[locale]}
            </p>
            {editedIds.includes(record.id) ? (
              <p className="mt-3 inline-block bg-[var(--color-gold-tint)] px-2 py-1 text-[0.8125rem] font-semibold">
                {copy.programmes.edited}
              </p>
            ) : null}
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-4">
            <div
              id={recordAnchor(record.id, "fee")}
              className={`col-span-2 border-t border-[var(--color-rule-light)] pt-4 ${targetClasses}`}
            >
              <dt className="text-[0.8125rem] text-[var(--color-ink-muted)]">{fields.fee}</dt>
              <dd>
                <span
                  data-field="fee"
                  className="tabular-nums-strict block text-[1.75rem] font-medium leading-tight text-[var(--color-teal-dark)]"
                >
                  {formatFee(record.feeAed, locale)}
                </span>{" "}
                <span className="mt-1 block text-[0.9375rem]">{record.basis[locale]}</span>
              </dd>
            </div>
            <div
              id={recordAnchor(record.id, "deadline")}
              className={`col-span-2 border-y border-[var(--color-rule-light)] py-4 ${targetClasses}`}
            >
              <dt className="text-[0.8125rem] text-[var(--color-ink-muted)]">{fields.deadline}</dt>
              <dd data-field="deadline" className="mt-0.5 text-[1.125rem] font-semibold">
                <time dateTime={record.deadline}>{formatDate(record.deadline, locale)}</time>
              </dd>
            </div>
            <Fact label={fields.yearGroup}>{record.yearGroup[locale]}</Fact>
            <Fact label={fields.ages}>
              {locale === "en"
                ? `${record.ages[0]}–${record.ages[1]}`
                : formatAges(record.ages, locale)}
            </Fact>
            <Fact label={fields.vat}>{record.vat[locale]}</Fact>
            <Fact label={fields.academicYear}>
              <bdi dir="ltr">{record.academicYear}</bdi>
            </Fact>
            <Fact label={fields.source}>{record.source[locale]}</Fact>
            <Fact label={fields.verified}>
              <time dateTime={record.verified}>{formatDate(record.verified, locale)}</time>
            </Fact>
          </dl>
        </li>
      ))}
    </ul>
  );
}

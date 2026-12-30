"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { DEMO_COPY } from "@/content/demoAlNoor";
import type { Locale } from "@/i18n/types";
import {
  deadlineSentence,
  feeSentence,
  formatDate,
  formatFee,
  getRecord,
  isValidDeadline,
  parseFee,
  programmeJsonLd,
  type ProgrammeId,
  type ProgrammeRecord,
} from "@/lib/demo/alNoor";
import { demoInputClasses } from "./shared";

interface ManagerPanelProps {
  records: readonly ProgrammeRecord[];
  locale: Locale;
  onPublish: (id: ProgrammeId, feeAed: number, deadline: string) => void;
  /** Restores the original records and returns them. */
  onReset: () => readonly ProgrammeRecord[];
}

export function ManagerPanel({ records, locale, onPublish, onReset }: ManagerPanelProps) {
  const copy = DEMO_COPY[locale];
  const text = copy.manager;
  const [selectedId, setSelectedId] = useState<ProgrammeId>("primary");
  const record = getRecord(records, selectedId);
  const [fee, setFee] = useState(String(record.feeAed));
  const [deadline, setDeadline] = useState(record.deadline);
  const [errors, setErrors] = useState({ fee: false, deadline: false });
  const [status, setStatus] = useState<"published" | "resetDone" | null>(null);

  const load = (source: readonly ProgrammeRecord[], id: ProgrammeId) => {
    const next = getRecord(source, id);
    setSelectedId(next.id);
    setFee(String(next.feeAed));
    setDeadline(next.deadline);
    setErrors({ fee: false, deadline: false });
  };

  const publish = (event: FormEvent) => {
    event.preventDefault();
    const amount = parseFee(fee);
    const deadlineOk = isValidDeadline(deadline);
    setErrors({ fee: amount === null, deadline: !deadlineOk });
    if (amount === null || !deadlineOk) {
      setStatus(null);
      document.getElementById(amount === null ? "demo-fee" : "demo-deadline")?.focus();
      return;
    }
    onPublish(record.id, amount, deadline);
    setFee(String(amount));
    setStatus("published");
  };

  const jsonLd = programmeJsonLd(record);

  return (
    <div
      id="manager"
      className="mt-8 grid grid-cols-1 overflow-hidden rounded-[var(--radius-arch)] border border-[var(--color-rule-strong)] bg-[var(--color-paper-elevated)] shadow-[var(--shadow-sheet)] lg:grid-cols-12"
    >
      <form noValidate onSubmit={publish} className="flex flex-col gap-5 p-5 sm:p-6 lg:col-span-5">
        <div>
          <h3 className="type-heading-md">{text.title}</h3>
          <p className="mt-1.5 text-[0.9375rem] text-[var(--color-ink-secondary)]">{text.intro}</p>
        </div>

        <FormField id="demo-programme" label={text.programme}>
          <select
            id="demo-programme"
            value={record.id}
            onChange={(event) => {
              load(records, event.target.value as ProgrammeId);
              setStatus(null);
            }}
            className={demoInputClasses}
          >
            {records.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name[locale]}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="demo-fee"
          label={text.fee}
          hint={text.feeHint}
          error={errors.fee ? text.feeError : undefined}
        >
          <input
            id="demo-fee"
            type="text"
            inputMode="numeric"
            dir="ltr"
            autoComplete="off"
            value={fee}
            onChange={(event) => setFee(event.target.value)}
            aria-invalid={errors.fee}
            aria-describedby={errors.fee ? "demo-fee-error" : "demo-fee-hint"}
            className={`${demoInputClasses} rtl:text-right`}
          />
        </FormField>

        <FormField
          id="demo-deadline"
          label={text.deadline}
          error={errors.deadline ? text.deadlineError : undefined}
        >
          <input
            id="demo-deadline"
            type="date"
            autoComplete="off"
            value={deadline}
            onChange={(event) => setDeadline(event.target.value)}
            aria-invalid={errors.deadline}
            aria-describedby={errors.deadline ? "demo-deadline-error" : undefined}
            className={`${demoInputClasses} appearance-none`}
          />
        </FormField>

        <div className="flex flex-wrap gap-3">
          <Button type="submit">{text.publish}</Button>
          <Button
            variant="secondary"
            onClick={() => {
              load(onReset(), selectedId);
              setStatus("resetDone");
            }}
          >
            {text.reset}
          </Button>
        </div>
        <div>
          <p role="status" className="text-[0.9375rem] font-semibold text-[var(--color-teal-dark)]">
            {status ? text[status] : ""}
          </p>
          <p className="mt-1 text-[0.8125rem] text-[var(--color-ink-muted)]">{text.localNote}</p>
        </div>
      </form>

      <div className="min-w-0 bg-[var(--color-teal-dark)] p-5 text-[var(--color-paper)] sm:p-6 lg:col-span-7">
        <h3 className="text-[1.0625rem] font-semibold">{text.mirrorTitle}</h3>
        <dl className="mt-4 flex flex-col">
          <div className="border-t border-[var(--color-rule-dark)] py-4">
            <dt className="text-[0.8125rem] font-semibold text-[var(--color-mint)]">
              {copy.hero.outputs.website}
            </dt>
            <dd data-mirror="website" className="mt-1.5">
              <span className="tabular-nums-strict block text-[1.5rem] font-medium leading-tight">
                {formatFee(record.feeAed, locale)}
              </span>{" "}
              <span className="mt-1 block text-[0.9375rem]">
                {copy.fields.deadline}: {formatDate(record.deadline, locale)}
              </span>
            </dd>
          </div>
          <div className="border-t border-[var(--color-rule-dark)] py-4">
            <dt className="text-[0.8125rem] font-semibold text-[var(--color-mint)]">
              {copy.hero.outputs.assistant}
            </dt>
            <dd data-mirror="assistant" className="mt-1.5 text-[0.9375rem] leading-relaxed">
              {`${feeSentence(record, locale)} ${deadlineSentence(record, locale)}`}
            </dd>
          </div>
          <div className="border-t border-[var(--color-rule-dark)] pt-4">
            <dt className="text-[0.8125rem] font-semibold text-[var(--color-mint)]">
              {copy.hero.outputs.data}
            </dt>
            <dd
              data-mirror="data"
              dir="ltr"
              className="mt-1.5 break-words text-left font-mono text-[0.84rem] leading-relaxed"
            >
              <span className="block">
                {`"price": ${jsonLd.offers.priceSpecification.price}, "priceCurrency": "AED"`}
              </span>
              <span className="block">{`"applicationDeadline": "${jsonLd.applicationDeadline}"`}</span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

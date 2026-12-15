import type { ReactNode } from "react";

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  dark?: boolean;
  children: ReactNode;
  hint?: string;
}

export function FormField({
  id,
  label,
  error,
  required = false,
  dark = false,
  children,
  hint,
}: FormFieldProps) {
  const labelColor = dark
    ? "text-[var(--color-paper)]"
    : "text-[var(--color-ink)]";
  const errorColor = dark
    ? "text-[#ffd2cc]"
    : "text-[var(--color-signal-critical)]";
  const hintColor = dark
    ? "text-[var(--color-paper-on-dark-subtle)]"
    : "text-[var(--color-ink-muted)]";

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className={`text-[0.875rem] font-medium ${labelColor}`}
      >
        {label}
        {required ? (
          <span
            aria-hidden="true"
            className="ms-1 text-[var(--color-gold)] font-semibold"
          >
            *
          </span>
        ) : null}
      </label>

      {children}

      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className={`text-[0.8125rem] font-medium leading-snug ${errorColor}`}
        >
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className={`text-[0.8125rem] ${hintColor}`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export const archInputClasses =
  "w-full h-12 px-3.5 rounded-[var(--radius-arch)] bg-[var(--color-paper)] border border-[var(--color-rule-strong)] text-[var(--color-ink)] text-[0.95rem] placeholder:text-[var(--color-ink-muted)] transition-colors duration-[var(--duration-fast)] focus:border-[var(--color-teal)] focus:bg-[var(--color-paper-elevated)] focus:outline-none";

export const archInputErrorClasses =
  "border-[var(--color-signal-critical)] focus:border-[var(--color-signal-critical)]";

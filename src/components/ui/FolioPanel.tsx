import type { ReactNode } from "react";

interface FolioPanelProps {
  children: ReactNode;
  variant?: "elevated" | "paper" | "recessed" | "dark";
  topRule?: "teal" | "gold" | "none";
  className?: string;
}

const variantMap: Record<NonNullable<FolioPanelProps["variant"]>, string> = {
  elevated:
    "bg-[var(--color-paper-elevated)] border border-[var(--color-rule-strong)] text-[var(--color-ink)] shadow-[var(--shadow-slip)]",
  paper:
    "bg-[var(--color-paper)] border border-[var(--color-rule-light)] text-[var(--color-ink)]",
  recessed:
    "bg-[var(--color-paper-recessed)] border border-[var(--color-rule-light)] text-[var(--color-ink)]",
  dark: "bg-[var(--color-teal-dark)] border border-[var(--color-rule-dark)] text-[var(--color-paper)]",
};

export function FolioPanel({
  children,
  variant = "elevated",
  topRule = "none",
  className = "",
}: FolioPanelProps) {
  return (
    <div
      className={`relative rounded-[var(--radius-arch)] ${variantMap[variant]} ${className}`}
    >
      {topRule === "teal" ? (
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-[var(--color-teal)]"
        />
      ) : null}
      {topRule === "gold" ? (
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-[var(--color-gold)]"
        />
      ) : null}
      {children}
    </div>
  );
}

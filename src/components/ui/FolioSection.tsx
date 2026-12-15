import type { ReactNode } from "react";

export type SectionSurface = "paper" | "recessed" | "teal" | "teal-dark";

interface FolioSectionProps {
  id: string;
  folio: string;
  surface?: SectionSurface;
  children: ReactNode;
  className?: string;
  compactTop?: boolean;
}

const surfaceStyles: Record<SectionSurface, string> = {
  paper:
    "bg-[var(--color-paper)] text-[var(--color-ink)] border-t border-[var(--color-rule-light)] paper-grain",
  recessed:
    "bg-[var(--color-paper-recessed)] text-[var(--color-ink)] border-t border-[var(--color-rule-strong)] paper-grain",
  teal: "bg-[var(--color-teal)] text-[var(--color-paper)] border-t border-[var(--color-rule-dark)] shadow-[var(--shadow-plate-top)]",
  "teal-dark":
    "bg-[var(--color-teal-dark)] text-[var(--color-paper)] border-t border-[var(--color-rule-dark)] shadow-[var(--shadow-plate-top)]",
};

export function FolioSection({
  id,
  folio,
  surface = "paper",
  children,
  className = "",
  compactTop = false,
}: FolioSectionProps) {
  const isDark = surface === "teal" || surface === "teal-dark";

  return (
    <section
      id={id}
      data-folio={folio}
      data-surface={isDark ? "dark" : "light"}
      className={`relative ${surfaceStyles[surface]} ${
        compactTop
          ? "pt-10 pb-[var(--space-section-y)]"
          : "py-[var(--space-section-y)]"
      } ${className}`}
    >
      <div className="folio-container">{children}</div>
    </section>
  );
}

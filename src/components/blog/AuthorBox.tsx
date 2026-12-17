import Link from "next/link";
import { getDictionary, type Locale } from "@/i18n";

export function AuthorBox({ lang }: { lang: Locale }) {
  const copy = getDictionary(lang).blog;
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <aside lang={lang} dir={dir} className="mt-12 max-w-[40rem] border-t border-[var(--color-rule-light)] pt-6">
      <p className={`type-micro text-[var(--color-gold)] ${lang === "ar" ? "tracking-normal" : ""}`}>{copy.authorLabel}</p>
      <p className="mt-2 text-[1.05rem] font-medium">
        <Link href="/" className="hover:text-[var(--color-teal)]">
          {copy.authorName}
        </Link>
      </p>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--color-ink-secondary)]">{copy.authorBio}</p>
    </aside>
  );
}

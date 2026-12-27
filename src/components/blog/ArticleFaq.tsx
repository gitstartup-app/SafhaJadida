import type { Article } from "@/lib/blog/articles";
import { getDictionary } from "@/i18n";
import { IsolateLatin } from "@/components/blog/IsolateLatin";

export function ArticleFaq({ article }: { article: Article }) {
  const copy = getDictionary(article.lang).blog;
  const dir = article.lang === "ar" ? "rtl" : "ltr";

  return (
    <section
      aria-labelledby="article-questions"
      lang={article.lang}
      dir={dir}
      className="mt-14 border-t border-[var(--color-rule-strong)] pt-8"
    >
      <h2 id="article-questions" className="essay-title text-[1.55rem] font-medium leading-snug" lang={article.lang}>
        {copy.faqHeading}
      </h2>
      <div className="mt-6 flex flex-col gap-6">
        {article.faqs.map((faq) => (
          <div key={faq.question}>
            <h3 className="text-[1.125rem] font-semibold leading-snug">
              {article.lang === "ar" ? (
                <>
                  <span className="text-[var(--color-teal)]" dir={dir}>{copy.faqQuestionLabel}</span>{" "}
                </>
              ) : null}
              <IsolateLatin text={faq.question} enabled={article.lang === "ar"} />
            </h3>
            <p className="mt-2 max-w-[66ch] text-[1.02rem] leading-relaxed text-[var(--color-ink-secondary)]">
              {article.lang === "ar" ? (
                <>
                  <span className="font-semibold text-[var(--color-teal)]" dir={dir}>{copy.faqAnswerLabel}</span>{" "}
                </>
              ) : null}
              <IsolateLatin text={faq.answer} enabled={article.lang === "ar"} />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

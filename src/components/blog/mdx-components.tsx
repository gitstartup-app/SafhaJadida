import type { ComponentProps } from "react";
import Link from "next/link";
import type { ArticleLang } from "@/lib/blog/articles";

const newTabLabel: Record<ArticleLang, string> = {
  en: "opens in a new tab",
  ar: "يُفتح في علامة تبويب جديدة",
};

export function createMdxComponents(lang: ArticleLang) {
  function Anchor({ href, children, ...rest }: ComponentProps<"a">) {
    if (!href) return <a {...rest}>{children}</a>;
    if (/^https?:\/\//.test(href)) {
      return (
        <a href={href} {...rest} target="_blank" rel="noopener noreferrer">
          {children}
          <span className="sr-only"> ({newTabLabel[lang]})</span>
        </a>
      );
    }
    if (href.startsWith("/")) {
      return (
        <Link href={href} {...rest}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }

  function Table(props: ComponentProps<"table">) {
    return (
      <div className="editorial-table-scroll">
        <table {...props} />
      </div>
    );
  }

  return { a: Anchor, table: Table };
}

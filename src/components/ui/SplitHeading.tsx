import { IsolateLatin } from "@/components/blog/IsolateLatin";

function isolated(text: string) {
  return <IsolateLatin text={text} enabled={/[\u0600-\u06FF]/.test(text)} />;
}

interface SplitHeadingProps {
  before: string;
  accent: string;
  after?: string;
  accentClassName?: string;
  accentWrapper?: "span" | "em";
}

export function SplitHeading({
  before,
  accent,
  after = "",
  accentClassName = "",
  accentWrapper = "span",
}: SplitHeadingProps) {
  const beforeText = before.trim();
  const accentText = accent.trim();
  const afterText = after.trim();
  const AccentTag = accentWrapper;

  return (
    <>
      {beforeText ? isolated(beforeText) : null}
      {beforeText && accentText ? " " : null}
      {accentText ? (
        <AccentTag className={accentClassName}>{isolated(accentText)}</AccentTag>
      ) : null}
      {afterText ? <span className="heading-stop">{isolated(afterText)}</span> : null}
    </>
  );
}

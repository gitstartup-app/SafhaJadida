import { FeesExplorer } from "@/components/fees/FeesExplorer";
import { FeesShell } from "@/components/fees/FeesShell";
import { buildFeesIndexMetadata, feesItemListJsonLd } from "@/lib/fees/seo";

export const metadata = buildFeesIndexMetadata();

export default function FeesPage() {
  const jsonLd = feesItemListJsonLd();

  return (
    <FeesShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FeesExplorer />
    </FeesShell>
  );
}

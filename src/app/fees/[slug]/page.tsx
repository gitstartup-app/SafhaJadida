import { notFound } from "next/navigation";
import { FeesShell } from "@/components/fees/FeesShell";
import { InstitutionDetailView } from "@/components/fees/InstitutionDetailView";
import { getInstitution, institutions } from "@/data/institutions";
import { buildInstitutionMetadata, institutionJsonLd } from "@/lib/fees/seo";

export function generateStaticParams() {
  return institutions.map((institution) => ({ slug: institution.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const institution = getInstitution(slug);
  if (!institution) {
    return { title: "Tuition listing not found" };
  }
  return buildInstitutionMetadata(institution);
}

export default async function InstitutionFeePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const institution = getInstitution(slug);
  if (!institution) notFound();
  const jsonLd = institutionJsonLd(institution);

  return (
    <FeesShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InstitutionDetailView institution={institution} />
    </FeesShell>
  );
}

import { SafhaJadidaPage } from "@/components/SafhaJadidaPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeFaqJsonLd } from "@/lib/seo/site";

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeFaqJsonLd()} />
      <SafhaJadidaPage />
    </>
  );
}

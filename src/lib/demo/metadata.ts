import type { Metadata } from "next";
import { DEMO_COPY } from "@/content/demoAlNoor";
import { absoluteUrl } from "@/lib/site";
import { DEMO_PATH } from "./alNoor";

const { title, description } = DEMO_COPY.en.meta;
const url = absoluteUrl(DEMO_PATH);

/** Shared by link only: noindex here, and absent from the sitemap and llms.txt. */
export const demoMetadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  openGraph: { type: "website", url, siteName: "Safha Jadida (صفحة جديدة)", title, description },
  twitter: { card: "summary", title, description },
};

import { defaultMetadata } from "@/components/metadata";
import { Metadata } from "next";
import CareersClient from "./Careers";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";
import { pageImages } from "@/components/seo/open-graph-page-images";

export const metadata: Metadata = {
  title: `Careers | ${defaultMetadata.baseTitle}`,
  description: `${defaultMetadata.description}`,
  keywords: `${defaultMetadata.keywords}`,
  openGraph: {
    title: `Careers | ${defaultMetadata.baseTitle}`,
    description: `${defaultMetadata.description}`,
    url: `${defaultMetadata.baseUrl}/careers`,
    siteName: `${defaultMetadata.baseTitle}`,
    images: pageImages.careers,
    type: "website",
  },
};

const jsonLdData: JsonLdData = {
  ...baseJsonLd,
  name: "Careers",
  url: `${defaultMetadata.baseUrl}/careers`,
  description: `Careers at ${defaultMetadata.title}`,
};

const Careers = () => {
  return (
    <>
      <JsonLdInjector data={jsonLdData} />
      <CareersClient />
    </>
  );
};

export default Careers;

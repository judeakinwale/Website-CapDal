import { defaultMetadata } from "@/components/metadata";
import { Metadata } from "next";
import ViewAllClient from "./ViewAll";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";
import { pageImages } from "@/components/seo/open-graph-page-images";

export const metadata: Metadata = {
  title: `Admin CMS | ${defaultMetadata.baseTitle}`,
  description: `${defaultMetadata.description}`,
  keywords: `${defaultMetadata.keywords}`,
  openGraph: {
    title: `Admin CMS | ${defaultMetadata.baseTitle}`,
    description: `${defaultMetadata.description}`,
    url: `${defaultMetadata.baseUrl}`,
    siteName: `${defaultMetadata.baseTitle}`,
    images: pageImages.home,
    type: "website",
  },
};

const jsonLdData: JsonLdData = {
  ...baseJsonLd,
};

const ViewAll = () => {
  return (
    <>
      <JsonLdInjector data={jsonLdData} />
      <ViewAllClient />
    </>
  );
};

export default ViewAll;

import { Metadata } from "next";
import { defaultMetadata } from "@/components/metadata";
import NewsClient from "./News";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";
import { pageImages } from "@/components/seo/open-graph-page-images";

export const metadata: Metadata = {
  title: `News | ${defaultMetadata.baseTitle}`,
  description: `${defaultMetadata.description}`,
  keywords: `${defaultMetadata.keywords}`,
  openGraph: {
    title: `News | ${defaultMetadata.baseTitle}`,
    description: `${defaultMetadata.description}`,
    url: `${defaultMetadata.baseUrl}/news`,
    siteName: `${defaultMetadata.baseTitle}`,
    images: pageImages.news,
    type: "website",
  },
};

const jsonLdData: JsonLdData = {
  ...baseJsonLd,
  "@type": "News",
  name: "All News",
  url: `${defaultMetadata.baseUrl}/news`,
  description: `Latest News and Updates from ${defaultMetadata.title}`,
};

const News = () => {
  return (
    <>
      <JsonLdInjector data={jsonLdData} />
      <NewsClient />
    </>
  );
};

export default News;

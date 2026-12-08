import { defaultMetadata } from "@/components/metadata";
import { Metadata } from "next";
import LandingClient from "./Landing";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";
import { pageImages } from "@/components/seo/open-graph-page-images";

export const metadata: Metadata = {
  title: `Home | ${defaultMetadata.baseTitle}`,
  description: `${defaultMetadata.description}`,
  keywords: `${defaultMetadata.keywords}`,
  openGraph: {
    title: `Home | ${defaultMetadata.baseTitle}`,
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

const Landing = () => {
  return (
    <>
      <JsonLdInjector data={jsonLdData} />
      <LandingClient />
    </>
  );
};

export default Landing;

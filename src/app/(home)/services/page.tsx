import { defaultMetadata } from "@/components/metadata";
import { Metadata } from "next";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";
import ServicesClient from "./Services";
import { pageImages } from "@/components/seo/open-graph-page-images";

export const metadata: Metadata = {
  title: `Services | ${defaultMetadata.baseTitle}`,
  description: `${defaultMetadata.description}`,
  keywords: `${defaultMetadata.keywords}`,
  openGraph: {
    title: `Services | ${defaultMetadata.baseTitle}`,
    description: `${defaultMetadata.description}`,
    url: `${defaultMetadata.baseUrl}/services`,
    siteName: `${defaultMetadata.baseTitle}`,
    images: pageImages.services,
    type: "website",
  },
};

const jsonLdData: JsonLdData = {
  ...baseJsonLd,
  name: "Services",
  url: `${defaultMetadata.baseUrl}/services`,
  description: `All Contracting Services offered by ${defaultMetadata.title}`,
};

const Services = () => {
  return (
    <>
      <JsonLdInjector data={jsonLdData} />
      <ServicesClient />
    </>
  );
};

export default Services;

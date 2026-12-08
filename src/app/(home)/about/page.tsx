import { defaultMetadata } from "@/components/metadata";
import { Metadata } from "next";
import AboutClient from "./About";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";
import { pageImages } from "@/components/seo/open-graph-page-images";

export const metadata: Metadata = {
  title: `About | ${defaultMetadata.baseTitle}`,
  description: `${defaultMetadata.description}`,
  keywords: `${defaultMetadata.keywords}`,
  openGraph: {
    title: `About | ${defaultMetadata.baseTitle}`,
    description: `${defaultMetadata.description}`,
    url: `${defaultMetadata.baseUrl}/about`,
    siteName: `${defaultMetadata.baseTitle}`,
    images: pageImages.about,
    type: "website",
  },
};

const jsonLdData: JsonLdData = {
  ...baseJsonLd,
  name: "About",
  url: `${defaultMetadata.baseUrl}/about`,
  description: `About ${defaultMetadata.title}`,
};

const About = () => {
  return (
    <>
      <JsonLdInjector data={jsonLdData} />
      <AboutClient />
    </>
  );
};

export default About;

import { defaultMetadata } from "@/components/metadata";
import { Metadata } from "next";
import LandingClient from "./Landing";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";

export const metadata: Metadata = {
  title: `Home | ${defaultMetadata.baseTitle}`,
  description: `${defaultMetadata.description}`,
  keywords: `${defaultMetadata.keywords}`,
  openGraph: {
    title: `Home | ${defaultMetadata.baseTitle}`,
    description: `${defaultMetadata.description}`,
    url: `${defaultMetadata.baseUrl}`,
    siteName: `${defaultMetadata.baseTitle}`,
    // images: [
    //   {
    //     url: `${defaultMetadata.baseUrl}`,
    //     width: 1200,
    //     height: 630,
    //   },
    // ],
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

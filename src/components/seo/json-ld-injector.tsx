import { tryStringify } from "@/utils";
import React from "react";
import { defaultMetadata } from "../metadata";

export type JsonLdData = {
  "@context"?: string;
  "@type": string;
  // Add more fields as needed
  [key: string]: any;
};

// TODO: fill any data missing here
export const baseJsonLd: JsonLdData = {
  "@context": "https://schema.org",
  "@type": "Corporation",
  name: `${defaultMetadata.name}`,
  alternateName: `${defaultMetadata.abbreviation}`,
  url: `${defaultMetadata.baseUrl}`,
  logo: `${defaultMetadata.baseUrl}${defaultMetadata.logoUrl}`,
  description: `${defaultMetadata.altDescription}`,
  foundingDate: `${defaultMetadata.founded}`,

  provider: {
    "@type": "Corporation",
    name: `${defaultMetadata.baseTitle}`,
    url: `${defaultMetadata.baseUrl}`,
    logo: `${defaultMetadata.baseUrl}${defaultMetadata.logoUrl}`,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "72 Campbell Street",
    addressLocality: "Lagos Island",
    addressRegion: "Lagos",
    addressCountry: "NG",
  },
  sameAs: [
    "https://www.linkedin.com/company/cappa-and-d'alberto-plc/",
    "https://www.instagram.com/cappaanddalberto/",
    "https://www.capdal.com",
  ],
};

export interface JsonLdInjectorProps {
  data: JsonLdData;
}

// Add JSON-LD to your page
export const JsonLdInjector: React.FC<JsonLdInjectorProps> = ({ data }) => {
  const stringData = tryStringify(data, "")!.replace(/</g, "\\u003c");

  return (
    <React.Fragment>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: stringData,
        }}
      />
    </React.Fragment>
  );
};

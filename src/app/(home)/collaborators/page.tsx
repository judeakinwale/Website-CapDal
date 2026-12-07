import { defaultMetadata } from "@/components/metadata";
import { Metadata } from "next";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";
import CollaboratorsClient from "./Collaborators";

export const metadata: Metadata = {
  title: `Collaborators | ${defaultMetadata.baseTitle}`,
  description: `${defaultMetadata.description}`,
  keywords: `${defaultMetadata.keywords}`,
  openGraph: {
    title: `Collaborators | ${defaultMetadata.baseTitle}`,
    description: `${defaultMetadata.description}`,
    url: `${defaultMetadata.baseUrl}/collaborators`,
    siteName: `${defaultMetadata.baseTitle}`,
    type: "website",
  },
};

const jsonLdData: JsonLdData = {
  ...baseJsonLd,
  name: "Collaborators",
  url: `${defaultMetadata.baseUrl}/collaborators`,
  description: `All Contracting Collaborators of ${defaultMetadata.title}`,
};

const Collaborators = () => {
  return (
    <>
      <JsonLdInjector data={jsonLdData} />
      <CollaboratorsClient />
    </>
  );
};

export default Collaborators;

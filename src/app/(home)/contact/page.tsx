import { Metadata } from "next";
import { defaultMetadata } from "@/components/metadata";
import ContactClient from "./Contact";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";

export const metadata: Metadata = {
  title: `Contact | ${defaultMetadata.baseTitle}`,
  description: `${defaultMetadata.description}`,
  keywords: `${defaultMetadata.keywords}`,
  openGraph: {
    title: `Contact | ${defaultMetadata.baseTitle}`,
    description: `${defaultMetadata.description}`,
    url: `${defaultMetadata.baseUrl}/contact`,
    siteName: `${defaultMetadata.baseTitle}`,
    type: "website",
  },
};

const jsonLdData: JsonLdData = {
  ...baseJsonLd,
  name: "Contact",
  url: `${defaultMetadata.baseUrl}/contact`,
  description: `Contact ${defaultMetadata.title}`,
};

const Contact = () => {
  return (
    <>
      <JsonLdInjector data={jsonLdData} />
      <ContactClient />
    </>
  );
};

export default Contact;

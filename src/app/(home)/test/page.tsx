import NoItemFound from "@/components/common/no-item-found";
import { defaultMetadata } from "@/components/metadata";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";
import { pageImages } from "@/components/seo/open-graph-page-images";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `Test | ${defaultMetadata.baseTitle}`,
  description: `${defaultMetadata.description}`,
  keywords: `${defaultMetadata.keywords}`,
  openGraph: {
    title: `Test | ${defaultMetadata.baseTitle}`,
    description: `${defaultMetadata.description}`,
    url: `${defaultMetadata.baseUrl}`,
    siteName: `${defaultMetadata.baseTitle}`,
    images: pageImages.test,
    type: "website",
  },
};

//
const jsonLdData: JsonLdData = {
  ...baseJsonLd,
  name: "Test Page",
  url: `${defaultMetadata.baseUrl}/test`,
  description: `Test Page for ${defaultMetadata.title}`,
};

const TestPage = () => {
  return (
    <div className="w-full h-full bg-primary/20">
      <JsonLdInjector data={jsonLdData} />
      <NoItemFound />
    </div>
  );
};

export default TestPage;

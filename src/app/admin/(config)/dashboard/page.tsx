import { defaultMetadata } from "@/components/metadata";
import { Metadata } from "next";
import DashboardClient from "./Dashboard";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";
import { pageImages } from "@/components/seo/open-graph-page-images";

export const metadata: Metadata = {
  title: `Admin Dashboard | ${defaultMetadata.baseTitle}`,
  description: `${defaultMetadata.description}`,
  keywords: `${defaultMetadata.keywords}`,
  openGraph: {
    title: `Admin Dashboard | ${defaultMetadata.baseTitle}`,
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

const Dashboard = () => {
  return (
    <>
      <JsonLdInjector data={jsonLdData} />
      <DashboardClient />
    </>
  );
};

export default Dashboard;

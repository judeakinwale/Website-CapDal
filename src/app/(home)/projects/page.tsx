import { Metadata } from "next";
import { defaultMetadata } from "@/components/metadata";
import ProjectsClient from "./Projects";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";
import { pageImages } from "@/components/seo/open-graph-page-images";

export const metadata: Metadata = {
  title: `Projects | ${defaultMetadata.baseTitle}`,
  description: `${defaultMetadata.description}`,
  keywords: `${defaultMetadata.keywords}`,
  openGraph: {
    title: `Projects | ${defaultMetadata.baseTitle}`,
    description: `${defaultMetadata.description}`,
    url: `${defaultMetadata.baseUrl}/projects`,
    siteName: `${defaultMetadata.baseTitle}`,
    images: pageImages.projects,
    type: "website",
  },
};

const jsonLdData: JsonLdData = {
  ...baseJsonLd,
  name: "Projects",
  url: `${defaultMetadata.baseUrl}/projects`,
  description: `All Projects built and / or managed by ${defaultMetadata.title}`,
};

const Projects = () => {
  return (
    <>
      <JsonLdInjector data={jsonLdData} />
      <ProjectsClient />
    </>
  );
};

export default Projects;

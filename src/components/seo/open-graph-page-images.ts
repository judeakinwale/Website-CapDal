import { defaultMetadata } from "../metadata";

type PageImage = {
  url: string;
  secureUrl?: string;
  alt?: string;
  type?: string;
  width?: number | string;
  height?: number | string;
};

interface PageImages {
  [page: string]: PageImage | PageImage[];
}

export const pageImages = {
  test: {
    url: `${defaultMetadata.baseUrl}/images/hero-aatc-night-2.jpg`,
    alt: "Afreximbank Africa Trade Centre Abuja (Aatc)",
    width: 1200,
    height: 630,
  },
  home: {
    url: `${defaultMetadata.baseUrl}/images/hero-dover-towers-1.jpg`,
    title: "Dover Engineering Towers",
    width: 1200,
    height: 630,
  },
  services: {
    url: `${defaultMetadata.baseUrl}/images/svc-construction-management-alt.jpg`,
    alt: "Afreximbank African Medical Centre Of Excellence(Amce)",
    width: 1200,
    height: 630,
  },
  projects: {
    url: `${defaultMetadata.baseUrl}/images/hero-amce-medical-1.jpg`,
    width: 1200,
    height: 630,
  },
  news: {
    url: `${defaultMetadata.baseUrl}/images/hero-national-theatre-bowl-1.jpg`,
    alt: "National Theatre",
    width: 1200,
    height: 630,
  },
  contact: {
    url: `${defaultMetadata.baseUrl}/images/hero-national-theatre-int-3.jpg`,
    alt: "National Theatre",
    width: 1200,
    height: 630,
  },
  collaborators: {
    url: `${defaultMetadata.baseUrl}/images/hero-wings-complex-2.jpg`,
    alt: "Wings Office Complex",
    width: 1200,
    height: 630,
  },
  careers: {
    url: `${defaultMetadata.baseUrl}/images/hero-aatc-night-4.jpg`,
    alt: "Afreximbank Africa Trade Centre Abuja (Aatc)",
    width: 1200,
    height: 630,
  },
  about: {
    url: `${defaultMetadata.baseUrl}/images/hero-national-theatre-ext-1.jpg`,
    alt: "National Theatre",
    width: 1200,
    height: 630,
  },
} as const;

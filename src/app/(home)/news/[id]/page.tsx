import { Metadata, ResolvingMetadata } from "next";
import { defaultMetadata } from "@/components/metadata";
import NewsItemClient from "./NewsItem";
import { defaultNews } from "@/sample-data";
import { News } from "@/types/news";
import {
  baseJsonLd,
  JsonLdData,
  JsonLdInjector,
} from "@/components/seo/json-ld-injector";
import { truncateText } from "@/utils/text";
import { pageImages } from "@/components/seo/open-graph-page-images";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { id } = await params;

  // const { data: news = defaultNews } = useGetItems<News>("/news");
  // const newsItem = news?.find((n) => n.id === id);

  let newsItem = defaultNews?.find((n) => n.id === id);
  if (API_URL) {
    newsItem = await fetch(`${API_URL}/news/${id}`).then((res) => res.json());
  }

  const title = newsItem?.title || "News";

  const metadata: Metadata = {
    title: `${title} | ${defaultMetadata.baseTitle}`,
    description: `${newsItem?.title} - ${truncateText(newsItem?.body || "", 75)} | ${defaultMetadata.title}`,
    keywords: `${defaultMetadata.keywords}`,
    openGraph: {
      title: `${title} | ${defaultMetadata.baseTitle}`,
      description: `${newsItem?.title} - ${truncateText(newsItem?.body || "", 75)}`,
      url: `${defaultMetadata.baseUrl}/news/${id}`,
      siteName: `${defaultMetadata.baseTitle}`,
      images: [
        {
          url: newsItem?.image || pageImages.news.url,
          width: 1200,
          height: 630,
          alt: newsItem?.title,
        },
      ],
      type: "website",
    },
  };

  return metadata;
}

const NewsItem = async ({ params, searchParams }: Props) => {
  const { id } = await params;
  // const { data: news = defaultNews } = useGetItems<News>("/news");
  // const newsItem = news?.find((n) => n.id === id);

  let newsItem = defaultNews?.find((n) => n.id === id);
  if (API_URL) {
    newsItem = await fetch(`${API_URL}/news/${id}`).then((res) => res.json());
  }

  const title = newsItem?.title || "News Article";

  const jsonLdData: JsonLdData = {
    ...baseJsonLd,
    "@type": "News",
    name: title,
    url: `${defaultMetadata.baseUrl}/news/${id}`,
    description: `${newsItem?.title} - ${truncateText(newsItem?.body || "", 75)} | ${defaultMetadata.title}`,
  };

  return (
    <>
      <JsonLdInjector data={jsonLdData} />
      <NewsItemClient />
    </>
  );
};

export default NewsItem;

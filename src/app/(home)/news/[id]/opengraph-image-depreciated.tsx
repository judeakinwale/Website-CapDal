import { defaultMetadata } from "@/components/metadata";
import OpenGraphImage, {
  OpenGraphImageProps,
} from "@/components/seo/base-open-graph-image";
import { defaultNews } from "@/sample-data";
import { News } from "@/types/news";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export default async function Image({ params }: OpenGraphImageProps) {
  const { id } = (await params) || {};

  // const { data: news = defaultNews } = useGetItems<News>("/news");
  // const newsItem = news.find((n) => n.id === id);

  let newsItem = defaultNews?.find((n) => n.id === id);
  if (API_URL) {
    newsItem = await fetch(`${API_URL}/news/${id}`).then((res) => res.json());
  }

  const title =
    `${newsItem?.title || "News"} | ${defaultMetadata.baseTitle}`.toUpperCase();

  return await OpenGraphImage({ params, title });
}

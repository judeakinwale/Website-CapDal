import { defaultMetadata } from "@/components/metadata";
import OpenGraphImage, {
  ImgParams,
} from "@/components/seo/base-open-graph-image";
import { useGetItems } from "@/hooks";
import { defaultNews } from "@/sample-data";
import { News } from "@/types/news";

interface ImageProps {
  params: Promise<ImgParams>;
}

export default async function Image({ params }: ImageProps) {
  const { id } = await params;

  const { data: news = defaultNews } = useGetItems<News>("/news");
  const newsItem = news.find((n) => n.id === id);

  const title =
    `${newsItem?.title || "News"} | ${defaultMetadata.baseTitle}`.toUpperCase();

  return await OpenGraphImage({ params, title });
}

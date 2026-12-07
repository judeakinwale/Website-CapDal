import { defaultMetadata } from "@/components/metadata";
import OpenGraphImage, {
  ImgParams,
} from "@/components/seo/base-open-graph-image";

interface ImageProps {
  params: Promise<ImgParams>;
}

export default async function Image({ params }: ImageProps) {
  const title = `Projects | ${defaultMetadata.baseTitle}`.toUpperCase();

  return await OpenGraphImage({ params, title });
}

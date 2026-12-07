import { defaultMetadata } from "@/components/metadata";
import OpenGraphImage, {
  OpenGraphImageProps,
} from "@/components/seo/base-open-graph-image";

export default async function Image({ params }: OpenGraphImageProps) {
  const title = `Contact | ${defaultMetadata.baseTitle}`.toUpperCase();

  return await OpenGraphImage({ params, title });
}

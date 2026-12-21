import { FileMetadata, FileWithPreview } from "@/hooks/use-file-upload";
import { DefaultImage } from "@/types/default";
import { upload } from "@vercel/blob/client";

// -----
export function getMimetypeFromFileUrl(fileUrl: string): string {
  const extension = fileUrl?.split(".").pop() || "";
  switch (extension) {
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "png":
      return "image/png";
    case "gif":
      return "image/gif";
    case "webp":
      return "image/webp";
    case "svg":
      return "image/svg+xml";
    case "pdf":
      return "application/pdf";
    case "doc":
      return "application/msword";
    case "docx":
      return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    case "xls":
      return "application/vnd.ms-excel";
    case "xlsx":
      return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    default:
      return "application/octet-stream";
  }
}

export function ImagesToFileWithPreviewArr<
  T extends DefaultImage = DefaultImage,
>(images: T[]): FileWithPreview[] {
  return images.map((image, i) => ({
    id: image.title + String(i + 1),
    file: new File([image.url], image.title || `image-${i + 1}`, {
      type: image.mimeType,
    }),
    preview: image.url,
  }));
}

export function ImagesToFileMetadataArr<T extends DefaultImage = DefaultImage>(
  images: T[],
): FileMetadata[] {
  return images.map((image, i) => ({
    id: image.title + String(i + 1),
    name: image.title || `image-${i + 1}`,
    size: image.size || 0,
    type: image.mimeType || getMimetypeFromFileUrl(image.url),
    url: image.url,
  }));
}

// ? this also works for normal files
export function FileWithPreviewArrToImages<
  T extends DefaultImage = DefaultImage,
>(files: FileWithPreview[]): T[] {
  return files.map(
    (file) =>
      ({
        url: file.preview,
        title: file.file.name,
        mimeType: file.file.type,
      }) as T,
  );
}

export function FileMetadataToImages<T extends DefaultImage = DefaultImage>(
  files: FileMetadata[],
): T[] {
  return files.map(
    (file) =>
      ({
        url: file.url,
        title: file.name,
        mimeType: file.type,
        size: file.size,
      }) as T,
  );
}
// -----

export const uploadFile = async (file: File) => {
  // TODO: fix blob read write token issue and review /app/api/upload/route.ts code
  const newBlob = await upload(file.name, file, {
    access: "public" /* or 'private' */,
    handleUploadUrl: "/api/upload",
  });
  console.log({ newBlob });

  return newBlob.url;
};

export const uploadFilesAndUpdate = async (
  files: FileWithPreview[],
  onChange: (...event: any[]) => void,
  multiple: boolean = true,
) => {
  const items = FileWithPreviewArrToImages(files);
  // console.log({ fileItems: items, files });

  const uploaded = await Promise.all(
    files.map(async (f) => {
      if (f.file instanceof File) {
        const url = await uploadFile(f.file);

        const converted = FileWithPreviewArrToImages([f])[0];
        converted.url = url;
        return converted;
      } else {
        const existing = FileMetadataToImages([f.file])[0];
        return existing;
      }
    }),
  );

  onChange(multiple ? uploaded : uploaded[0].url);
};

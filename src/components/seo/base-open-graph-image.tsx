import { ImageResponse } from "next/og";
import { CSSProperties } from "react";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export interface ImgParams {
  id?: string;
  slug?: string;
}

export interface OpenGraphImageProps {
  params?: Promise<ImgParams>;
  title?: string;
  style?: CSSProperties;
}

export default async function OpenGraphImage({
  params,
  title,
  style,
}: OpenGraphImageProps) {
  const { id, slug } = (await params) || {};
  console.log({ id, slug, title });

  // Fetch your page data (e.g., title, author, date) using the slug
  const displayedtTtle = title || slug?.replace(/-/g, " ").toUpperCase();

  return new ImageResponse(
    <div
      style={{
        fontSize: 64,
        background: "#0f172a",
        color: "#f8fafc",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        textAlign: "center",
        ...style,
      }}
    >
      {displayedtTtle}
    </div>,
    { ...size },
  );
}

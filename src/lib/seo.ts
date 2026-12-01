import type { Metadata } from "next";
export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = "/images/orbit.webp",
  absolute = false,
): Metadata {
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Nova Studio",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

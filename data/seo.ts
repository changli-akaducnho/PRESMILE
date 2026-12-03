import type { Metadata } from "next";
// TODO: đặt NEXT_PUBLIC_SITE_URL thành tên miền thật khi triển khai.
export const origin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
).origin;
export function pageMeta(
  title: string,
  description: string,
  path: string,
  image = "ihave-compact",
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "iHave",
      locale: "vi_VN",
      images: [{ url: "/images/" + image + ".webp", alt: title }],
    },
  };
}
export function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

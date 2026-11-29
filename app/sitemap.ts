import type { MetadataRoute } from "next";
import { origin } from "@/data/seo";
import { productUrl } from "@/data/products";
import { posts } from "@/data/posts";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    productUrl,
    "/cach-hoat-dong",
    "/blog",
    "/ve-presmile",
    "/lien-he",
    "/chinh-sach",
    ...posts.map((p) => "/blog/" + p.slug),
  ].map((p) => ({ url: origin + p }));
}

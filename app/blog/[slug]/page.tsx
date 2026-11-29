import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, postDate } from "@/data/posts";
import { Crumbs, Photo, BlogCard, SectionHeading } from "@/components/Common";
import { origin, jsonLd, pageMeta } from "@/data/seo";
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  const meta = pageMeta(p.title, p.description, "/blog/" + slug, p.image);
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article" as const },
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params,
    p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const markup = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    articleSection: p.category,
    image: origin + "/images/" + p.image + ".webp",
    mainEntityOfPage: origin + "/blog/" + p.slug,
    author: { "@type": "Organization", name: "PRESMILE" },
    ...(p.date ? { datePublished: p.date } : {}),
  };
  return (
    <div className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(markup) }}
      />
      <Crumbs current="Bài viết" />
      <article className="article-copy">
        <p className="eyebrow">{p.category}</p>
        <h1>{p.title}</h1>
        <p className="article-deck">{p.description}</p>
        <p className="muted">Nội dung mẫu · {postDate(p)}</p>
        <div className="article-image">
          <Photo file={p.image} alt={p.description} priority />
        </div>
        {p.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </section>
        ))}
        <Link href="/blog" className="text-link">
          Trở lại Blog
        </Link>
      </article>
      <div className="section">
        <SectionHeading title="Đọc tiếp" />
        <div className="blog-grid">
          {posts
            .filter((other) => other !== p)
            .slice(0, 3)
            .map((other) => (
              <BlogCard key={other.slug} post={other} />
            ))}
        </div>
      </div>
    </div>
  );
}

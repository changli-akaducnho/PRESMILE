import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Benefits, ProblemSolution, Steps } from "@/components/Overview";
import { HotspotImage, ProductCard } from "@/components/Product";
import {
  Accordion,
  BlogCard,
  Photo,
  SectionHeading,
} from "@/components/Common";
import { Newsletter } from "@/components/Footer";
import { faq } from "@/data/faq";
import { posts } from "@/data/posts";
import { product } from "@/data/products";
import { pageMeta } from "@/data/seo";
export const metadata = pageMeta(
  "Gọn góc nhỏ. Trọn nụ cười.",
  `Khám phá ${product.name}, bộ nhả kem đánh răng và giá treo bàn chải gắn tường tại iHave.`,
  "/",
  "ihave-compact",
);
export default function Home() {
  return (
    <>
      <Hero />
      <Benefits />
      <ProblemSolution />
      <HotspotImage />
      <ProductCard />
      <Steps />
      <section className="section wrap">
        <div className="story-block">
          <div className="story-image">
            <Photo
              file="story"
              alt="Bộ nhả kem hồng phấn trong góc phòng tắm"
            />
          </div>
          <div className="story-copy">
            <p className="eyebrow">
              Câu chuyện <span className="brand-case">iHave</span>
            </p>
            <h2>
              Simple. <br />
              Organized. <br />
              Everyday.
            </h2>
            <p>Một thói quen chăm sóc răng miệng đơn giản và ngăn nắp hơn.</p>
            <Link className="text-link" href="/ve-ihave">
              Đọc câu chuyện iHave
            </Link>
          </div>
        </div>
      </section>
      <section className="section wrap compact-top">
        <div className="section-row">
          <SectionHeading
            label={
              <>
                Blog <span className="brand-case">iHave</span>
              </>
            }
            title="Góc đọc mỗi ngày"
          />
          <Link className="text-link" href="/blog">
            Tất cả bài viết
          </Link>
        </div>
        <div className="blog-grid">
          {posts.slice(0, 3).map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
      <section className="section faq-section">
        <div className="wrap faq-grid">
          <SectionHeading label="Giải đáp" title="Câu hỏi thường gặp" />
          <Accordion items={faq} />
        </div>
      </section>
      <Newsletter />
    </>
  );
}

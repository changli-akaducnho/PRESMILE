import {
  Accordion,
  BlogCard,
  Crumbs,
  SectionHeading,
} from "@/components/Common";
import { HotspotImage, ProductDetails } from "@/components/Product";
import { NewsletterForm } from "@/components/Forms";
import { product, productUrl, sellingPrice } from "@/data/products";
import { posts } from "@/data/posts";
import { origin, jsonLd, pageMeta } from "@/data/seo";
export const metadata = pageMeta(
  product.name,
  product.description,
  productUrl,
  "ihave-compact",
);
export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.gallery.map((p) => origin + "/images/" + p.file + ".webp"),
    brand: { "@type": "Brand", name: "iHave" },
    material: "Nhựa ABS",
    color: "Hồng phấn",
    offers: {
      "@type": "Offer",
      priceCurrency: "VND",
      price: sellingPrice,
      url: origin + productUrl,
    },
    url: origin + productUrl,
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />
      <div className="wrap">
        <Crumbs current="Sản phẩm" />
        <ProductDetails />
        <div className="section product-extra">
          <div>
            <SectionHeading title="Thông tin sản phẩm" />
            <Accordion
              items={[
                ["Mô tả", product.description],
                [
                  "Tính năng",
                  "Nhả kem bằng thao tác nhấn, giữ tuýp kem và treo 4 bàn chải trong cùng một thiết bị.",
                ],
                [
                  "Hướng dẫn lắp đặt",
                  "Chuẩn bị bề mặt tường phù hợp, sau đó gắn giá và lắp thiết bị. Làm theo hướng dẫn đi kèm sản phẩm.",
                ],
                [
                  "Vệ sinh & bảo trì",
                  "Loại bỏ phần kem còn sót. Tháo và làm sạch các bộ phận theo hướng dẫn đi kèm sản phẩm.",
                ],
                [
                  "Giao hàng & đổi trả",
                  "Thông tin giao hàng và điều kiện đổi trả đang được cập nhật.",
                ],
              ]}
            />
          </div>
          <div>
            <SectionHeading title="Thông số" />
            <dl className="specs">
              {product.specs.map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <NewsletterForm stock />
          </div>
        </div>
      </div>
      <HotspotImage />
      <div className="section wrap">
        <SectionHeading title="Đọc thêm về sản phẩm" />
        <div className="blog-grid">
          {posts
            .filter((p) => p.category === "Product Education")
            .map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
        </div>
      </div>
    </>
  );
}
